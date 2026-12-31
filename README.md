# How Safe Is New York City?

[Open the safety overview](https://kejjeh.github.io/nyc-mortality-atlas/) · [City trends](https://kejjeh.github.io/nyc-mortality-atlas/compare.html) · [Subway](https://kejjeh.github.io/nyc-mortality-atlas/nyc-mobility.html#subway) · [Cycling](https://kejjeh.github.io/nyc-mortality-atlas/nyc-mobility.html#cycling) · [Project log](PROJECT_LOG.md) · [Open the original 2021 benchmark](https://kejjeh.github.io/nyc-mortality-atlas/baseline.html)

Compare annual homicide and road deaths for the ten most populous U.S. incorporated places, ten most populous UN urban areas, New Haven, London and Toronto. Selection uses July 2025 population rankings from the U.S. Census Bureau (Vintage 2025, table 5) and UN World Urbanization Prospects 2025 (table A4). Source review date: December 29, 2026. The latest full calendar year is 2025. Coverage varies by city and cause.

## Explore

Choose up to three cities, a date range, counts or crude rates, and either cause or their sum. The trend chart preserves missing years. The snapshot can compare each city's latest reading, the end year, or the latest year shared by every member of a cohort. The city-by-year heatmap displays the entire cohort on one color scale. The cause composition uses same-year counts. The annual table and CSV contain the inputs and links.

Most large U.S. city series begin in 2018. Homicides come from year-end police returns, with source-specific revisions. San Diego uses the local murder category for 2024–25 to exclude traffic-related offenses. Road deaths through 2024 generally use each year's NHTSA large-city table. State and local releases extend coverage through 2025, with series breaks identified on charts. NYC retains its 2004–25 local NYPD and DOT series. New Haven uses Connecticut OPM murder counts through 2024, a police briefing for 2025, and a secondary FARS city tabulation for 2020–24. For 2025, the CTDOT/UConn Person Fatal layer returns 12 distinct `CrashPersonID` values in 11 distinct `CrashID` values after filtering for New Haven, crash year 2025 and `Fatal Injury (K)`. This supersedes the mayor’s approximate comparison. The police reporting system can revise records.

The December 29 local-source review adds the City of Manila’s registered assault deaths and published rates for 2015–22. Each annual row links to table 29 of the corresponding Philippine Health Statistics volume. Metro Manila (NCR) death-registration counts for 2023–24 cover a larger area and appear in the source notes only. Jakarta, Dhaka, Shanghai and Guangzhou retain missing citywide homicide totals. The [local source checks](https://kejjeh.github.io/nyc-mortality-atlas/#local-review) document the most relevant local records and their units or coverage.

## Mobility comparisons

The subway view compares 2025 entry volume with city population for scale. The separate time-based model divides the reported murder count by estimated person-years inside the system. The cycling chart compares annual counts by vehicle type. Select **Annual data and sources** for the records and underlying reports. The citywide series and bicycle reports have different publication dates and may reflect different revisions.

The navigation, typography and chart hierarchy draw on [Awesome Design MD](https://github.com/VoltAgent/awesome-design-md) and [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).

## Data and comparability

### Reproducing the mobility comparisons

The six-system chart uses calendar 2023–25 from the FTA [major event rows](https://data.transportation.gov/d/9ivb-8ae9) and [monthly service rows](https://data.transportation.gov/d/5ti2-5uiv). Select heavy rail (`mode='HR'`) and the named operating agency. Sum `total_fatalities` in events whose `lower(event_type)` contains `homicide`, including fatalities in homicide events against workers. Join onto each agency-year of monthly service and sum `ridership`; all 18 agency-years had 12 populated months. A zero represents no matching federal event. The three-year rate is a ratio of sums. The federal event classification and NYPD geography and reporting rules need not produce the same count.

For NYC exposure, use the [2025 annual service row](https://data.transportation.gov/d/74ek-quhs) for MTA New York City Transit, HR, Annual Total. Estimated time aboard in hours equals passenger-miles times train revenue hours divided by train revenue miles. Add annual unlinked boardings times the assumed total wait in hours. Station walking and differences between passenger-weighted operating speeds and average service speed remain unmeasured. Federal boardings include transfers, while MTA fare entries count entries into the system. For the published weekday delay check, divide the sums of total_apt and total_att separately by the sum of num_passengers in the [MTA line-period rows](https://data.ny.gov/d/r7qk-6tcy) for calendar 2025.

Cycling peers use NHTSA's [2023](https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813739#page=12) and [2024](https://crashstats.nhtsa.dot.gov/Api/Public/Publication/813822#page=12) city tables, including each edition's resident denominator. The cohort combines the ten largest U.S. cities in the atlas and the central cities of the six transit peers. The local trip rate uses all NYC cyclist deaths divided by the same year's [estimated total cycling trips](https://www.nyc.gov/html/dot/html/bicyclists/bikestats.shtml). City comparisons per 100 million modeled trips use each city's own ACS 1-year table B08301 commuter estimate (E018; M018 is the 90% margin of error), two one-way trips, the NACTO factor of five total trips per work trip, and 365 or 366 days. The 2023–24 pooled value uses sums. These estimates are approximate: resident commuters and all riders traveling inside city limits are different populations. The common model is distinct from NYC DOT's published historical series and cannot distinguish bicycle types. See the chart methodology for the primary source files and sensitivity checks.

All source links and reporting areas are in `data.js`. Each row identifies the city, calendar year, homicide count (`h`), road death count (`t`), resident denominator (`p`) and their respective source keys (`hs`, `ts`, `ps`). Optional `hr` and `tr` supply published homicide and road rates. An observation can override the default reporting area. `noHRate` and `noSum` identify incompatible coverage. Null means no eligible value was verified. A city's selection population is never used as a substitute denominator.

Rates are crude and expressed per 100,000 residents. The combined statistic is an arithmetic index built from both observations for the same jurisdiction and year. Source definitions, incident versus residence basis and population vintages differ. Rankings apply only to eligible places shown. For a time comparison use the same metric, units and source coverage. Purely count-based charts describe the burden and are sensitive to population size.

## Run or update

Open `index.html` directly in a modern browser. The dashboard loads local scripts and CSS without a backend, package installation or external chart services. GitHub Pages serves the root of `main`. The original dashboard and its sources remain in `baseline.html`.

To refresh, check the dated publications in the source registry. Add only completed years, verify the reporting unit and boundaries, and record the population source or a directly reported rate. Keep unavailable components null. Add a methodological note and mark discontinuities in `changedBasis` if the source definition changes. Check both year modes, missing-data behavior and exported values before publishing.


### Nationwide city records

The national explorer reads versioned JSON from the public city-data branch. FBI Table 8 supplies reporting-area homicide counts and populations (2023–25). FARS supplies people killed by crash location (2023–24). The explorer never joins FBI and FARS populations by city name. Within-source histories use state plus FBI city label, or state plus FARS city code. Renames or jurisdiction changes can interrupt comparability.

GitHub Actions runs the city-data workflow on source changes, on the sixth of each month, or on manual dispatch. It downloads source workbooks and crash archives on an ephemeral runner, validates and aggregates all configured years, records hashes, then publishes the complete snapshot in one commit to city-data. Readers retrieve a manifest followed by hash-named files. Previous files remain available to clients holding an older manifest. Failures before publication leave the last completed snapshot available. To add a newly released year, extend the respective year list in the workflow and review coverage and definitions. No desktop scheduler, API-account secret or database service is required.
