// Source keys identify the records used for each measurement and denominator.
const atlas = {
  "asOf": "2026-12-29",
  "cities": {
    "New York City": {
      "group": "United States",
      "rank": 1,
      "pop": 8584629,
      "area": "Five boroughs",
      "note": "NYPD murder and non-negligent manslaughter offenses and revised NYC DOT traffic fatalities. NYC uses the original atlas’s local series throughout."
    },
    "Los Angeles": {
      "group": "United States",
      "rank": 2,
      "pop": 3869089,
      "area": "City limits",
      "note": "LAist reports 290 people killed in 2025. LAPD labels 290 as fatal crashes in its annual review. The units conflict, so the 2025 road count is withheld pending reconciliation.",
      "refs": [
        "LAPD",
        "LAR"
      ]
    },
    "Chicago": {
      "group": "United States",
      "rank": 3,
      "pop": 2731585,
      "area": "City limits",
      "note": "The 2025 city transportation series uses different road coverage from the federal FARS table. A change across 2024–25 can reflect this difference."
    },
    "Houston": {
      "group": "United States",
      "rank": 4,
      "pop": 2397315,
      "area": "City limits",
      "note": ""
    },
    "Phoenix": {
      "group": "United States",
      "rank": 5,
      "pop": 1665481,
      "area": "City limits",
      "note": ""
    },
    "Philadelphia": {
      "group": "United States",
      "rank": 6,
      "pop": 1574281,
      "area": "City limits",
      "note": ""
    },
    "San Antonio": {
      "group": "United States",
      "rank": 7,
      "pop": 1548422,
      "area": "City limits",
      "note": "MCCA notes reporting changes associated with the move to NIBRS. Counts are agency survey returns and may be revised."
    },
    "San Diego": {
      "group": "United States",
      "rank": 8,
      "pop": 1406106,
      "area": "City limits",
      "note": "The 2025 police report separates 27 murders from 12 traffic-related homicide offenses. Its 36-murder comparison is used for 2024 to limit double counting."
    },
    "Dallas": {
      "group": "United States",
      "rank": 9,
      "pop": 1329491,
      "area": "City limits",
      "note": ""
    },
    "Fort Worth": {
      "group": "United States",
      "rank": 10,
      "pop": 1028117,
      "area": "City limits",
      "note": ""
    },
    "New Haven": {
      "group": "United States",
      "pop": 138774,
      "area": "New Haven city, Connecticut",
      "note": "Connecticut OPM lists 14 murders in 2024. The 2025 police briefing used 15 as its prior-year comparison. Road deaths through 2024 use FARS tabulations. The 2025 CTDOT/UConn person records show 12 deaths in 11 crashes as of December 29, 2026. Crash reports can be revised.",
      "refs": [
        "NHCT25",
        "NHNOTE"
      ]
    },
    "Jakarta": {
      "group": "World top ten",
      "rank": 1,
      "pop": 41914000,
      "area": "Metro Jaya police jurisdiction",
      "note": "Police jurisdiction includes parts of surrounding municipalities. Counts use the police year-end briefings; a matching annual population was not verified. The SDG documentation distinguishes homicide victims from the proxy based on police cases. A Metro Jaya release illustrates the difference with 17 victims across 15 cases from January 1 through March 25, 2026. This covers part of a year.",
      "refs": [
        "JKLOC",
        "JKS",
        "JKP"
      ]
    },
    "Dhaka": {
      "group": "World top ten",
      "rank": 2,
      "pop": 36585000,
      "area": "Dhaka city / metropolitan police area",
      "note": "Police data through 2023. The Road Safety Foundation’s city monitoring series begins here in 2024 with different coverage. A matching population was not verified. DMP publishes monthly crime returns. The historical study’s annual series counts murder incidents. Neither establishes an annual total of people killed.",
      "refs": [
        "DHP",
        "DHR"
      ]
    },
    "Tokyo": {
      "group": "World top ten",
      "rank": 3,
      "pop": 33413000,
      "area": "Tokyo Metropolis",
      "note": "Police traffic fatalities and resident vital records have different populations. Tokyo’s 2023 assault entry covers Japanese resident deaths classified in vital records. Only its count is displayed; the combined measure is withheld."
    },
    "New Delhi": {
      "group": "World top ten",
      "rank": 4,
      "pop": 30222000,
      "area": "Delhi police reporting area (NCT)",
      "note": "The national road tables label the reporting area Delhi. Rates use the government’s projected population for Delhi NCT. The UN urban area extends into neighboring states. A verified city murder-victim count is available here for 2022 through 2024."
    },
    "Shanghai": {
      "group": "World top ten",
      "rank": 5,
      "pop": 29559000,
      "area": "Shanghai municipality",
      "note": "The 2025 municipal yearbook lists 46 registered homicide cases for 2024. A forensic study identified 2,696 homicides in 2000–09, but excluded branch-office records. Neither figure establishes a complete annual victim count.",
      "refs": [
        "SHC",
        "SHF"
      ]
    },
    "Guangzhou": {
      "group": "World top ten",
      "rank": 6,
      "pop": 27563000,
      "area": "Guangzhou municipality",
      "note": "Yearbook city traffic series. Coverage can differ from the municipal transport report’s urban-road series. The public-security yearbook gives criminal case totals and a separate road-death count. Municipal health tables group injuries and poisoning together. The Tianhe injury study covers one district’s registered residents.",
      "refs": [
        "GZC",
        "GZH",
        "GZT"
      ]
    },
    "Cairo": {
      "group": "World top ten",
      "rank": 7,
      "pop": 25566000,
      "area": "Cairo Governorate",
      "note": "Road deaths cover Cairo Governorate. The historical UNODC homicide submission identifies the area as Cairo without specifying a boundary. Its homicide rates are source-published."
    },
    "Manila": {
      "group": "World top ten",
      "rank": 8,
      "pop": 24735000,
      "area": "City of Manila",
      "note": "City of Manila proper. The Department of Health publishes registered assault deaths (ICD-10 X85–Y09) and crude rates in annual table 29. Road deaths come from MMDA, with road rates calculated for census years. The published assault rate and the road rate can use different population vintages. The regional NCR series is documented below."
    },
    "Kolkata": {
      "group": "World top ten",
      "rank": 9,
      "pop": 22550000,
      "area": "Kolkata city reporting area",
      "note": "Counts come from city returns. A same-year resident denominator matching the police area was not verified."
    },
    "Seoul": {
      "group": "World top ten",
      "rank": 10,
      "pop": 22490000,
      "area": "Seoul Special City",
      "note": "The city publishes rounded road mortality rates through 2024. The 2025 rate uses its year-end resident estimate. UNODC supplies the 2011–15 homicide counts and rates. Combining the two published rates incorporates their rounding and population vintages."
    },
    "Toronto": {
      "group": "Original peers",
      "area": "City of Toronto",
      "note": "The 2025 road total was provisional as of February 19, 2026."
    },
    "London": {
      "group": "Original peers",
      "area": "Greater London / Metropolitan Police district",
      "note": "Met homicide data exclude the small City of London police district. TfL and the population cover Greater London."
    }
  },
  "sources": {
    "US": {
      "title": "U.S. Census Bureau · July 2025 estimates, table 5 (May 2026)",
      "url": "https://www.census.gov/newsroom/press-releases/2026/vintage-2025-city-town-pop-estimates.html"
    },
    "UN": {
      "title": "UN World Urbanization Prospects 2025 · annex table A4",
      "url": "https://population.un.org/wup/assets/Publications/undesa_pd_2025_wup2025_summary_of_results_final.pdf#page=121"
    },
    "NY": {
      "title": "NYPD, NYC DOT and Census · source notes and original annual series",
      "url": "baseline.html#methods"
    },
    "F21": {
      "title": "NHTSA · 2021 fatalities and population, Table 8",
      "url": "https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813458#page=12"
    },
    "F22": {
      "title": "NHTSA · 2022 fatalities and population, Table 8",
      "url": "https://crashstats.nhtsa.dot.gov/Api/Public/Publication/813590#page=13"
    },
    "F23": {
      "title": "NHTSA · 2023 fatalities and population, Table 8",
      "url": "https://crashstats.nhtsa.dot.gov/Api/Public/Publication/813727#page=13"
    },
    "F24": {
      "title": "NHTSA · 2024 fatalities and population, Table 8",
      "url": "https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813818#page=13"
    },
    "M21": {
      "title": "Major Cities Chiefs Association · 2022 and 2021 year-end agency survey",
      "url": "https://majorcitieschiefs.com/wp-content/uploads/2023/02/MCCA-Violent-Crime-Report-2022-and-2021-Year-End.pdf#page=1"
    },
    "M22": {
      "title": "Major Cities Chiefs Association · 2023 and 2022 year-end agency survey",
      "url": "https://majorcitieschiefs.com/wp-content/uploads/2024/02/MCCA-Violent-Crime-Report-2023-and-2022-Year-End.pdf#page=2"
    },
    "M23": {
      "title": "Major Cities Chiefs Association · 2024 and 2023 year-end agency survey",
      "url": "https://majorcitieschiefs.com/wp-content/uploads/2025/02/MCCA-Violent-Crime-Report-2024-and-2023-Year-End.pdf#page=2"
    },
    "M25": {
      "title": "Major Cities Chiefs Association · 2025 and 2024 year-end agency survey",
      "url": "https://majorcitieschiefs.com/wp-content/uploads/2026/02/MCCA-Violent-Crime-Report-2025-and-2024-Year-End.pdf"
    },
    "TX": {
      "title": "TxDOT · 2025 crashes and injuries by city, fatalities column",
      "url": "https://www.txdot.gov/content/dam/docs/division/trf/crash-records/2025/2025-crashes-injuries-cities-towns.pdf#page=15"
    },
    "PHX": {
      "title": "ADOT city dashboard · June 2026 extract reproduced by Accident Law Group",
      "url": "https://www.accidentlawgroup.com/arizona-accident-tracker/"
    },
    "CHI": {
      "title": "Chicago DOT · 2025 city traffic safety series",
      "url": "https://api.chicago.gov/filenet5/servlets/getDocumentContent?applicationId=CompleteStreets&documentId=%7BC0455FA1-0000-C51B-86C9-7AF4CA75D2F9%7D#page=5"
    },
    "PHL": {
      "title": "Philadelphia · 2026 Vision Zero release, 2025 deaths",
      "url": "https://www.phila.gov/2026-11-02-philadelphia-traffic-deaths-fall-26-percent-vision-zero-report-shows-progress-towards-safer-streets/"
    },
    "SD": {
      "title": "San Diego Police · 2025 annual crime report, murder excluding traffic-related homicides",
      "url": "https://www.sandiego.gov/sites/default/files/2026-03/2025-annual-crime-statistics-report.pdf#page=1"
    },
    "SDR": {
      "title": "San Diego City Council · November 16, 2026, meeting transcript",
      "url": "https://www.openpublica.com/meetings/sandiego-california-city-council-2026-11-16-6b006e09be45b19feab4f4e2"
    },
    "NH": {
      "title": "Connecticut OPM · 2025 Annual Criminal Justice Trends, annual murders by city",
      "url": "https://portal.ct.gov/-/media/opm/cjppd-main/cjppd/cjresearch/annualtrends/2025_annual_cj_trends_final.pdf?hash=267A1193FAAE6526BEC8983299642BFF&rev=8f65dc4fa9964b01b2d852306755a046#page=13"
    },
    "NH25": {
      "title": "New Haven Police end-of-year briefing · January 2026, reported by CT Insider",
      "url": "https://www.ctinsider.com/news/article/new-haven-crime-stats-2025-21294809.php"
    },
    "NHR": {
      "title": "NHTSA FARS · city counts as tabulated by Crime by City, 2020–24",
      "url": "https://crimebycity.com/road-danger/connecticut/new-haven"
    },
    "NHQ": {
      "title": "U.S. Census · New Haven city, decennial counts and July 2025 estimate",
      "url": "https://www.census.gov/quickfacts/newhavencityconnecticut"
    },
    "NHP21": {
      "title": "Connecticut DPH · July 1, 2021 town population",
      "url": "https://portal.ct.gov/dph/-/media/departments-and-agencies/dph/population/town-pop/pop_towns2021pdf.pdf?hash=4382E50B21E996E6BB8F5F04AAAE3D7F&rev=6577c24a6c2440f485c386007733d045#page=2"
    },
    "NHP22": {
      "title": "Connecticut DPH · July 1, 2022 town population",
      "url": "https://portal.ct.gov/-/media/departments-and-agencies/dph/population/town-pop/pop_towns2022pdf.pdf?rev=a331606085194ea5b50b50d1a5c33658#page=4"
    },
    "NHP23": {
      "title": "Connecticut DPH · July 1, 2023 town population",
      "url": "https://portal.ct.gov/-/media/departments-and-agencies/dph/population/town-pop/pop_towns2023pdf.pdf?amp%3Bhash=9BB31F26FFD127A9D27D7D90F753B0A3&rev=5b8cf66252c749eb9aa4fdfc28259468#page=4"
    },
    "NHP24": {
      "title": "Connecticut DPH · July 1, 2024 town population",
      "url": "https://portal.ct.gov/dph/-/media/departments-and-agencies/dph/population/certified-town-pop/pop_towns2024pdf.pdf?hash=91FD24E037682D4B7A37897C45A7D3E4&rev=6c84eb0df97c404a93760718e644628a#page=4"
    },
    "LAR": {
      "title": "LAPD figures reported by LAist · 2025 deaths (coverage differs from FARS)",
      "url": "https://laist.com/transportation/traffic-collisions-vision-zero"
    },
    "NHNOTE": {
      "title": "New Haven · 2026 State of the City address",
      "url": "https://www.newhavenct.gov/Home/Components/News/News/667/334"
    },
    "LAPD": {
      "title": "LAPD · annual review, fatal traffic crashes",
      "url": "https://www.lapdonline.org/app/uploads/APPROVED_2025-LAPD-ANNUAL-Review_Crime-69e650bb3108e.pdf#page=16"
    },
    "J24": {
      "title": "Metro Jaya police year-end briefing · 2024, via Detik",
      "url": "https://news.detik.com/berita/d-7711620/619-orang-tewas-kecelakaan-di-jakarta-dan-sekitarnya-selama-2024"
    },
    "J25": {
      "title": "Metro Jaya police year-end briefing · December 31, 2025, via Detik",
      "url": "https://news.detik.com/berita/d-8286117/2-304-demo-di-2025-kapolda-metro-tekankan-hak-warga-sampaikan-aspirasi"
    },
    "DMP": {
      "title": "Dhaka Metropolitan Police · 2015–23 fatality trend",
      "url": "https://dmp.gov.bd/wp-content/uploads/Road-Safety-Situation-In-Dhaka.pdf#page=22"
    },
    "RS24": {
      "title": "Road Safety Foundation · Dhaka city, 2024, via Daily Star",
      "url": "https://www.thedailystar.net/news/bangladesh/accidents-fires/news/7294-killed-road-accident-2024-rsf-3794926"
    },
    "RS25": {
      "title": "Road Safety Foundation · Dhaka city, 2025, via Business Standard",
      "url": "https://www.tbsnews.net/bangladesh/409-road-accidents-dhaka-claimed-219-lives-2025-road-safety-foundation-1339996"
    },
    "TP": {
      "title": "Tokyo Metropolitan Government · police road deaths, 2021–25",
      "url": "https://www.metro.tokyo.lg.jp/documents/d/tosei/20260422_14_02#page=1"
    },
    "TV": {
      "title": "Tokyo vital statistics · Japanese resident deaths classified as assault, 2023, table 23",
      "url": "https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/jinkonenpo-pdf#page=100"
    },
    "TP23": {
      "title": "Japan Statistics Bureau · October 2023 population",
      "url": "https://www.stat.go.jp/data/jinsui/2023np/pdf/2023np.pdf#page=17"
    },
    "TP24": {
      "title": "Japan Statistics Bureau · October 2024 population",
      "url": "https://www.stat.go.jp/data/jinsui/2024np/pdf/2024np.pdf#page=17"
    },
    "TP25": {
      "title": "Tokyo Metropolitan Government · October 2025 population (thousands)",
      "url": "https://www.english.metro.tokyo.lg.jp/documents/d/english/tokyo-city-profile-and-government_fy2025-edition#page=9"
    },
    "IR25": {
      "title": "India Ministry of Road Transport · Road Accidents in India 2025, tables 6.2 and 6.5",
      "url": "https://morth.gov.in/backend/documents/uploaded/Road%20Accidents%20in%20India%202025.pdf#page=127"
    },
    "IR23": {
      "title": "India Ministry of Road Transport · Road Accidents in India 2023, table 6.2",
      "url": "https://morth.gov.in/backend/documents/uploaded/Road-Accident-in-India-2023-Publications.pdf?ChannelId=3&CompanyId=3&SourceId=6#page=101"
    },
    "IH22": {
      "title": "NCRB · Crime in India 2022, metropolitan murder victims, table 2B.3",
      "url": "https://images.assettype.com/barandbench/2023-12/dc0ba053-a1f0-4e6a-a5f8-e7668ddd2249/NCRB_STATS.pdf#page=223"
    },
    "IH23": {
      "title": "NCRB · Crime in India 2023, metropolitan murder victims, table 2B.3",
      "url": "https://data.opencity.in/dataset/40449a25-7fb3-4e38-91b9-f834af6078e2/resource/b7c71212-9463-4407-ab63-f349403a75b6/download/4f02eaf8-5d55-43d9-9a23-09cd724b5566.pdf#page=223"
    },
    "IP": {
      "title": "Delhi Economic Survey 2025–26 · projected NCT population on March 1, thousands",
      "url": "https://delhiplanning.delhi.gov.in/sites/default/files/Planning/19_chapter_19_demographic_profile.pdf#page=5"
    },
    "SH23": {
      "title": "Shanghai Statistical Yearbook 2024 · table 23.6",
      "url": "https://tjj.sh.gov.cn/tjnj/2024tjnj/C2306.htm"
    },
    "SH24": {
      "title": "Shanghai Statistical Yearbook 2025 · table 23.6",
      "url": "https://tjj.sh.gov.cn/tjnj/2025tjnj/C2306.htm"
    },
    "SP23": {
      "title": "Shanghai municipal overview · 2023 year-end residents",
      "url": "https://english.shanghai.gov.cn/cmsres/b2/b28c98aa466c4e0a9c1ec572ff6e51f0/4870ef4d844b264c050bc9ad4be6bf71.pdf#page=35"
    },
    "SP24": {
      "title": "Shanghai municipal overview · 2024 year-end residents, rounded",
      "url": "https://english.shanghai.gov.cn/en-Overview/20231212/c9aa0f22df154557bbbbb30d996eb2b2.html"
    },
    "GZ": {
      "title": "Guangzhou Statistical Yearbook 2025 · table 18-28",
      "url": "https://tjj.gz.gov.cn/datav/admin/home/www_nj/2025/pdfs/18-28%20%20%E7%A4%BE%E4%BC%9A%E6%B2%BB%E5%AE%89%E4%B8%BB%E8%A6%81%E6%8C%87%E6%A0%87%20%282023-2024%E5%B9%B4%29.pdf#page=1"
    },
    "GP23": {
      "title": "Guangzhou Bureau of Statistics · 2023 year-end residents",
      "url": "https://tjj.gz.gov.cn/stats_newtjyw/tjsj/tjgb/qtgb/content/mpost_9567224.html"
    },
    "GP24": {
      "title": "Guangzhou Bureau of Statistics · 2024 year-end residents",
      "url": "https://tjj.gz.gov.cn/stats_newtjyw/tjsj/tjgb/qtgb/content/mpost_10186269.html"
    },
    "CA24": {
      "title": "CAPMAS · 2024 traffic victims, table 17",
      "url": "https://censusinfo.capmas.gov.eg/metadata-en-v4.2/index.php/catalog/749/download/2205#page=39"
    },
    "CA25": {
      "title": "CAPMAS 2025 road accident release · via Ahram",
      "url": "https://english.ahram.org.eg/NewsClubWorldCup2025/2025/571613.aspx"
    },
    "CP24": {
      "title": "CAPMAS January 2024 governorate estimates · reproduced by ACCORD",
      "url": "https://www.ecoi.net/en/file/local/2112299/ACCORD_Egypt_July_2024.pdf#page=6"
    },
    "CP25": {
      "title": "CAPMAS · Egypt in Figures, July 2025 governorate population",
      "url": "https://www.cairo.gov.eg/media/2bth3iyg/egypt-in-figures2026.pdf#page=28"
    },
    "MA": {
      "title": "Philippine Statistics Authority · NCR 2025 regional tables, table 17.4",
      "url": "https://rssoncr.psa.gov.ph/system/files/publication/Final%202025%20RSET_10th_edition_NCR.pdf#page=777"
    },
    "MP": {
      "title": "Philippine Statistics Authority · 2020 and 2024 city census populations",
      "url": "https://rssoncr.psa.gov.ph/system/files/publication/2026%20Regional%20Social%20Economic%20Trends%20%28RSET%29.pdf#page=14"
    },
    "KR": {
      "title": "Seoul Metropolitan Government · traffic mortality and rates",
      "url": "https://news.seoul.go.kr/traffic/archives/335"
    },
    "KR25": {
      "title": "KOSIS annual series · KoreaFacts extract, October 2026 update",
      "url": "https://koreafacts.org/%EA%B5%90%ED%86%B5%EC%82%AC%EA%B3%A0-%EC%82%AC%EB%A7%9D%EC%9E%90-%EC%88%98/%EC%84%9C%EC%9A%B8/"
    },
    "KP": {
      "title": "Seoul Metropolitan Government · population by year",
      "url": "https://english.seoul.go.kr/seoul-views/meaning-of-seoul/4-population/"
    },
    "LH": {
      "title": "Metropolitan Police · January 2026 release, 2024–25",
      "url": "https://news.met.police.uk/news/violence-crackdown-drives-londons-homicide-rate-to-record-low-504990"
    },
    "LH23": {
      "title": "London Mayor’s Office for Policing and Crime · calendar 2022–23",
      "url": "https://www.london.gov.uk/media/106484/download#page=22"
    },
    "LT": {
      "title": "Transport for London · casualty report 2025",
      "url": "https://tfl.gov.uk/api/document/casualtiesingreaterlondon2025.pdf?id=e22eba3e-219f-447b-8f4a-1b7d8f3d84f5&type=document#page=4"
    },
    "LT22": {
      "title": "Transport for London · Vision Zero Action Plan 2, annual deaths",
      "url": "https://content.tfl.gov.uk/vision-zero-action-plan-2.pdf#page=19"
    },
    "LP": {
      "title": "HM Treasury · November 2026 regional population estimates, thousands",
      "url": "https://www.gov.uk/government/statistics/country-and-regional-analysis-2026/country-and-regional-analysis-november-2026"
    },
    "TPOL": {
      "title": "Toronto Police · December 2025 indicators",
      "url": "https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261624.pdf#page=8"
    },
    "TOR": {
      "title": "City of Toronto · Vision Zero 2025 annual report, p. 12",
      "url": "https://www.toronto.ca/wp-content/uploads/2026/04/95d9-VZAR2025Finala.pdf#page=12"
    },
    "TCP": {
      "title": "Statistics Canada · city population table 17-10-0155, Jan 2026 release reproduced by MkaeSense",
      "url": "https://mkaesense.com/pages/population-canada-estimates"
    },
    "BASE": {
      "title": "2021 benchmark · original police sources",
      "url": "baseline.html#methods"
    },
    "F18": {
      "title": "NHTSA · 2018 city fatalities and population",
      "url": "https://crashstats.nhtsa.dot.gov/api/public/publication/812850#page=11"
    },
    "M19": {
      "title": "MCCA · 2019 and 2018 year-end survey",
      "url": "https://majorcitieschiefs.com/wp-content/uploads/2022/08/mcca_violent_crime_report_2019_and_2018_year_end_update.pdf"
    },
    "F19": {
      "title": "NHTSA · 2019 city fatalities and population",
      "url": "https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813079#page=12"
    },
    "F20": {
      "title": "NHTSA · 2020 city fatalities and population",
      "url": "https://crashstats.nhtsa.dot.gov/Api/Public/Publication/813310#page=12"
    },
    "M20": {
      "title": "MCCA · 2021 and 2020 year-end survey",
      "url": "https://majorcitieschiefs.com/wp-content/uploads/2022/08/MCCA-Violent-Crime-Report-2021-and-2020-Year-End.pdf"
    },
    "UNH": {
      "title": "UNODC · victims of intentional homicide by city, counts and rates per 100,000",
      "url": "https://data.unodc.org/datareport/hom-victim-city"
    },
    "IH24": {
      "title": "NCRB · Crime in India 2024, table 2B.3, total murder victims (column 46)",
      "url": "https://data.opencity.in/dataset/7d883875-921a-4820-b298-713c6219bd90/resource/46f760f4-dcf4-4f95-85c9-2225e2f7bbe8/download/vol1-crimeinindia2024.pdf#page=291"
    },
    "NHCT25": {
      "title": "UConn and CTDOT · New Haven 2025, fatally injured persons and crash IDs",
      "url": "https://gis.cti.uconn.edu/arcgis/rest/services/Crash_Dashboards/Fatality/FeatureServer/1/query?where=UPPER(CrashTownName)%3D'NEW%20HAVEN'%20AND%20CrashDateYear%3D2025%20AND%20InjuryStatus%3D'Fatal%20Injury%20(K)'&outFields=CrashID,CrashPersonID,InjuryStatus&returnGeometry=false&f=pjson"
    },
    "CTMETA": {
      "title": "CTDOT · person-level crash data and reporting lag",
      "url": "https://catalog.data.gov/dataset/person-fatal"
    },
    "PHS2015": {
      "title": "Philippine Health Statistics 2015 · table 29, City of Manila, assault, PDF p. 197",
      "url": "https://drive.google.com/file/d/10W5YQwkrq5hdVvs3X0Y9B9DqV5GgrW1V/view"
    },
    "PHS2016": {
      "title": "Philippine Health Statistics 2016 · table 29, City of Manila, assault, PDF p. 195",
      "url": "https://drive.google.com/file/d/10f5fSQt8L0Ns6cLxqbjoyAzriIRrprPQ/view"
    },
    "PHS2017": {
      "title": "Philippine Health Statistics 2017 · table 29, City of Manila, assault, PDF p. 196",
      "url": "https://drive.google.com/file/d/1vC2VtJ3YHr0m7UBVxv5nLHsGl3cNwFda/view"
    },
    "PHS2018": {
      "title": "Philippine Health Statistics 2018 · table 29, City of Manila, assault, PDF p. 196",
      "url": "https://drive.google.com/file/d/1QY6lKF_q95eR--k_126RLKltEfsq4Cqz/view"
    },
    "PHS2019": {
      "title": "Philippine Health Statistics 2019 · table 29, City of Manila, assault, PDF p. 199",
      "url": "https://drive.google.com/file/d/1F1vf65qRYjt74DTY4U9jcC-2osVfah_X/view"
    },
    "PHS2020": {
      "title": "Philippine Health Statistics 2020 · table 29, City of Manila, assault",
      "url": "https://drive.google.com/file/d/1U6zHmNukmD0ycX-7uGX_qnNHvFwNep0p/view"
    },
    "PHS2021": {
      "title": "Philippine Health Statistics 2021 · table 29, City of Manila, assault, PDF p. 150",
      "url": "https://drive.google.com/file/d/1fCJHsjYOZv8Y0TuMtufk7gZnJ3ln5Wtl/view"
    },
    "PHS2022": {
      "title": "Philippine Health Statistics 2022 · table 29, City of Manila, assault, PDF p. 131",
      "url": "https://drive.google.com/file/d/1QR8cWq0Q16zDpFOXSQQGBVY4n1kekGIJ/view"
    },
    "NCR23": {
      "title": "PSA · 2023 registered deaths by region and cause",
      "url": "https://openstat.psa.gov.ph/PXWeb/pxweb/en/DB/DB__1A__VS__DE/0481A1ADEB2.px/"
    },
    "NCR24": {
      "title": "PSA · 2024 registered deaths by region and cause",
      "url": "https://openstat.psa.gov.ph/PXWeb/pxweb/en/DB/DB__1A__VS__DE/0131A1BDEE7.px/"
    },
    "NCRPOL": {
      "title": "PSA / PNP · regional intentional murder victim rates",
      "url": "https://openstat.psa.gov.ph/PXWeb/pxweb/en/DB/DB__3I__G16/0013I3C1611.px/"
    },
    "JKLOC": {
      "title": "BPS Jakarta · 2025 crime statistics, released September 2026",
      "url": "https://jakarta.bps.go.id/id/publication/2026/09/29/c2a7d783002e5ed1f1c03708/statistik-kriminalitas-provinsi-dki-jakarta-2025.html"
    },
    "JKS": {
      "title": "Jakarta SDG metadata · victim rate and case-count proxy",
      "url": "https://sdgs.jakarta.go.id/file/file/Metadata-Pilar-Hukum-Edisi-II_compressed.pdf#page=13"
    },
    "JKP": {
      "title": "Pusiknas · Metro Jaya cases and victims, January–March 2026",
      "url": "https://pusiknas.polri.go.id/detail_artikel/pembunuhan_cucu_mpok_nori_dan_potret_kasus_di_metro_jaya"
    },
    "DHP": {
      "title": "Dhaka Metropolitan Police · 2025 monthly crime returns",
      "url": "https://dmp.gov.bd/crime_data_year/crime-data-2025/"
    },
    "DHR": {
      "title": "Bangladesh National Defence College · Dhaka homicide incidence study, figure 11",
      "url": "https://ndc.gov.bd/publications/6822d822-dc68-48ce-be06-d116dcf6908e.pdf#page=176"
    },
    "SHC": {
      "title": "Shanghai Statistics Bureau · yearbook table 23.3",
      "url": "https://tjj.sh.gov.cn/tjnj/2025tjnjen/E2303.htm"
    },
    "SHF": {
      "title": "Shanghai Public Security Bureau forensic records · study coverage",
      "url": "https://doi.org/10.1371/journal.pone.0131309"
    },
    "GZC": {
      "title": "Guangzhou Statistics Bureau · public security table 18-28",
      "url": "https://tjj.gz.gov.cn/datav/admin/home/www_nj/2025/pdfs/18-28%20%20%E7%A4%BE%E4%BC%9A%E6%B2%BB%E5%AE%89%E4%B8%BB%E8%A6%81%E6%8C%87%E6%A0%87%20%282023-2024%E5%B9%B4%29.pdf"
    },
    "GZH": {
      "title": "Guangzhou Health Commission · resident causes of death",
      "url": "https://wjw.gz.gov.cn/attachment/8/8036/8036339/10857495.pdf#page=154"
    },
    "GZT": {
      "title": "Tianhe district · 2014–23 registered-resident injury mortality study",
      "url": "https://academic.hep.com.cn/im/CN/Y2024/V13/I4/25"
    }
  },
  "rows": [
    {
      "city": "Cairo",
      "year": 2006,
      "h": 75,
      "t": null,
      "p": null,
      "hs": "UNH",
      "ts": null,
      "ps": null,
      "hr": 0.73,
      "area": "Cairo (UNODC city submission)"
    },
    {
      "city": "Cairo",
      "year": 2007,
      "h": 98,
      "t": null,
      "p": null,
      "hs": "UNH",
      "ts": null,
      "ps": null,
      "hr": 0.94,
      "area": "Cairo (UNODC city submission)"
    },
    {
      "city": "Cairo",
      "year": 2008,
      "h": 143,
      "t": null,
      "p": null,
      "hs": "UNH",
      "ts": null,
      "ps": null,
      "hr": 1.34,
      "area": "Cairo (UNODC city submission)"
    },
    {
      "city": "Cairo",
      "year": 2009,
      "h": 137,
      "t": null,
      "p": null,
      "hs": "UNH",
      "ts": null,
      "ps": null,
      "hr": 1.26,
      "area": "Cairo (UNODC city submission)"
    },
    {
      "city": "Cairo",
      "year": 2010,
      "h": 92,
      "t": null,
      "p": null,
      "hs": "UNH",
      "ts": null,
      "ps": null,
      "hr": 0.83,
      "area": "Cairo (UNODC city submission)"
    },
    {
      "city": "Cairo",
      "year": 2011,
      "h": 271,
      "t": null,
      "p": null,
      "hs": "UNH",
      "ts": null,
      "ps": null,
      "hr": 2.4,
      "area": "Cairo (UNODC city submission)"
    },
    {
      "city": "Cairo",
      "year": 2024,
      "h": null,
      "t": 766,
      "p": 10299821,
      "hs": null,
      "ts": "CA24",
      "ps": "CP24"
    },
    {
      "city": "Cairo",
      "year": 2025,
      "h": null,
      "t": 779,
      "p": 10427030,
      "hs": null,
      "ts": "CA25",
      "ps": "CP25"
    },
    {
      "city": "Chicago",
      "year": 2018,
      "p": 2705994,
      "h": 563,
      "t": 131,
      "hs": "M19",
      "ts": "F18",
      "ps": "F18"
    },
    {
      "city": "Chicago",
      "year": 2019,
      "p": 2693976,
      "h": 492,
      "t": 141,
      "hs": "M19",
      "ts": "F19",
      "ps": "F19"
    },
    {
      "city": "Chicago",
      "year": 2020,
      "p": 2677643,
      "h": 772,
      "t": 190,
      "hs": "M20",
      "ts": "F20",
      "ps": "F20"
    },
    {
      "city": "Chicago",
      "year": 2021,
      "p": 2696555,
      "h": 804,
      "t": 233,
      "hs": "M21",
      "ts": "F21",
      "ps": "F21"
    },
    {
      "city": "Chicago",
      "year": 2022,
      "p": 2665039,
      "h": 709,
      "t": 192,
      "hs": "M22",
      "ts": "F22",
      "ps": "F22"
    },
    {
      "city": "Chicago",
      "year": 2023,
      "p": 2664452,
      "h": 620,
      "t": 167,
      "hs": "M23",
      "ts": "F23",
      "ps": "F23"
    },
    {
      "city": "Chicago",
      "year": 2024,
      "p": 2721308,
      "h": 587,
      "t": 167,
      "hs": "M25",
      "ts": "F24",
      "ps": "F24"
    },
    {
      "city": "Chicago",
      "year": 2025,
      "p": 2731585,
      "h": 417,
      "t": 121,
      "hs": "M25",
      "ts": "CHI",
      "ps": "US"
    },
    {
      "city": "Dallas",
      "year": 2018,
      "p": 1345047,
      "h": 161,
      "t": 198,
      "hs": "M19",
      "ts": "F18",
      "ps": "F18"
    },
    {
      "city": "Dallas",
      "year": 2019,
      "p": 1343573,
      "h": 209,
      "t": 182,
      "hs": "M19",
      "ts": "F19",
      "ps": "F19"
    },
    {
      "city": "Dallas",
      "year": 2020,
      "p": 1343266,
      "h": 254,
      "t": 222,
      "hs": "M20",
      "ts": "F20",
      "ps": "F20"
    },
    {
      "city": "Dallas",
      "year": 2021,
      "p": 1288457,
      "h": 222,
      "t": 228,
      "hs": "M21",
      "ts": "F21",
      "ps": "F21"
    },
    {
      "city": "Dallas",
      "year": 2022,
      "p": 1299544,
      "h": 268,
      "t": 228,
      "hs": "M22",
      "ts": "F22",
      "ps": "F22"
    },
    {
      "city": "Dallas",
      "year": 2023,
      "p": 1302868,
      "h": 248,
      "t": 207,
      "hs": "M23",
      "ts": "F23",
      "ps": "F23"
    },
    {
      "city": "Dallas",
      "year": 2024,
      "p": 1326087,
      "h": 184,
      "t": 227,
      "hs": "M25",
      "ts": "F24",
      "ps": "F24"
    },
    {
      "city": "Dallas",
      "year": 2025,
      "p": 1329491,
      "h": 141,
      "t": 172,
      "hs": "M25",
      "ts": "TX",
      "ps": "US"
    },
    {
      "city": "Dhaka",
      "year": 2015,
      "h": null,
      "t": 297,
      "p": null,
      "hs": null,
      "ts": "DMP",
      "ps": null
    },
    {
      "city": "Dhaka",
      "year": 2016,
      "h": null,
      "t": 247,
      "p": null,
      "hs": null,
      "ts": "DMP",
      "ps": null
    },
    {
      "city": "Dhaka",
      "year": 2017,
      "h": null,
      "t": 197,
      "p": null,
      "hs": null,
      "ts": "DMP",
      "ps": null
    },
    {
      "city": "Dhaka",
      "year": 2018,
      "h": null,
      "t": 206,
      "p": null,
      "hs": null,
      "ts": "DMP",
      "ps": null
    },
    {
      "city": "Dhaka",
      "year": 2019,
      "h": null,
      "t": 230,
      "p": null,
      "hs": null,
      "ts": "DMP",
      "ps": null
    },
    {
      "city": "Dhaka",
      "year": 2020,
      "h": null,
      "t": 163,
      "p": null,
      "hs": null,
      "ts": "DMP",
      "ps": null
    },
    {
      "city": "Dhaka",
      "year": 2021,
      "h": null,
      "t": 224,
      "p": null,
      "hs": null,
      "ts": "DMP",
      "ps": null
    },
    {
      "city": "Dhaka",
      "year": 2022,
      "h": null,
      "t": 297,
      "p": null,
      "hs": null,
      "ts": "DMP",
      "ps": null
    },
    {
      "city": "Dhaka",
      "year": 2023,
      "h": null,
      "t": 243,
      "p": null,
      "hs": null,
      "ts": "DMP",
      "ps": null
    },
    {
      "city": "Dhaka",
      "year": 2024,
      "h": null,
      "t": 246,
      "p": null,
      "hs": null,
      "ts": "RS24",
      "ps": null
    },
    {
      "city": "Dhaka",
      "year": 2025,
      "h": null,
      "t": 219,
      "p": null,
      "hs": null,
      "ts": "RS25",
      "ps": null
    },
    {
      "city": "Fort Worth",
      "year": 2018,
      "p": 895008,
      "h": 60,
      "t": 102,
      "hs": "M19",
      "ts": "F18",
      "ps": "F18"
    },
    {
      "city": "Fort Worth",
      "year": 2019,
      "p": 909585,
      "h": 70,
      "t": 95,
      "hs": "M19",
      "ts": "F19",
      "ps": "F19"
    },
    {
      "city": "Fort Worth",
      "year": 2020,
      "p": 927720,
      "h": 112,
      "t": 110,
      "hs": "M20",
      "ts": "F20",
      "ps": "F20"
    },
    {
      "city": "Fort Worth",
      "year": 2021,
      "p": 935508,
      "h": 118,
      "t": 128,
      "hs": "M21",
      "ts": "F21",
      "ps": "F21"
    },
    {
      "city": "Fort Worth",
      "year": 2022,
      "p": 956709,
      "h": 102,
      "t": 121,
      "hs": "M22",
      "ts": "F22",
      "ps": "F22"
    },
    {
      "city": "Fort Worth",
      "year": 2023,
      "p": 978468,
      "h": 88,
      "t": 118,
      "hs": "M23",
      "ts": "F23",
      "ps": "F23"
    },
    {
      "city": "Fort Worth",
      "year": 2024,
      "p": 1008106,
      "h": 75,
      "t": 111,
      "hs": "M25",
      "ts": "F24",
      "ps": "F24"
    },
    {
      "city": "Fort Worth",
      "year": 2025,
      "p": 1028117,
      "h": 81,
      "t": 112,
      "hs": "M25",
      "ts": "TX",
      "ps": "US"
    },
    {
      "city": "Guangzhou",
      "year": 2023,
      "h": null,
      "t": 807,
      "p": 18827000,
      "hs": null,
      "ts": "GZ",
      "ps": "GP23"
    },
    {
      "city": "Guangzhou",
      "year": 2024,
      "h": null,
      "t": 596,
      "p": 18978000,
      "hs": null,
      "ts": "GZ",
      "ps": "GP24"
    },
    {
      "city": "Houston",
      "year": 2018,
      "p": 2325502,
      "h": 284,
      "t": 204,
      "hs": "M19",
      "ts": "F18",
      "ps": "F18"
    },
    {
      "city": "Houston",
      "year": 2019,
      "p": 2320268,
      "h": 285,
      "t": 256,
      "hs": "M19",
      "ts": "F19",
      "ps": "F19"
    },
    {
      "city": "Houston",
      "year": 2020,
      "p": 2316120,
      "h": 405,
      "t": 266,
      "hs": "M20",
      "ts": "F20",
      "ps": "F20"
    },
    {
      "city": "Houston",
      "year": 2021,
      "p": 2288250,
      "h": 477,
      "t": 337,
      "hs": "M21",
      "ts": "F21",
      "ps": "F21"
    },
    {
      "city": "Houston",
      "year": 2022,
      "p": 2302878,
      "h": 441,
      "t": 323,
      "hs": "M22",
      "ts": "F22",
      "ps": "F22"
    },
    {
      "city": "Houston",
      "year": 2023,
      "p": 2314157,
      "h": 354,
      "t": 296,
      "hs": "M23",
      "ts": "F23",
      "ps": "F23"
    },
    {
      "city": "Houston",
      "year": 2024,
      "p": 2390125,
      "h": 331,
      "t": 351,
      "hs": "M25",
      "ts": "F24",
      "ps": "F24"
    },
    {
      "city": "Houston",
      "year": 2025,
      "p": 2397315,
      "h": 272,
      "t": 293,
      "hs": "M25",
      "ts": "TX",
      "ps": "US"
    },
    {
      "city": "Jakarta",
      "year": 2024,
      "h": null,
      "t": 619,
      "p": null,
      "hs": null,
      "ts": "J24",
      "ps": null
    },
    {
      "city": "Jakarta",
      "year": 2025,
      "h": null,
      "t": 740,
      "p": null,
      "hs": null,
      "ts": "J25",
      "ps": null
    },
    {
      "city": "Kolkata",
      "year": 2022,
      "h": 34,
      "t": 185,
      "p": null,
      "hs": "IH22",
      "ts": "IR23",
      "ps": null
    },
    {
      "city": "Kolkata",
      "year": 2023,
      "h": 43,
      "t": 159,
      "p": null,
      "hs": "IH23",
      "ts": "IR23",
      "ps": null
    },
    {
      "city": "Kolkata",
      "year": 2024,
      "h": 57,
      "t": 191,
      "p": null,
      "hs": "IH24",
      "ts": "IR25",
      "ps": null
    },
    {
      "city": "Kolkata",
      "year": 2025,
      "h": null,
      "t": 154,
      "p": null,
      "hs": null,
      "ts": "IR25",
      "ps": null
    },
    {
      "city": "London",
      "year": 2021,
      "h": 131,
      "t": 75,
      "p": 8805000,
      "hs": "BASE",
      "ts": "LT22",
      "ps": "LP"
    },
    {
      "city": "London",
      "year": 2022,
      "h": 109,
      "t": 102,
      "p": 8917000,
      "hs": "LH23",
      "ts": "LT22",
      "ps": "LP"
    },
    {
      "city": "London",
      "year": 2023,
      "h": 110,
      "t": 95,
      "p": 9067000,
      "hs": "LH23",
      "ts": "LT",
      "ps": "LP"
    },
    {
      "city": "London",
      "year": 2024,
      "h": 109,
      "t": 110,
      "p": 9150000,
      "hs": "LH",
      "ts": "LT",
      "ps": "LP"
    },
    {
      "city": "London",
      "year": 2025,
      "h": 97,
      "t": 95,
      "p": 9123000,
      "hs": "LH",
      "ts": "LT",
      "ps": "LP"
    },
    {
      "city": "Los Angeles",
      "year": 2018,
      "p": 3990456,
      "h": 259,
      "t": 273,
      "hs": "M19",
      "ts": "F18",
      "ps": "F18"
    },
    {
      "city": "Los Angeles",
      "year": 2019,
      "p": 3979576,
      "h": 258,
      "t": 267,
      "hs": "M19",
      "ts": "F19",
      "ps": "F19"
    },
    {
      "city": "Los Angeles",
      "year": 2020,
      "p": 3970219,
      "h": 356,
      "t": 282,
      "hs": "M20",
      "ts": "F20",
      "ps": "F20"
    },
    {
      "city": "Los Angeles",
      "year": 2021,
      "p": 3849297,
      "h": 404,
      "t": 332,
      "hs": "M21",
      "ts": "F21",
      "ps": "F21"
    },
    {
      "city": "Los Angeles",
      "year": 2022,
      "p": 3822238,
      "h": 390,
      "t": 354,
      "hs": "M22",
      "ts": "F22",
      "ps": "F22"
    },
    {
      "city": "Los Angeles",
      "year": 2023,
      "p": 3820914,
      "h": 331,
      "t": 329,
      "hs": "M23",
      "ts": "F23",
      "ps": "F23"
    },
    {
      "city": "Los Angeles",
      "year": 2024,
      "p": 3878704,
      "h": 284,
      "t": 308,
      "hs": "M25",
      "ts": "F24",
      "ps": "F24"
    },
    {
      "city": "Los Angeles",
      "year": 2025,
      "p": 3869089,
      "h": 230,
      "t": null,
      "hs": "M25",
      "ts": null,
      "ps": "US"
    },
    {
      "city": "Manila",
      "year": 2015,
      "p": null,
      "t": null,
      "ps": null,
      "ts": null,
      "h": 199,
      "hr": 11.2,
      "hs": "PHS2015"
    },
    {
      "city": "Manila",
      "year": 2016,
      "p": null,
      "t": null,
      "ps": null,
      "ts": null,
      "h": 507,
      "hr": 30.1,
      "hs": "PHS2016"
    },
    {
      "city": "Manila",
      "year": 2017,
      "p": null,
      "t": null,
      "ps": null,
      "ts": null,
      "h": 472,
      "hr": 26.4,
      "hs": "PHS2017"
    },
    {
      "city": "Manila",
      "year": 2018,
      "p": null,
      "t": null,
      "ps": null,
      "ts": null,
      "h": 301,
      "hr": 16.2,
      "hs": "PHS2018"
    },
    {
      "city": "Manila",
      "year": 2019,
      "p": null,
      "t": null,
      "ps": null,
      "ts": null,
      "h": 229,
      "hr": 12.2,
      "hs": "PHS2019"
    },
    {
      "city": "Manila",
      "year": 2020,
      "h": 140,
      "t": 45,
      "p": 1846513,
      "hs": "PHS2020",
      "ts": "MA",
      "ps": "MP",
      "hr": 7.4
    },
    {
      "city": "Manila",
      "year": 2021,
      "h": 133,
      "t": 42,
      "p": null,
      "hs": "PHS2021",
      "ts": "MA",
      "ps": null,
      "hr": 6.89
    },
    {
      "city": "Manila",
      "year": 2022,
      "h": 69,
      "t": 67,
      "p": null,
      "hs": "PHS2022",
      "ts": "MA",
      "ps": null,
      "hr": 3.5
    },
    {
      "city": "Manila",
      "year": 2023,
      "h": null,
      "t": 52,
      "p": null,
      "hs": null,
      "ts": "MA",
      "ps": null
    },
    {
      "city": "Manila",
      "year": 2024,
      "h": null,
      "t": 67,
      "p": 1902590,
      "hs": null,
      "ts": "MA",
      "ps": "MP"
    },
    {
      "city": "New Delhi",
      "year": 2021,
      "h": null,
      "t": 1239,
      "p": 20571000,
      "hs": null,
      "ts": "IR25",
      "ps": "IP"
    },
    {
      "city": "New Delhi",
      "year": 2022,
      "h": 517,
      "t": 1461,
      "p": 20965000,
      "hs": "IH22",
      "ts": "IR25",
      "ps": "IP"
    },
    {
      "city": "New Delhi",
      "year": 2023,
      "h": 521,
      "t": 1457,
      "p": 21359000,
      "hs": "IH23",
      "ts": "IR25",
      "ps": "IP"
    },
    {
      "city": "New Delhi",
      "year": 2024,
      "h": 522,
      "t": 1551,
      "p": 21752000,
      "hs": "IH24",
      "ts": "IR25",
      "ps": "IP"
    },
    {
      "city": "New Delhi",
      "year": 2025,
      "h": null,
      "t": 1617,
      "p": 22146000,
      "hs": null,
      "ts": "IR25",
      "ps": "IP"
    },
    {
      "city": "New Haven",
      "year": 2010,
      "p": 129779,
      "t": null,
      "h": 23,
      "hs": "NH",
      "ts": null,
      "ps": "NHQ"
    },
    {
      "city": "New Haven",
      "year": 2011,
      "p": null,
      "t": null,
      "h": 34,
      "hs": "NH",
      "ts": null,
      "ps": null
    },
    {
      "city": "New Haven",
      "year": 2012,
      "p": null,
      "t": null,
      "h": 17,
      "hs": "NH",
      "ts": null,
      "ps": null
    },
    {
      "city": "New Haven",
      "year": 2013,
      "p": null,
      "t": null,
      "h": 19,
      "hs": "NH",
      "ts": null,
      "ps": null
    },
    {
      "city": "New Haven",
      "year": 2014,
      "p": null,
      "t": null,
      "h": 12,
      "hs": "NH",
      "ts": null,
      "ps": null
    },
    {
      "city": "New Haven",
      "year": 2015,
      "p": null,
      "t": null,
      "h": 15,
      "hs": "NH",
      "ts": null,
      "ps": null
    },
    {
      "city": "New Haven",
      "year": 2016,
      "p": null,
      "t": null,
      "h": 13,
      "hs": "NH",
      "ts": null,
      "ps": null
    },
    {
      "city": "New Haven",
      "year": 2017,
      "p": null,
      "t": null,
      "h": 7,
      "hs": "NH",
      "ts": null,
      "ps": null
    },
    {
      "city": "New Haven",
      "year": 2018,
      "p": null,
      "t": null,
      "h": 10,
      "hs": "NH",
      "ts": null,
      "ps": null
    },
    {
      "city": "New Haven",
      "year": 2019,
      "p": null,
      "t": null,
      "h": 13,
      "hs": "NH",
      "ts": null,
      "ps": null
    },
    {
      "city": "New Haven",
      "year": 2020,
      "p": 134023,
      "t": 18,
      "h": 21,
      "hs": "NH",
      "ts": "NHR",
      "ps": "NHQ"
    },
    {
      "city": "New Haven",
      "year": 2021,
      "p": 135081,
      "t": 23,
      "h": 26,
      "hs": "NH",
      "ts": "NHR",
      "ps": "NHP21"
    },
    {
      "city": "New Haven",
      "year": 2022,
      "p": 138915,
      "t": 19,
      "h": 15,
      "hs": "NH",
      "ts": "NHR",
      "ps": "NHP22"
    },
    {
      "city": "New Haven",
      "year": 2023,
      "p": 135319,
      "t": 14,
      "h": 22,
      "hs": "NH",
      "ts": "NHR",
      "ps": "NHP23"
    },
    {
      "city": "New Haven",
      "year": 2024,
      "p": 137562,
      "t": 15,
      "h": 14,
      "hs": "NH",
      "ts": "NHR",
      "ps": "NHP24"
    },
    {
      "city": "New Haven",
      "year": 2025,
      "p": 138774,
      "t": 12,
      "h": 16,
      "hs": "NH25",
      "ts": "NHCT25",
      "ps": "NHQ"
    },
    {
      "city": "New York City",
      "year": 2004,
      "p": 8169923,
      "h": 570,
      "t": 297,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2005,
      "p": 8213839,
      "h": 539,
      "t": 321,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2006,
      "p": 8250567,
      "h": 596,
      "t": 324,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2007,
      "p": 8310212,
      "h": 496,
      "t": 275,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2008,
      "p": 8347260,
      "h": 523,
      "t": 292,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2009,
      "p": 8392540,
      "h": 471,
      "t": 260,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2010,
      "p": 8190105,
      "h": 536,
      "t": 273,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2011,
      "p": 8272864,
      "h": 515,
      "t": 250,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2012,
      "p": 8346715,
      "h": 419,
      "t": 279,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2013,
      "p": 8396207,
      "h": 335,
      "t": 299,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2014,
      "p": 8433867,
      "h": 333,
      "t": 259,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2015,
      "p": 8463157,
      "h": 352,
      "t": 234,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2016,
      "p": 8468954,
      "h": 335,
      "t": 232,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2017,
      "p": 8437695,
      "h": 292,
      "t": 224,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2018,
      "p": 8396614,
      "h": 295,
      "t": 206,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2019,
      "p": 8342925,
      "h": 319,
      "t": 221,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2020,
      "p": 8751188,
      "h": 468,
      "t": 243,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2021,
      "p": 8447958,
      "h": 488,
      "t": 276,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2022,
      "p": 8362665,
      "h": 438,
      "t": 263,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2023,
      "p": 8433834,
      "h": 391,
      "t": 267,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2024,
      "p": 8596825,
      "h": 382,
      "t": 252,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "New York City",
      "year": 2025,
      "p": 8584629,
      "h": 309,
      "t": 210,
      "hs": "NY",
      "ts": "NY",
      "ps": "NY"
    },
    {
      "city": "Philadelphia",
      "year": 2018,
      "p": 1584138,
      "h": 351,
      "t": 102,
      "hs": "M19",
      "ts": "F18",
      "ps": "F18"
    },
    {
      "city": "Philadelphia",
      "year": 2019,
      "p": 1584064,
      "h": 355,
      "t": 90,
      "hs": "M19",
      "ts": "F19",
      "ps": "F19"
    },
    {
      "city": "Philadelphia",
      "year": 2020,
      "p": 1578487,
      "h": 499,
      "t": 166,
      "hs": "M20",
      "ts": "F20",
      "ps": "F20"
    },
    {
      "city": "Philadelphia",
      "year": 2021,
      "p": 1576251,
      "h": 562,
      "t": 133,
      "hs": "M21",
      "ts": "F21",
      "ps": "F21"
    },
    {
      "city": "Philadelphia",
      "year": 2022,
      "p": 1567258,
      "h": 516,
      "t": 142,
      "hs": "M22",
      "ts": "F22",
      "ps": "F22"
    },
    {
      "city": "Philadelphia",
      "year": 2023,
      "p": 1550542,
      "h": 405,
      "t": 135,
      "hs": "M23",
      "ts": "F23",
      "ps": "F23"
    },
    {
      "city": "Philadelphia",
      "year": 2024,
      "p": 1573916,
      "h": 268,
      "t": 136,
      "hs": "M25",
      "ts": "F24",
      "ps": "F24"
    },
    {
      "city": "Philadelphia",
      "year": 2025,
      "p": 1574281,
      "h": 220,
      "t": 89,
      "hs": "M25",
      "ts": "PHL",
      "ps": "US"
    },
    {
      "city": "Phoenix",
      "year": 2018,
      "p": 1660272,
      "h": 137,
      "t": 245,
      "hs": "M19",
      "ts": "F18",
      "ps": "F18"
    },
    {
      "city": "Phoenix",
      "year": 2019,
      "p": 1680992,
      "h": 139,
      "t": 205,
      "hs": "M19",
      "ts": "F19",
      "ps": "F19"
    },
    {
      "city": "Phoenix",
      "year": 2020,
      "p": 1708127,
      "h": 200,
      "t": 224,
      "hs": "M20",
      "ts": "F20",
      "ps": "F20"
    },
    {
      "city": "Phoenix",
      "year": 2021,
      "p": 1624569,
      "h": 198,
      "t": 291,
      "hs": "M21",
      "ts": "F21",
      "ps": "F21"
    },
    {
      "city": "Phoenix",
      "year": 2022,
      "p": 1644409,
      "h": 223,
      "t": 311,
      "hs": "M22",
      "ts": "F22",
      "ps": "F22"
    },
    {
      "city": "Phoenix",
      "year": 2023,
      "p": 1650070,
      "h": 192,
      "t": 308,
      "hs": "M23",
      "ts": "F23",
      "ps": "F23"
    },
    {
      "city": "Phoenix",
      "year": 2024,
      "p": 1673164,
      "h": 138,
      "t": 279,
      "hs": "M25",
      "ts": "F24",
      "ps": "F24"
    },
    {
      "city": "Phoenix",
      "year": 2025,
      "p": 1665481,
      "h": 119,
      "t": 238,
      "hs": "M25",
      "ts": "PHX",
      "ps": "US"
    },
    {
      "city": "San Antonio",
      "year": 2018,
      "p": 1532233,
      "h": 107,
      "t": 148,
      "hs": "M19",
      "ts": "F18",
      "ps": "F18"
    },
    {
      "city": "San Antonio",
      "year": 2019,
      "p": 1547253,
      "h": 105,
      "t": 151,
      "hs": "M19",
      "ts": "F19",
      "ps": "F19"
    },
    {
      "city": "San Antonio",
      "year": 2020,
      "p": 1567118,
      "h": 128,
      "t": 157,
      "hs": "M20",
      "ts": "F20",
      "ps": "F20"
    },
    {
      "city": "San Antonio",
      "year": 2021,
      "p": 1451853,
      "h": 161,
      "t": 200,
      "hs": "M21",
      "ts": "F21",
      "ps": "F21"
    },
    {
      "city": "San Antonio",
      "year": 2022,
      "p": 1472909,
      "h": 231,
      "t": 203,
      "hs": "M22",
      "ts": "F22",
      "ps": "F22"
    },
    {
      "city": "San Antonio",
      "year": 2023,
      "p": 1495295,
      "h": 164,
      "t": 178,
      "hs": "M23",
      "ts": "F23",
      "ps": "F23"
    },
    {
      "city": "San Antonio",
      "year": 2024,
      "p": 1526656,
      "h": 126,
      "t": 179,
      "hs": "M25",
      "ts": "F24",
      "ps": "F24"
    },
    {
      "city": "San Antonio",
      "year": 2025,
      "p": 1548422,
      "h": 106,
      "t": 167,
      "hs": "M25",
      "ts": "TX",
      "ps": "US"
    },
    {
      "city": "San Diego",
      "year": 2018,
      "p": 1425976,
      "h": 35,
      "t": 95,
      "hs": "M19",
      "ts": "F18",
      "ps": "F18"
    },
    {
      "city": "San Diego",
      "year": 2019,
      "p": 1423851,
      "h": 50,
      "t": 88,
      "hs": "M19",
      "ts": "F19",
      "ps": "F19"
    },
    {
      "city": "San Diego",
      "year": 2020,
      "p": 1422420,
      "h": 56,
      "t": 104,
      "hs": "M20",
      "ts": "F20",
      "ps": "F20"
    },
    {
      "city": "San Diego",
      "year": 2021,
      "p": 1381611,
      "h": 57,
      "t": 118,
      "hs": "M21",
      "ts": "F21",
      "ps": "F21"
    },
    {
      "city": "San Diego",
      "year": 2022,
      "p": 1381162,
      "h": 51,
      "t": 118,
      "hs": "M22",
      "ts": "F22",
      "ps": "F22"
    },
    {
      "city": "San Diego",
      "year": 2023,
      "p": 1388320,
      "h": 45,
      "t": 94,
      "hs": "M23",
      "ts": "F23",
      "ps": "F23"
    },
    {
      "city": "San Diego",
      "year": 2024,
      "p": 1404452,
      "h": 36,
      "t": 109,
      "hs": "SD",
      "ts": "F24",
      "ps": "F24"
    },
    {
      "city": "San Diego",
      "year": 2025,
      "p": 1406106,
      "h": 27,
      "t": 92,
      "hs": "SD",
      "ts": "SDR",
      "ps": "US"
    },
    {
      "city": "Seoul",
      "year": 2004,
      "h": null,
      "t": 468,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 4.5
    },
    {
      "city": "Seoul",
      "year": 2006,
      "h": null,
      "t": 452,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 4.4
    },
    {
      "city": "Seoul",
      "year": 2008,
      "h": null,
      "t": 482,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 4.6
    },
    {
      "city": "Seoul",
      "year": 2009,
      "h": null,
      "t": 501,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 4.8
    },
    {
      "city": "Seoul",
      "year": 2010,
      "h": null,
      "t": 429,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 4.1
    },
    {
      "city": "Seoul",
      "year": 2011,
      "h": 83,
      "t": 435,
      "p": null,
      "hs": "UNH",
      "ts": "KR",
      "ps": null,
      "tr": 4.1,
      "hr": 0.83
    },
    {
      "city": "Seoul",
      "year": 2012,
      "h": 67,
      "t": 424,
      "p": null,
      "hs": "UNH",
      "ts": "KR",
      "ps": null,
      "tr": 4.1,
      "hr": 0.67
    },
    {
      "city": "Seoul",
      "year": 2013,
      "h": 49,
      "t": 378,
      "p": null,
      "hs": "UNH",
      "ts": "KR",
      "ps": null,
      "tr": 3.7,
      "hr": 0.49
    },
    {
      "city": "Seoul",
      "year": 2014,
      "h": 57,
      "t": 400,
      "p": null,
      "hs": "UNH",
      "ts": "KR",
      "ps": null,
      "tr": 4,
      "hr": 0.57
    },
    {
      "city": "Seoul",
      "year": 2015,
      "h": 67,
      "t": 376,
      "p": null,
      "hs": "UNH",
      "ts": "KR",
      "ps": null,
      "tr": 3.8,
      "hr": 0.67
    },
    {
      "city": "Seoul",
      "year": 2016,
      "h": null,
      "t": 348,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 3.41
    },
    {
      "city": "Seoul",
      "year": 2017,
      "h": null,
      "t": 343,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 3.39
    },
    {
      "city": "Seoul",
      "year": 2018,
      "h": null,
      "t": 304,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 3.13
    },
    {
      "city": "Seoul",
      "year": 2019,
      "h": null,
      "t": 250,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 2.59
    },
    {
      "city": "Seoul",
      "year": 2020,
      "h": null,
      "t": 219,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 2.3
    },
    {
      "city": "Seoul",
      "year": 2021,
      "h": null,
      "t": 243,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 2.6
    },
    {
      "city": "Seoul",
      "year": 2022,
      "h": null,
      "t": 221,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 2.3
    },
    {
      "city": "Seoul",
      "year": 2023,
      "h": null,
      "t": 180,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 1.9
    },
    {
      "city": "Seoul",
      "year": 2024,
      "h": null,
      "t": 212,
      "p": null,
      "hs": null,
      "ts": "KR",
      "ps": null,
      "tr": 2.3
    },
    {
      "city": "Seoul",
      "year": 2025,
      "h": null,
      "t": 212,
      "p": 9579177,
      "hs": null,
      "ts": "KR25",
      "ps": "KP"
    },
    {
      "city": "Shanghai",
      "year": 2023,
      "h": null,
      "t": 1096,
      "p": 24874500,
      "hs": null,
      "ts": "SH23",
      "ps": "SP23"
    },
    {
      "city": "Shanghai",
      "year": 2024,
      "h": null,
      "t": 1054,
      "p": 24800000,
      "hs": null,
      "ts": "SH24",
      "ps": "SP24"
    },
    {
      "city": "Tokyo",
      "year": 2021,
      "h": null,
      "t": 133,
      "p": null,
      "hs": null,
      "ts": "TP",
      "ps": null
    },
    {
      "city": "Tokyo",
      "year": 2022,
      "h": null,
      "t": 132,
      "p": null,
      "hs": null,
      "ts": "TP",
      "ps": null
    },
    {
      "city": "Tokyo",
      "year": 2023,
      "h": 6,
      "t": 136,
      "p": 14086000,
      "hs": "TV",
      "ts": "TP",
      "ps": "TP23",
      "noHRate": true,
      "noSum": true
    },
    {
      "city": "Tokyo",
      "year": 2024,
      "h": null,
      "t": 146,
      "p": 14178000,
      "hs": null,
      "ts": "TP",
      "ps": "TP24"
    },
    {
      "city": "Tokyo",
      "year": 2025,
      "h": null,
      "t": 134,
      "p": 14273000,
      "hs": null,
      "ts": "TP",
      "ps": "TP25"
    },
    {
      "city": "Toronto",
      "year": 2021,
      "h": 85,
      "t": 60,
      "p": 2917666,
      "hs": "BASE",
      "ts": "TOR",
      "ps": "TCP"
    },
    {
      "city": "Toronto",
      "year": 2022,
      "h": 71,
      "t": 50,
      "p": 2988742,
      "hs": "M22",
      "ts": "TOR",
      "ps": "TCP"
    },
    {
      "city": "Toronto",
      "year": 2023,
      "h": 73,
      "t": 45,
      "p": 3134010,
      "hs": "M23",
      "ts": "TOR",
      "ps": "TCP"
    },
    {
      "city": "Toronto",
      "year": 2024,
      "h": 85,
      "t": 49,
      "p": 3280417,
      "hs": "TPOL",
      "ts": "TOR",
      "ps": "TCP"
    },
    {
      "city": "Toronto",
      "year": 2025,
      "h": 44,
      "t": 39,
      "p": 3271830,
      "hs": "TPOL",
      "ts": "TOR",
      "ps": "TCP"
    }
  ],
  "localReview": [
    [
      "New Haven",
      "12 road deaths in 2025",
      "The Connecticut crash repository lists 12 unique fatally injured people in 11 crashes within the city. One crash killed two people. The records reflect reports received by December 29, 2026.",
      [
        "NHCT25",
        "CTMETA",
        "NHNOTE"
      ]
    ],
    [
      "Manila",
      "8 years of city assault deaths",
      "The city series runs from 2015 through 2022. For the larger National Capital Region, PSA registered 324 assault deaths in 2023 and 332 in 2024 by usual residence, all ages and both sexes. The separate police indicator for murder victims was 2.90 per 100,000 in the NCR in 2024. These regional figures sit outside the city charts.",
      [
        "PHS2015",
        "PHS2022",
        "NCR23",
        "NCR24",
        "NCRPOL"
      ]
    ],
    [
      "Jakarta",
      "Annual victim count unverified",
      "The SDG documentation distinguishes homicide victims from the proxy based on police cases. A Metro Jaya release illustrates the difference with 17 victims across 15 cases from January 1 through March 25, 2026. This covers part of a year.",
      [
        "JKLOC",
        "JKS",
        "JKP"
      ]
    ],
    [
      "Dhaka",
      "Annual victim count unverified",
      "DMP publishes monthly crime returns. The historical study’s annual series counts murder incidents. Neither establishes an annual total of people killed.",
      [
        "DHP",
        "DHR"
      ]
    ],
    [
      "Shanghai",
      "Annual victim count unverified",
      "The 2025 municipal yearbook lists 46 registered homicide cases for 2024. A forensic study identified 2,696 homicides in 2000–09, but excluded branch-office records. Neither figure establishes a complete annual victim count.",
      [
        "SHC",
        "SHF"
      ]
    ],
    [
      "Guangzhou",
      "Annual victim count unverified",
      "The public-security yearbook gives criminal case totals and a separate road-death count. Municipal health tables group injuries and poisoning together. The Tianhe injury study covers one district’s registered residents.",
      [
        "GZC",
        "GZH",
        "GZT"
      ]
    ]
  ]
};
