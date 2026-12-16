#!/usr/bin/env bash
# Isolated evaluation stack: own network, volume, Postgres and reco containers. Never touches angi-postgres or angi-reco.
set -euo pipefail; export MSYS_NO_PATHCONV=1
R=/e/ANGI-Agent-Eval; set -a; . $R/.secrets.env; set +a
IMG=pgvector/pgvector:0.8.7-pg16; DUMP="${SEED_DUMP:-E:/ANGI-Agent-Eval/seed/angi-prod-sync-20261123.dump}"
docker network inspect angi-eval >/dev/null 2>&1 || docker network create angi-eval >/dev/null
docker volume create angi-eval-pgdata >/dev/null
docker ps -a --format '{{.Names}}' | grep -qx angi-eval-pg || docker run -d --name angi-eval-pg --network angi-eval -p 127.0.0.1:55432:5432 -e POSTGRES_PASSWORD="$PG_SUPER" -e TZ=UTC -v angi-eval-pgdata:/var/lib/postgresql/data $IMG >/dev/null
docker start angi-eval-pg >/dev/null
for i in $(seq 1 60); do docker exec angi-eval-pg pg_isready -U postgres -q && break; sleep 1; done; sleep 2
P="docker exec -i angi-eval-pg psql -U postgres -v ON_ERROR_STOP=1 -q"
$P <<S
do \$\$ begin
 if not exists (select from pg_roles where rolname='angi_backend') then create role angi_backend login password '$PG_BACKEND'; end if;
 if not exists (select from pg_roles where rolname='angi_reco') then create role angi_reco login password '$PG_RECO'; end if;
 if not exists (select from pg_roles where rolname='angi_session_test') then create role angi_session_test nologin; end if;
end \$\$;
S
docker exec angi-eval-pg mkdir -p /seed; docker cp "$DUMP" angi-eval-pg:/seed/base.dump >/dev/null
$P -c "alter role angi_backend set search_path=core,public" -c "alter role angi_reco set search_path=recommendation,public"
VS="${VERSIONS:-v11 v20 v30 v31 v40 v50}"
for v in $VS; do
  db=angi_eval_$v
  docker exec angi-eval-pg psql -U postgres -c "drop database if exists $db with (force)" -q
  docker exec angi-eval-pg createdb -U postgres $db
  docker exec angi-eval-pg pg_restore -U postgres -d $db /seed/base.dump > $R/runs/_setup/restore-$v.log 2>&1 || true
  echo "$v restore_errors=$(grep -c 'error:' $R/runs/_setup/restore-$v.log || true)"
  docker exec angi-eval-pg psql -U postgres -d $db -q -c 'truncate table core.agent_proposals, core.agent_messages, core.agent_conversations restart identity'
done
# Reco source = released angi-reco (src/reco/EVAL-SOURCE.txt, 16951e6 since 2026-12-09): bring each restored database to its migration head.
for v in $VS; do docker run --rm --network angi-eval -e DATABASE_URL="postgresql://angi_reco:$PG_RECO@angi-eval-pg:5432/angi_eval_$v" -e RECO_API_KEY="$RECO_KEY" -e ENVIRONMENT=development -e PYTHONDONTWRITEBYTECODE=1 -e PYTHONPATH=/srv/angi-source -v E:/ANGI-Agent-Eval/src/reco:/srv/angi-source:ro -w /srv/angi-source --entrypoint alembic angi-reco-runtime:local upgrade head > $R/runs/_setup/alembic-$v.log 2>&1 && echo "$v reco_migration=$(docker exec angi-eval-pg psql -U postgres -d angi_eval_$v -At -c "select version_num from recommendation.alembic_version")" || { echo "$v reco migration FAILED"; tail -5 $R/runs/_setup/alembic-$v.log; exit 1; }; done
# The backend reads reco dish vectors (nhẹ/vừa taste levels): read-only on that one table, as in angi-backend docker/postgres/grant-backend-read-dish-vectors.sql.
for v in $VS; do docker exec angi-eval-pg psql -U postgres -d angi_eval_$v -q -c "grant usage on schema recommendation to angi_backend" -c "grant select on recommendation.dish_vectors to angi_backend"; done
# Migrations add every new config_version inactive, and the dump keeps the one production had active, so switch each database to
# the newest version and rebuild the learned state (Implicit, user vectors) with its rules. RECO_CONFIG pins another version.
for v in $VS; do db=angi_eval_$v
  cv="${RECO_CONFIG:-$(docker exec angi-eval-pg psql -U postgres -d $db -At -c "select max(config_version) from recommendation.algorithm_configs")}"
  docker run --rm --network angi-eval -e DATABASE_URL="postgresql://angi_reco:$PG_RECO@angi-eval-pg:5432/$db" -e RECO_API_KEY="$RECO_KEY" -e ENVIRONMENT=development -e PYTHONDONTWRITEBYTECODE=1 -e PYTHONPATH=/srv/angi-source -v E:/ANGI-Agent-Eval/src/reco:/srv/angi-source:ro -w /srv/angi-source --entrypoint python angi-reco-runtime:local -m scripts.rebuild_learned_state --activate "$cv" > $R/runs/_setup/reco-config-$v.log 2>&1 \
    && echo "$v reco_config=$(docker exec angi-eval-pg psql -U postgres -d $db -At -c "select config_version from recommendation.algorithm_configs where is_active")" \
    || { echo "$v reco config switch FAILED"; tail -5 $R/runs/_setup/reco-config-$v.log; exit 1; }
done
# The image only sleeps by default: reco must be started with the uvicorn entrypoint (until 2026-12-03 it was not, so every run ranked by rating fallback).
for v in $VS; do case $v in v11) i=1;; v20) i=2;; v30) i=3;; v31) i=4;; v40) i=5;; v50) i=6;; esac; n=angi-eval-reco-$v; docker rm -f $n >/dev/null 2>&1 || true
  docker run -d --name $n --network angi-eval -p 127.0.0.1:1811$i:8000 -e DATABASE_URL="postgresql://angi_reco:$PG_RECO@angi-eval-pg:5432/angi_eval_$v" -e RECO_API_KEY="$RECO_KEY" -e LLM_BASE_URL=http://127.0.0.1:9/v1/ -e LLM_TIMEOUT_SECONDS=1 -e ENVIRONMENT=development -e LOG_LEVEL=INFO -e PYTHONDONTWRITEBYTECODE=1 -e PYTHONPATH=/srv/angi-source -v E:/ANGI-Agent-Eval/src/reco:/srv/angi-source:ro -w /tmp --entrypoint uvicorn angi-reco-runtime:local app.main:app --host 0.0.0.0 --port 8000 >/dev/null
done
# Wait until every reco answers its health check, so the first scenario is not ranked by the fallback.
for v in $VS; do case $v in v11) i=1;; v20) i=2;; v30) i=3;; v31) i=4;; v40) i=5;; v50) i=6;; esac
  for t in $(seq 1 30); do curl -s -m 2 -o /dev/null -w '%{http_code}' http://127.0.0.1:1811$i/health | grep -q 200 && break; sleep 2; done
  echo "reco $v health=$(curl -s -m 2 -o /dev/null -w '%{http_code}' http://127.0.0.1:1811$i/health)"
done
docker ps --filter name=angi-eval --format '{{.Names}} {{.Status}} {{.Ports}}'
