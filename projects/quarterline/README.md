# Quarterline

Compare Scottish A&E attendance with the share of visits lasting over four hours, month by month from 2019 to 2026.

October attendances rose from 143,474 in 2019 to 145,456 in 2026. The share lasting over four hours rose from 12.0% to 36.9%. The comparison describes recorded attendance, without inferring cause.

Source [Public Health Scotland, October 2026 release](https://www.opendata.nhs.scot/dataset/997acaa5-afe0-49d9-b333-dcf84584603d/resource/37ba17b1-c323-492c-87d5-e986aae9ab59/download/monthly_ae_activity_202610.csv), under the [Open Government Licence 3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Group the All attendance category by Month across treatment locations and sum NumberOfAttendancesAll and NumberOver4HoursAll. Divide national counts, never average site percentages. The 2026 year ends in October in this release, so matching comparisons offer January through October. Codex also prepared the aggregate data and chart design.

## Running locally

From this folder run `python -m http.server 8040 --bind 127.0.0.1` and visit http://127.0.0.1:8040/. Run `node --test model.test.mjs` to check the model.

## Attribution

OpenAI Codex created the concept, code, tests and copy for Ayush Ojha. The interface uses original code-drawn graphics.

[The Data Lab Community Data Visualisation Competition](https://thedatalab.com/data-visualisation-competition/)
