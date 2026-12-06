# Evaluation report: final-43x2

Scenario runs: 86. Model calls: 538. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 79/86 | 91.9% | 180 | 0 | 538 | 9,996,044 | 7,331,110 | 147,895 | 10,143,939 | 117,953 | 128,404 | 8.2 | 15.3 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v30 | 6/6 | 9,029 | 1 |
| scope | v30 | 6/6 | 9,052 | 1 |
| suggest | v30 | 8/8 | 35,759 | 3 |
| plan | v30 | 8/8 | 53,924 | 3 |
| edit | v30 | 10/10 | 134,780 | 7 |
| save | v30 | 4/6 | 88,981 | 5 |
| area | v30 | 12/14 | 56,700 | 4 |
| conversation | v30 | 25/28 | 218,678 | 10 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v30 | save-confirm | committed should be true |
| v30 | noido-plan | check insideZone: draftItems=6 outer=1 |
| v30 | c14-add-kind | check fullPlan: items=0 days=3; check adds: before=0 after=9 keptAll=true new=1/breakfast/239,1/lunch/186,1/dinner/240,2/breakfast/245,2/lunch/275,2/dinner/254,3/breakfast/296,3/lunch/189,3/dinner/185 |
| v30 | c109-spicy-after-specialty | check notFromOffered: items=0 fromOffered=0 |
| v30 | save-confirm | committed should be true |
| v30 | noithanh-suggest | check insideZone: dishes=0 outer=0 |
| v30 | c131-korean | check replaceKorean:1/lunch:x: othersKept=true was=Sushi tổng hợp now=Sushi tổng hợp |
