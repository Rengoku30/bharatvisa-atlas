import type { CountryVisaProfile, PortalLink, RegionName, VisaEase } from '../types/visa';

type CompactCountryRow = [
  iso3: string,
  iso2: string,
  numericCode: string,
  name: string,
  region: RegionName,
  lat: number,
  lng: number,
  visaEase: VisaEase,
  maxStay: string,
  touristFeeLocal: string,
  touristFeeInr: number,
  processingTime: string,
  officialName: string,
  officialUrl: string,
  vacOrPartner: 'VFS' | 'BLS' | 'TLS' | 'DIRECT' | 'EVISA',
  isMicrostate?: boolean,
];

const RAW_COUNTRIES: CompactCountryRow[] = [
  // ================= ASIA =================
  ['IND', 'IN', '356', 'India', 'Asia', 20.59, 78.96, 'visa-free', 'Home Country', '₹0', 0, 'Origin Hub', 'Ministry of External Affairs', 'https://www.mea.gov.in', 'DIRECT'],
  ['NPL', 'NP', '524', 'Nepal', 'Asia', 28.39, 84.12, 'visa-free', 'Unlimited (Treaty)', 'Free', 0, 'Instant', 'Dept. of Immigration Nepal', 'https://www.immigration.gov.np', 'DIRECT'],
  ['BTN', 'BT', '064', 'Bhutan', 'Asia', 27.51, 90.43, 'visa-free', 'Entry Permit (SDF)', '₹1,200/night SDF', 1200, 'Same Day', 'Dept. of Immigration Bhutan', 'https://immi.gov.bt', 'DIRECT'],
  ['MDV', 'MV', '462', 'Maldives', 'Asia', 3.20, 73.22, 'voa', '30 Days (Free VOA)', 'Free (IMUGA req.)', 0, 'On Arrival', 'Maldives Immigration (IMUGA)', 'https://imuga.immigration.gov.mv', 'DIRECT', true],
  ['LKA', 'LK', '144', 'Sri Lanka', 'Asia', 7.87, 80.77, 'evisa', '30 Days', 'Free / USD 50 ETA', 0, '1–2 Days', 'Sri Lanka ETA Portal', 'https://www.eta.gov.lk', 'EVISA'],
  ['THA', 'TH', '764', 'Thailand', 'Asia', 15.87, 100.99, 'visa-free', '60 Days', 'Free (TDAC card)', 0, 'Instant', 'Thailand eVisa / Immigration', 'https://www.thaievisa.go.th', 'EVISA'],
  ['MYS', 'MY', '458', 'Malaysia', 'Asia', 4.21, 101.98, 'visa-free', '30 Days (MDAC req.)', 'Free', 0, 'Instant', 'Malaysia Immigration (MDAC)', 'https://imigresen-online.imi.gov.my', 'DIRECT'],
  ['IDN', 'ID', '360', 'Indonesia', 'Asia', -0.79, 113.92, 'voa', '30 Days (e-VOA)', 'IDR 500,000', 2700, 'Instant / 1 Day', 'Indonesia e-VOA Portal', 'https://evisa.imigrasi.go.id', 'EVISA'],
  ['VNM', 'VN', '704', 'Vietnam', 'Asia', 14.06, 108.28, 'evisa', '90 Days', 'USD 25', 2100, '3–5 Business Days', 'Vietnam Immigration eVisa', 'https://evisa.gov.vn', 'EVISA'],
  ['SGP', 'SG', '702', 'Singapore', 'Asia', 1.35, 103.82, 'embassy', '30 Days', 'SGD 30 + Agent Fee', 2800, '3–5 Business Days', 'ICA Singapore', 'https://www.ica.gov.sg', 'VFS', true],
  ['JPN', 'JP', '392', 'Japan', 'Asia', 36.20, 138.25, 'evisa', '15–90 Days', '₹500 + VFS Fee', 1300, '5–7 Business Days', 'MOFA Japan / Japan eVisa', 'https://www.evisa.mofa.go.jp', 'VFS'],
  ['KOR', 'KR', '410', 'South Korea', 'Asia', 35.91, 127.77, 'embassy', '30–90 Days', 'USD 40 + VFS', 4800, '7–12 Business Days', 'Korea Visa Portal', 'https://www.visa.go.kr', 'VFS'],
  ['CHN', 'CN', '156', 'China', 'Asia', 35.86, 104.19, 'embassy', '30 Days', '₹2,900 + CVASC', 5200, '4–7 Business Days', 'Chinese Visa Application Center', 'https://www.visaforchina.cn', 'VFS'],
  ['KHM', 'KH', '116', 'Cambodia', 'Asia', 12.57, 104.99, 'voa', '30 Days', 'USD 30–36', 3000, '1–3 Days', 'Cambodia e-Visa Official', 'https://www.evisa.gov.kh', 'EVISA'],
  ['LAO', 'LA', '418', 'Laos', 'Asia', 19.86, 102.50, 'voa', '30 Days', 'USD 40–50', 3800, '1–3 Days', 'Lao Official eVisa', 'https://laoevisa.gov.la', 'EVISA'],
  ['MMR', 'MM', '104', 'Myanmar', 'Asia', 21.91, 95.96, 'evisa', '28 Days', 'USD 50', 4200, '3–5 Business Days', 'Myanmar eVisa Portal', 'https://evisa.moip.gov.mm', 'EVISA'],
  ['PHL', 'PH', '608', 'Philippines', 'Asia', 12.88, 121.77, 'visa-free', '14 Days (30 w/ US/UK/Schengen)', 'Free', 0, 'Instant', 'Bureau of Immigration PH', 'https://immigration.gov.ph', 'DIRECT'],
  ['KAZ', 'KZ', '398', 'Kazakhstan', 'Asia', 48.02, 66.92, 'visa-free', '14 Days', 'Free', 0, 'Instant', 'Kazakhstan Visa Portal', 'https://www.vmp.gov.kz', 'DIRECT'],
  ['UZB', 'UZ', '860', 'Uzbekistan', 'Asia', 41.38, 64.59, 'evisa', '30 Days', 'USD 20', 1700, '2–3 Business Days', 'Uzbekistan Official e-Visa', 'https://e-visa.gov.uz', 'EVISA'],
  ['KGZ', 'KG', '417', 'Kyrgyzstan', 'Asia', 41.20, 74.77, 'evisa', '30–60 Days', 'USD 51', 4300, '3–5 Business Days', 'Kyrgyz Republic e-Visa', 'https://www.evisa.e-gov.kg', 'EVISA'],
  ['TJK', 'TJ', '762', 'Tajikistan', 'Asia', 38.86, 71.28, 'evisa', '60 Days', 'USD 30', 2550, '2–4 Business Days', 'Tajikistan e-Visa', 'https://www.evisa.tj', 'EVISA'],
  ['TKM', 'TM', '795', 'Turkmenistan', 'Asia', 38.97, 59.56, 'embassy', '10–30 Days (LOI req.)', 'USD 55', 4700, '10–15 Days', 'State Migration Service TM', 'https://migration.gov.tm', 'DIRECT'],
  ['MNG', 'MN', '496', 'Mongolia', 'Asia', 46.86, 103.85, 'evisa', '30 Days', 'USD 51', 4300, '3 Business Days', 'Mongolia Official eVisa', 'https://evisa.mn', 'EVISA'],
  ['BGD', 'BD', '050', 'Bangladesh', 'Asia', 23.68, 90.36, 'embassy', '30 Days', 'Free (Processing fee)', 900, '5–10 Business Days', 'Bangladesh Online Visa', 'https://www.visa.gov.bd', 'DIRECT'],
  ['PAK', 'PK', '586', 'Pakistan', 'Asia', 30.38, 69.35, 'embassy', 'Strict Bilateral Visa', 'Nominal', 1000, '30–60 Days', 'Pakistan Online Visa', 'https://visa.nadra.gov.pk', 'DIRECT'],
  ['AFG', 'AF', '004', 'Afghanistan', 'Asia', 33.94, 67.71, 'embassy', 'Special Clearance', 'USD 100', 8400, '15–30 Days', 'MFA Afghanistan', 'https://mfa.gov.af', 'DIRECT'],
  ['BRN', 'BN', '096', 'Brunei', 'Asia', 4.54, 114.73, 'embassy', '14–30 Days', 'BND 20', 1300, '5–7 Business Days', 'Brunei Immigration', 'https://www.immigration.gov.bn', 'DIRECT', true],
  ['TLS', 'TL', '626', 'Timor-Leste', 'Asia', -8.87, 125.73, 'voa', '30 Days', 'USD 30', 2550, 'On Arrival', 'Immigration Service Timor-Leste', 'https://www.migracao.gov.tl', 'DIRECT'],
  ['TWN', 'TW', '158', 'Taiwan', 'Asia', 23.70, 120.96, 'embassy', '14–30 Days (TAC w/ US/UK)', 'USD 50', 4200, '5–7 Business Days', 'Bureau of Consular Affairs TW', 'https://www.boca.gov.tw', 'DIRECT'],
  ['ARM', 'AM', '051', 'Armenia', 'Asia', 40.07, 45.04, 'evisa', '21–120 Days', 'USD 8–38', 700, '3 Business Days', 'Armenia e-Visa Portal', 'https://evisa.mfa.am', 'EVISA'],
  ['AZE', 'AZ', '031', 'Azerbaijan', 'Asia', 40.14, 47.58, 'evisa', '30 Days', 'USD 26', 2200, '3 Business Days', 'ASAN Visa Azerbaijan', 'https://evisa.gov.az', 'EVISA'],
  ['GEO', 'GE', '268', 'Georgia', 'Asia', 42.32, 43.36, 'evisa', '30 Days', 'USD 20', 1750, '5 Business Days', 'Georgia e-Visa Portal', 'https://www.evisa.gov.ge', 'EVISA'],
  ['PRK', 'KP', '408', 'North Korea', 'Asia', 40.34, 127.51, 'embassy', 'Guided Tour Only', 'EUR 50', 4600, '15–30 Days', 'DPRK Embassy New Delhi', 'https://www.mea.gov.in', 'DIRECT'],

  // ================= MIDDLE EAST =================
  ['ARE', 'AE', '784', 'United Arab Emirates', 'Middle East', 23.42, 53.85, 'evisa', '30–60 Days (VOA w/ US/UK/EU)', 'AED 350–450', 8500, '2–4 Business Days', 'ICP UAE Smart Services', 'https://icp.gov.ae', 'EVISA'],
  ['SAU', 'SA', '682', 'Saudi Arabia', 'Middle East', 23.89, 45.08, 'embassy', '90 Days (eVisa w/ US/UK/Schengen)', 'SAR 400+', 9200, '3–7 Business Days', 'KSA Visa Platform', 'https://ksavisa.sa', 'VFS'],
  ['QAT', 'QA', '634', 'Qatar', 'Middle East', 25.35, 51.18, 'voa', '30 Days (Hotel via Discover Qatar)', 'Free', 0, 'On Arrival', 'Hayya Qatar Portal', 'https://hayya.qa', 'DIRECT', true],
  ['OMN', 'OM', '512', 'Oman', 'Middle East', 21.47, 55.98, 'evisa', '10–30 Days', 'OMR 5–20', 4400, '1–3 Business Days', 'Royal Oman Police eVisa', 'https://evisa.rop.gov.om', 'EVISA'],
  ['BHR', 'BH', '048', 'Bahrain', 'Middle East', 26.07, 50.56, 'evisa', '14–30 Days', 'BHD 9–29', 2200, '3–5 Business Days', 'Bahrain eVisa Portal', 'https://www.evisa.gov.bh', 'EVISA', true],
  ['KWT', 'KW', '414', 'Kuwait', 'Middle East', 29.31, 47.48, 'embassy', '30 Days (eVisa for GCC residents)', 'KWD 3', 1200, '5–10 Business Days', 'Kuwait Ministry of Interior', 'https://evisa.moi.gov.kw', 'VFS', true],
  ['JOR', 'JO', '400', 'Jordan', 'Middle East', 30.59, 36.24, 'voa', '30 Days (Free w/ Jordan Pass)', 'JOD 40', 4800, 'On Arrival', 'Jordan Ministry of Interior', 'https://eservices.moi.gov.jo', 'DIRECT'],
  ['IRN', 'IR', '364', 'Iran', 'Middle East', 32.43, 53.69, 'visa-free', '15 Days (Air Entry)', 'Free', 0, 'Instant', 'Iran e-Visa MFA', 'https://evisa.mfa.ir', 'DIRECT'],
  ['ISR', 'IL', '376', 'Israel', 'Middle East', 31.05, 34.85, 'evisa', '90 Days', 'ILS 100', 2300, '5–10 Business Days', 'Israel Population & Immigration', 'https://israel-entry.piba.gov.il', 'VFS'],
  ['TUR', 'TR', '792', 'Turkey', 'Middle East', 38.96, 35.24, 'embassy', '30 Days (eVisa w/ US/UK/Schengen)', 'USD 43–60 + VFS', 5500, '5–10 Business Days', 'Republic of Türkiye e-Visa', 'https://www.evisa.gov.tr', 'VFS'],
  ['IRQ', 'IQ', '368', 'Iraq', 'Middle East', 33.22, 43.68, 'evisa', '30 Days', 'USD 77', 6500, '5–10 Days', 'Iraq e-Visa Portal', 'https://evisa.iq', 'EVISA'],
  ['LBN', 'LB', '422', 'Lebanon', 'Middle East', 33.85, 35.86, 'embassy', '30 Days', 'USD 50', 4200, '7–14 Days', 'General Security Lebanon', 'https://www.general-security.gov.lb', 'DIRECT'],
  ['SYR', 'SY', '760', 'Syria', 'Middle East', 34.80, 39.00, 'evisa', '15–30 Days', 'USD 75', 6300, '7–14 Days', 'Syria e-Visa', 'https://evisa.sy', 'EVISA'],
  ['YEM', 'YE', '887', 'Yemen', 'Middle East', 15.55, 48.52, 'embassy', 'Special Approval', 'USD 60', 5100, '15–30 Days', 'Embassy of Yemen', 'https://www.mofa-ye.org', 'DIRECT'],
  ['CYP', 'CY', '196', 'Cyprus', 'Middle East', 35.13, 33.43, 'embassy', '90 Days (Valid Schengen accepted)', 'EUR 90', 8300, '7–15 Business Days', 'Cyprus Ministry of Foreign Affairs', 'https://mfa.gov.cy', 'VFS'],
  ['PSE', 'PS', '275', 'Palestine', 'Middle East', 31.95, 35.23, 'embassy', 'Via Israel Entry Permit', 'Varies', 2500, '10–15 Days', 'COGAT / Entry Portal', 'https://israel-entry.piba.gov.il', 'DIRECT'],

  // ================= EUROPE =================
  ['GBR', 'GB', '826', 'United Kingdom', 'Europe', 55.38, -3.44, 'embassy', '6 Months (Standard Visitor)', 'GBP 115', 12500, '15 Business Days', 'GOV.UK Visas & Immigration', 'https://www.gov.uk/browse/visas-immigration', 'VFS'],
  ['DEU', 'DE', '276', 'Germany', 'Europe', 51.17, 10.45, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Make it in Germany / Auswärtiges Amt', 'https://www.make-it-in-germany.com', 'VFS'],
  ['FRA', 'FR', '250', 'France', 'Europe', 46.23, 2.21, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '10–15 Calendar Days', 'France-Visas Official Portal', 'https://france-visas.gouv.fr', 'VFS'],
  ['IRL', 'IE', '372', 'Ireland', 'Europe', 53.14, -7.69, 'embassy', '90 Days (BIVS w/ UK)', 'EUR 60', 5600, '4–8 Weeks', 'Irish Immigration Service', 'https://www.irishimmigration.ie', 'VFS'],
  ['NLD', 'NL', '528', 'Netherlands', 'Europe', 52.13, 5.29, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'IND Netherlands Immigration', 'https://ind.nl/en', 'VFS'],
  ['ITA', 'IT', '380', 'Italy', 'Europe', 41.87, 12.57, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Il Visto per l’Italia', 'https://vistoperitalia.esteri.it', 'VFS'],
  ['ESP', 'ES', '724', 'Spain', 'Europe', 40.46, -3.75, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Spain Ministry of Foreign Affairs', 'https://www.exteriores.gob.es', 'BLS'],
  ['SWE', 'SE', '752', 'Sweden', 'Europe', 60.13, 18.64, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Swedish Migration Agency', 'https://www.migrationsverket.se', 'VFS'],
  ['CHE', 'CH', '756', 'Switzerland', 'Europe', 46.82, 8.23, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '10–15 Calendar Days', 'SEM Switzerland', 'https://www.sem.admin.ch', 'VFS'],
  ['POL', 'PL', '616', 'Poland', 'Europe', 51.92, 19.15, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Poland MFA Visa Portal', 'https://www.gov.pl/web/diplomacy/visas', 'VFS'],
  ['RUS', 'RU', '643', 'Russia', 'Europe', 61.52, 105.32, 'evisa', '16 Days (Unified eVisa)', 'USD 52', 4400, '4 Calendar Days', 'Russia Unified e-Visa MFA', 'https://electronic-visa.kdmid.ru', 'EVISA'],
  ['AUT', 'AT', '040', 'Austria', 'Europe', 47.52, 14.55, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Austria Migration Portal', 'https://www.migration.gv.at', 'VFS'],
  ['BEL', 'BE', '056', 'Belgium', 'Europe', 50.50, 4.47, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Belgium Immigration Office', 'https://dofi.ibz.be', 'VFS'],
  ['PRT', 'PT', '620', 'Portugal', 'Europe', 39.40, -8.22, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Portugal E-Visa Portal', 'https://pedidodevistos.mne.gov.pt', 'VFS'],
  ['GRC', 'GR', '300', 'Greece', 'Europe', 39.07, 21.82, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Greece MFA Visas', 'https://www.mfa.gr/en/visas', 'VFS'],
  ['DNK', 'DK', '208', 'Denmark', 'Europe', 56.26, 9.50, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'New to Denmark (SIRI)', 'https://www.nyidanmark.dk', 'VFS'],
  ['NOR', 'NO', '578', 'Norway', 'Europe', 60.47, 8.47, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'UDI Norway Immigration', 'https://www.udi.no/en', 'VFS'],
  ['FIN', 'FI', '246', 'Finland', 'Europe', 61.92, 25.75, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Enter Finland (Migri)', 'https://enterfinland.fi', 'VFS'],
  ['ISL', 'IS', '352', 'Iceland', 'Europe', 64.96, -19.02, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Directorate of Immigration IS', 'https://island.is/en', 'VFS'],
  ['CZE', 'CZ', '203', 'Czechia', 'Europe', 49.82, 15.47, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Czech MFA Visas', 'https://mzv.gov.cz', 'VFS'],
  ['HUN', 'HU', '348', 'Hungary', 'Europe', 47.16, 19.50, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Hungary Consular Services', 'https://konzinfo.mfa.gov.hu', 'VFS'],
  ['ROU', 'RO', '642', 'Romania', 'Europe', 45.94, 24.97, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Romania eVisa MFA', 'https://evisa.mae.ro', 'VFS'],
  ['BGR', 'BG', '100', 'Bulgaria', 'Europe', 42.73, 25.49, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Bulgaria MFA', 'https://www.mfa.bg', 'VFS'],
  ['HRV', 'HR', '191', 'Croatia', 'Europe', 45.10, 15.20, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Croatia MVEP Visa', 'https://crovisa.mvep.hr', 'VFS'],
  ['SVK', 'SK', '703', 'Slovakia', 'Europe', 48.67, 19.70, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Slovakia MFA', 'https://www.mzv.sk', 'VFS'],
  ['SVN', 'SI', '705', 'Slovenia', 'Europe', 46.15, 14.99, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Slovenia GOV.SI Visas', 'https://www.gov.si/en', 'VFS'],
  ['EST', 'EE', '233', 'Estonia', 'Europe', 58.60, 25.01, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Estonia MFA Visas', 'https://vm.ee/en', 'VFS'],
  ['LVA', 'LV', '428', 'Latvia', 'Europe', 56.88, 24.60, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Latvia OCMA', 'https://www.pmlp.gov.lv', 'VFS'],
  ['LTU', 'LT', '440', 'Lithuania', 'Europe', 55.17, 23.88, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'MIGRIS Lithuania', 'https://www.migracija.lt', 'VFS'],
  ['LUX', 'LU', '442', 'Luxembourg', 'Europe', 49.82, 6.13, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Guichet.lu Immigration', 'https://guichet.public.lu', 'VFS', true],
  ['MLT', 'MT', '470', 'Malta', 'Europe', 35.94, 14.38, 'embassy', '90 Days (Schengen)', 'EUR 90', 8300, '15 Calendar Days', 'Identità Malta', 'https://identita.gov.mt', 'VFS', true],
  ['SRB', 'RS', '688', 'Serbia', 'Europe', 44.02, 21.01, 'embassy', '30 Days (Free w/ US/UK/Schengen)', 'EUR 90', 8300, '10–15 Days', 'Welcome to Serbia eVisa', 'https://welcometoserbia.gov.rs', 'VFS'],
  ['ALB', 'AL', '008', 'Albania', 'Europe', 41.15, 20.17, 'evisa', '90 Days (Free w/ US/UK/Schengen)', 'EUR 60', 5500, '7–15 Days', 'Albania Official e-Visa', 'https://e-visa.al', 'EVISA'],
  ['BIH', 'BA', '070', 'Bosnia and Herzegovina', 'Europe', 43.92, 17.68, 'embassy', '30 Days (Free w/ Schengen)', 'EUR 64', 5900, '10–15 Days', 'BiH Ministry of Foreign Affairs', 'https://www.mvp.gov.ba', 'DIRECT'],
  ['MNE', 'ME', '499', 'Montenegro', 'Europe', 42.71, 19.37, 'embassy', '30 Days (Free w/ US/UK/Schengen)', 'EUR 35', 3200, '10–15 Days', 'Montenegro MFA', 'https://www.gov.me/en/mvp', 'DIRECT'],
  ['MKD', 'MK', '807', 'North Macedonia', 'Europe', 41.61, 21.75, 'embassy', '15–90 Days (Free w/ Schengen)', 'EUR 60', 5500, '10–15 Days', 'North Macedonia MFA', 'https://www.mfa.gov.mk', 'DIRECT'],
  ['MDA', 'MD', '498', 'Moldova', 'Europe', 47.41, 28.37, 'evisa', '90 Days', 'EUR 40', 3700, '5–10 Business Days', 'Moldova eVisa Portal', 'https://evisa.gov.md', 'EVISA'],
  ['UKR', 'UA', '804', 'Ukraine', 'Europe', 48.38, 31.17, 'evisa', '30 Days', 'USD 20–30', 2500, '3–9 Business Days', 'Ukraine MFA e-Visa', 'https://evisa.mfa.gov.ua', 'EVISA'],
  ['BLR', 'BY', '112', 'Belarus', 'Europe', 53.71, 27.95, 'embassy', '30 Days', 'EUR 60', 5500, '5–10 Business Days', 'Belarus MFA', 'https://mfa.gov.by', 'DIRECT'],
  ['AND', 'AD', '020', 'Andorra', 'Europe', 42.55, 1.60, 'embassy', 'Requires Multi-Entry Schengen', 'Free (via Schengen)', 8300, 'Via Spain/France', 'Andorra Tourism & Entry', 'https://www.exteriors.ad', 'DIRECT', true],
  ['MCO', 'MC', '492', 'Monaco', 'Europe', 43.75, 7.41, 'embassy', 'Requires Schengen Visa', 'EUR 90 (via France)', 8300, '10–15 Days', 'France-Visas for Monaco', 'https://france-visas.gouv.fr', 'VFS', true],
  ['LIE', 'LI', '438', 'Liechtenstein', 'Europe', 47.17, 9.56, 'embassy', 'Requires Schengen Visa', 'EUR 90 (via Swiss)', 8300, '10–15 Days', 'SEM Switzerland / Liechtenstein', 'https://www.sem.admin.ch', 'VFS', true],
  ['SMR', 'SM', '674', 'San Marino', 'Europe', 43.94, 12.46, 'embassy', 'Requires Schengen Visa', 'EUR 90 (via Italy)', 8300, '10–15 Days', 'San Marino Foreign Affairs', 'https://www.esteri.sm', 'VFS', true],
  ['VAT', 'VA', '336', 'Vatican City', 'Europe', 41.90, 12.45, 'embassy', 'Requires Schengen Visa', 'EUR 90 (via Italy)', 8300, '10–15 Days', 'Vatican State Entry', 'https://www.vaticanstate.va', 'VFS', true],
  ['XKX', 'XK', '383', 'Kosovo', 'Europe', 42.60, 20.90, 'embassy', '15 Days (Free w/ Multi Schengen)', 'EUR 40', 3700, '10–15 Days', 'Kosovo MFA', 'https://mfa-ks.net', 'DIRECT'],

  // ================= NORTH AMERICA =================
  ['USA', 'US', '840', 'United States', 'North America', 37.09, -95.71, 'embassy', 'Up to 6 Months (B1/B2 10-Yr)', 'USD 185', 15600, '2–12 Months (Appt Wait)', 'US Travel Docs / Dept. of State', 'https://travel.state.gov', 'DIRECT'],
  ['CAN', 'CA', '124', 'Canada', 'North America', 56.13, -106.35, 'embassy', 'Up to 6 Months (TRV)', 'CAD 185 (incl. Bio)', 11500, '3–8 Weeks', 'IRCC Canada Official Portal', 'https://www.canada.ca/en/immigration-refugees-citizenship.html', 'VFS'],
  ['MEX', 'MX', '484', 'Mexico', 'North America', 23.63, -102.55, 'embassy', '180 Days (Free w/ US/UK/CA/Schengen)', 'USD 53', 4500, '10–15 Days', 'Embassy of Mexico in India', 'https://embamex.sre.gob.mx/india', 'DIRECT'],
  ['CRI', 'CR', '188', 'Costa Rica', 'North America', 9.75, -83.75, 'embassy', '30 Days (Free w/ US/CA)', 'USD 32', 2700, '10–15 Days', 'Costa Rica Migration', 'https://www.migracion.go.cr', 'DIRECT'],
  ['PAN', 'PA', '591', 'Panama', 'North America', 8.54, -80.78, 'embassy', '30 Days (Free w/ US/UK/CA/EU)', 'USD 50', 4200, '10–15 Days', 'Migración Panamá', 'https://www.migracion.gob.pa', 'DIRECT'],
  ['GTM', 'GT', '320', 'Guatemala', 'North America', 15.78, -90.23, 'embassy', '90 Days (Free w/ US/CA/Schengen)', 'USD 50', 4200, '10–15 Days', 'Instituto Guatemalteco de Migración', 'https://igm.gob.gt', 'DIRECT'],
  ['BLZ', 'BZ', '084', 'Belize', 'North America', 17.19, -88.50, 'embassy', '30 Days (Free w/ US/Schengen)', 'USD 100', 8400, '10–15 Days', 'Belize Immigration', 'https://immigration.gov.bz', 'DIRECT'],
  ['HND', 'HN', '340', 'Honduras', 'North America', 15.20, -86.24, 'embassy', '30 Days (Free w/ US/CA/Schengen)', 'USD 30', 2550, '10–15 Days', 'INM Honduras', 'https://inm.gob.hn', 'DIRECT'],
  ['SLV', 'SV', '222', 'El Salvador', 'North America', 13.79, -88.90, 'visa-free', '90 Days (Tourist Card USD 12)', 'USD 12', 1000, 'Instant', 'El Salvador Migración', 'https://www.migracion.gob.sv', 'DIRECT'],
  ['NIC', 'NI', '558', 'Nicaragua', 'North America', 12.87, -85.21, 'embassy', '30 Days (Free w/ US/CA/Schengen)', 'USD 50', 4200, '10–15 Days', 'Nicaragua Interior Ministry', 'https://www.migob.gob.ni', 'DIRECT'],

  // ================= CARIBBEAN =================
  ['BRB', 'BB', '052', 'Barbados', 'Caribbean', 13.19, -59.54, 'visa-free', '90 Days', 'Free', 0, 'Instant', 'Barbados Immigration', 'https://immigration.gov.bb', 'DIRECT', true],
  ['DMA', 'DM', '212', 'Dominica', 'Caribbean', 15.41, -61.37, 'visa-free', '180 Days', 'Free', 0, 'Instant', 'Government of Dominica', 'https://dominica.gov.dm', 'DIRECT', true],
  ['GRD', 'GD', '308', 'Grenada', 'Caribbean', 12.12, -61.68, 'visa-free', '90 Days', 'Free', 0, 'Instant', 'Grenada Immigration', 'https://www.gov.gd', 'DIRECT', true],
  ['HTI', 'HT', '332', 'Haiti', 'Caribbean', 18.97, -72.29, 'visa-free', '90 Days', 'USD 10 Tourist Fee', 850, 'Instant', 'Haiti MFA', 'https://www.mae.gouv.ht', 'DIRECT'],
  ['JAM', 'JM', '388', 'Jamaica', 'Caribbean', 18.11, -77.30, 'visa-free', '30 Days', 'Free', 0, 'Instant', 'PICA Jamaica', 'https://www.pica.gov.jm', 'DIRECT'],
  ['KNA', 'KN', '659', 'Saint Kitts and Nevis', 'Caribbean', 17.36, -62.78, 'visa-free', '90 Days', 'Free', 0, 'Instant', 'St. Kitts Immigration', 'https://www.gov.kn', 'DIRECT', true],
  ['LCA', 'LC', '662', 'Saint Lucia', 'Caribbean', 13.91, -60.98, 'voa', '42 Days', 'USD 50', 4200, 'On Arrival', 'Saint Lucia Immigration', 'https://www.govt.lc', 'DIRECT', true],
  ['VCT', 'VC', '670', 'Saint Vincent and the Grenadines', 'Caribbean', 12.98, -61.29, 'visa-free', '90 Days', 'Free', 0, 'Instant', 'SVG Immigration', 'https://www.gov.vc', 'DIRECT', true],
  ['TTO', 'TT', '780', 'Trinidad and Tobago', 'Caribbean', 10.69, -61.22, 'visa-free', '90 Days', 'Free', 0, 'Instant', 'T&T Immigration Division', 'https://nationalsecurity.gov.tt', 'DIRECT', true],
  ['ATG', 'AG', '028', 'Antigua and Barbuda', 'Caribbean', 17.06, -61.80, 'evisa', '30 Days', 'USD 100', 8400, '3–5 Business Days', 'Antigua e-Visa Portal', 'https://evisa.immigration.gov.ag', 'EVISA', true],
  ['BHS', 'BS', '044', 'Bahamas', 'Caribbean', 25.03, -77.40, 'evisa', '90 Days (Free w/ US/UK/CA)', 'USD 100', 8400, '5–7 Business Days', 'Bahamas eVisa', 'https://mofa.gov.bs', 'EVISA'],
  ['CUB', 'CU', '192', 'Cuba', 'Caribbean', 21.52, -77.78, 'evisa', '90 Days', 'USD 50', 4200, '3–5 Business Days', 'Cuba eVisa Portal', 'https://evisacuba.cu', 'EVISA'],
  ['DOM', 'DO', '214', 'Dominican Republic', 'Caribbean', 18.74, -70.16, 'embassy', '30 Days (Free w/ US/UK/CA/Schengen)', 'USD 90', 7600, '7–14 Days', 'Dominican Republic E-Ticket', 'https://eticket.migracion.gob.do', 'DIRECT'],

  // ================= SOUTH AMERICA =================
  ['BRA', 'BR', '076', 'Brazil', 'South America', -14.24, -51.93, 'embassy', '90 Days', 'USD 80', 6700, '10–15 Business Days', 'Brazil Consular Portal', 'https://www.gov.br/mre', 'VFS'],
  ['ARG', 'AR', '032', 'Argentina', 'South America', -38.42, -63.62, 'embassy', '90 Days (AVE eVisa w/ US/Schengen)', 'USD 150 (or AVE $50)', 4200, '10–15 Business Days', 'Migraciones Argentina (AVE)', 'https://www.argentina.gob.ar/interior/migraciones', 'DIRECT'],
  ['CHL', 'CL', '152', 'Chile', 'South America', -35.68, -71.54, 'embassy', '90 Days (Free w/ US Visa)', 'USD 90', 7600, '15–20 Business Days', 'Chile Consular Services', 'https://tramites.minrel.gov.cl', 'DIRECT'],
  ['COL', 'CO', '170', 'Colombia', 'South America', 4.57, -74.30, 'evisa', '90 Days (Free w/ US/Schengen)', 'USD 54', 4550, '5–10 Business Days', 'Cancillería Colombia', 'https://www.cancilleria.gov.co', 'EVISA'],
  ['PER', 'PE', '604', 'Peru', 'South America', -9.19, -75.02, 'embassy', '180 Days (Free w/ US/UK/CA/AU/Schengen)', 'USD 30', 2550, '7–10 Business Days', 'Embassy of Peru in India', 'https://www.gob.pe/rree', 'DIRECT'],
  ['BOL', 'BO', '068', 'Bolivia', 'South America', -16.29, -63.59, 'voa', '30 Days', 'USD 30', 2550, 'On Arrival / Embassy', 'Bolivia Migración', 'https://www.migracion.gob.bo', 'DIRECT'],
  ['ECU', 'EC', '218', 'Ecuador', 'South America', -1.83, -78.18, 'evisa', '90 Days', 'USD 50', 4200, '5–10 Business Days', 'Ecuador e-Visa', 'https://serviciosdigitales.cancilleria.gob.ec', 'EVISA'],
  ['GUY', 'GY', '328', 'Guyana', 'South America', 4.86, -58.93, 'embassy', '30 Days (VOA w/ Sponsor Letter)', 'USD 25', 2100, '7–14 Days', 'Guyana Ministry of Home Affairs', 'https://moha.gov.gy', 'DIRECT'],
  ['SUR', 'SR', '740', 'Suriname', 'South America', 3.92, -56.03, 'evisa', '90 Days (Entry Fee)', 'USD 50', 4200, '1–3 Business Days', 'Suriname E-Visa (VFS)', 'https://suriname.vfsevisa.com', 'VFS'],
  ['PRY', 'PY', '600', 'Paraguay', 'South America', -23.44, -58.44, 'embassy', '90 Days', 'USD 65', 5500, '10–15 Days', 'Paraguay MRE', 'https://www.mre.gov.py', 'DIRECT'],
  ['URY', 'UY', '858', 'Uruguay', 'South America', -32.52, -55.77, 'embassy', '90 Days', 'USD 42', 3550, '10–15 Days', 'Uruguay Foreign Affairs', 'https://www.gub.uy', 'DIRECT'],
  ['VEN', 'VE', '862', 'Venezuela', 'South America', 6.42, -66.59, 'embassy', '90 Days', 'USD 50', 4200, '10–20 Days', 'Venezuela Embassy New Delhi', 'https://mppre.gob.ve', 'DIRECT'],

  // ================= OCEANIA =================
  ['AUS', 'AU', '036', 'Australia', 'Oceania', -25.27, 133.78, 'evisa', '3–12 Months (Subclass 600)', 'AUD 195', 10800, '15–25 Days', 'ImmiAccount Australia', 'https://immi.homeaffairs.gov.au', 'VFS'],
  ['NZL', 'NZ', '554', 'New Zealand', 'Oceania', -40.90, 174.89, 'evisa', 'Up to 9 Months (Visitor)', 'NZD 341', 17200, '3–5 Weeks', 'Immigration New Zealand', 'https://www.immigration.govt.nz', 'VFS'],
  ['FJI', 'FJ', '242', 'Fiji', 'Oceania', -17.71, 178.07, 'visa-free', '120 Days', 'Free', 0, 'Instant', 'Fiji Immigration Dept.', 'https://www.immigration.gov.fj', 'DIRECT'],
  ['WSM', 'WS', '882', 'Samoa', 'Oceania', -13.76, -172.10, 'voa', '60 Days (Entry Permit)', 'Free', 0, 'On Arrival', 'Samoa Immigration', 'https://www.samoaimmigration.gov.ws', 'DIRECT', true],
  ['VUT', 'VU', '548', 'Vanuatu', 'Oceania', -15.38, 166.96, 'visa-free', '30 Days', 'Free', 0, 'Instant', 'Vanuatu Immigration', 'https://immigration.gov.vu', 'DIRECT'],
  ['FSM', 'FM', '583', 'Micronesia', 'Oceania', 7.43, 150.55, 'visa-free', '30 Days', 'Free', 0, 'Instant', 'FSM Immigration', 'https://gov.fm', 'DIRECT', true],
  ['KIR', 'KI', '296', 'Kiribati', 'Oceania', 1.87, -157.36, 'visa-free', '90 Days', 'Free', 0, 'Instant', 'Kiribati MFA', 'https://www.mfa.gov.ki', 'DIRECT', true],
  ['PLW', 'PW', '585', 'Palau', 'Oceania', 7.51, 134.58, 'voa', '30 Days', 'Free', 0, 'On Arrival', 'Palau Immigration', 'https://www.palaugov.pw', 'DIRECT', true],
  ['MHL', 'MH', '584', 'Marshall Islands', 'Oceania', 7.13, 171.18, 'voa', '90 Days', 'USD 100', 8400, 'On Arrival', 'RMI Immigration', 'https://rmigov.mh', 'DIRECT', true],
  ['TUV', 'TV', '798', 'Tuvalu', 'Oceania', -7.11, 177.65, 'voa', '30 Days', 'Free', 0, 'On Arrival', 'Tuvalu Immigration', 'https://www.gov.tv', 'DIRECT', true],
  ['PNG', 'PG', '598', 'Papua New Guinea', 'Oceania', -6.31, 143.96, 'evisa', '60 Days', 'USD 50', 4200, '3–5 Business Days', 'PNG ICA eVisa', 'https://evisa.ica.gov.pg', 'EVISA'],
  ['SLB', 'SB', '090', 'Solomon Islands', 'Oceania', -9.65, 160.16, 'embassy', '30 Days', 'SBD 500', 5000, '7–14 Days', 'Solomon Islands Immigration', 'https://www.commerce.gov.sb', 'DIRECT'],
  ['TON', 'TO', '776', 'Tonga', 'Oceania', -21.18, -175.20, 'embassy', '31 Days', 'TOP 69', 2500, '7–14 Days', 'Tonga Immigration', 'https://www.mic.gov.to', 'DIRECT', true],
  ['NRU', 'NR', '520', 'Nauru', 'Oceania', -0.52, 166.93, 'embassy', '30 Days', 'AUD 50', 2800, '7–14 Days', 'Nauru Immigration', 'https://www.nauru.gov.nr', 'DIRECT', true],

  // ================= AFRICA =================
  ['MUS', 'MU', '480', 'Mauritius', 'Africa', -20.35, 57.55, 'visa-free', '60 Days', 'Free', 0, 'Instant', 'Mauritius Passport & Immigration', 'https://passport.govmu.org', 'DIRECT', true],
  ['SYC', 'SC', '690', 'Seychelles', 'Africa', -4.68, 55.49, 'visa-free', '90 Days (Travel Auth req.)', 'EUR 10 (TA)', 950, '1 Day (TA)', 'Seychelles Electronic Border', 'https://seychelles.govtas.com', 'EVISA', true],
  ['KEN', 'KE', '404', 'Kenya', 'Africa', -0.02, 37.91, 'evisa', '90 Days (eTA)', 'USD 34', 2900, '2–3 Business Days', 'Kenya eTA Official Portal', 'https://www.etakenya.go.ke', 'EVISA'],
  ['TZA', 'TZ', '834', 'Tanzania', 'Africa', -6.37, 34.89, 'voa', '90 Days (eVisa/VOA)', 'USD 50', 4200, '3–10 Days', 'Tanzania Immigration eVisa', 'https://visa.immigration.go.tz', 'EVISA'],
  ['RWA', 'RW', '646', 'Rwanda', 'Africa', -1.94, 29.87, 'visa-free', '30 Days', 'Free', 0, 'Instant', 'Irembo Rwanda Immigration', 'https://www.migration.gov.rw', 'DIRECT'],
  ['AGO', 'AO', '024', 'Angola', 'Africa', -11.20, 17.87, 'visa-free', '30 Days', 'Free', 0, 'Instant', 'SME Angola', 'https://www.smevisa.gov.ao', 'DIRECT'],
  ['ETH', 'ET', '231', 'Ethiopia', 'Africa', 9.15, 40.49, 'evisa', '30–90 Days', 'USD 62', 5200, '1–3 Business Days', 'Ethiopia Official e-Visa', 'https://www.evisa.gov.et', 'EVISA'],
  ['MDG', 'MG', '450', 'Madagascar', 'Africa', -18.77, 46.87, 'voa', '30–60 Days', 'EUR 35', 3250, 'On Arrival / eVisa', 'Madagascar eVisa', 'https://www.evisamada-mg.com', 'EVISA'],
  ['ZWE', 'ZW', '716', 'Zimbabwe', 'Africa', -19.02, 29.15, 'voa', '30 Days', 'USD 30', 2550, 'On Arrival / eVisa', 'Zimbabwe eVisa', 'https://www.evisa.gov.zw', 'EVISA'],
  ['ZMB', 'ZM', '894', 'Zambia', 'Africa', -13.13, 27.85, 'evisa', '90 Days', 'USD 25', 2100, '3–5 Business Days', 'Zambia e-Services', 'https://eservices.zambiaimmigration.gov.zm', 'EVISA'],
  ['UGA', 'UG', '800', 'Uganda', 'Africa', 1.37, 32.29, 'evisa', '90 Days', 'USD 50', 4200, '2–4 Business Days', 'Uganda Immigration eVisa', 'https://visas.immigration.go.ug', 'EVISA'],
  ['ZAF', 'ZA', '710', 'South Africa', 'Africa', -30.56, 22.94, 'evisa', '90 Days', '₹2,040 + VFS', 4200, '7–15 Business Days', 'South Africa Home Affairs eVisa', 'https://ehome.dha.gov.za/epermit', 'VFS'],
  ['EGY', 'EG', '818', 'Egypt', 'Africa', 26.82, 30.80, 'embassy', '30 Days (VOA w/ US/UK/Schengen)', 'USD 25', 2100, '5–10 Business Days', 'Egypt Visa Portal', 'https://visa2egypt.gov.eg', 'VFS'],
  ['MAR', 'MA', '504', 'Morocco', 'Africa', 31.79, -7.09, 'embassy', '30 Days (eVisa w/ US/UK/Schengen)', 'MAD 770', 6500, '3–10 Business Days', 'Acces Maroc eVisa', 'https://www.acces-maroc.ma', 'VFS'],
  ['TUN', 'TN', '788', 'Tunisia', 'Africa', 33.89, 9.54, 'visa-free', '90 Days (Organized Tour)', 'Free', 0, 'Instant / 7 Days', 'Tunisia MFA', 'https://www.diplomatie.gov.tn', 'DIRECT'],
  ['SEN', 'SN', '686', 'Senegal', 'Africa', 14.50, -14.45, 'visa-free', '90 Days', 'Free', 0, 'Instant', 'Senegal Interior Ministry', 'https://www.sec.gouv.sn', 'DIRECT'],
  ['CPV', 'CV', '132', 'Cape Verde', 'Africa', 16.54, -23.04, 'voa', '30 Days (EASE Pre-reg)', 'EUR 31', 2900, 'On Arrival', 'Cape Verde EASE', 'https://www.ease.gov.cv', 'DIRECT', true],
  ['COM', 'KM', '174', 'Comoros', 'Africa', -11.65, 43.33, 'voa', '45 Days', 'EUR 30', 2800, 'On Arrival', 'Comoros Immigration', 'https://www.gouvernement.km', 'DIRECT', true],
  ['DJI', 'DJ', '262', 'Djibouti', 'Africa', 11.83, 42.59, 'evisa', '31 Days', 'USD 23', 1950, '2–3 Days', 'Djibouti eVisa', 'https://www.evisa.gouv.dj', 'EVISA'],
  ['BDI', 'BI', '108', 'Burundi', 'Africa', -3.37, 29.92, 'voa', '30 Days', 'USD 90', 7600, 'On Arrival', 'Burundi Migration', 'https://migration.gov.bi', 'DIRECT'],
  ['GNB', 'GW', '624', 'Guinea-Bissau', 'Africa', 11.80, -15.18, 'voa', '90 Days', 'EUR 85', 7900, 'On Arrival', 'Guinea-Bissau Immigration', 'https://www.gov.gw', 'DIRECT'],
  ['MOZ', 'MZ', '508', 'Mozambique', 'Africa', -18.67, 35.53, 'evisa', '30 Days', 'USD 50', 4200, '3–5 Days', 'Mozambique eVisa', 'https://evisa.gov.mz', 'EVISA'],
  ['MRT', 'MR', '478', 'Mauritania', 'Africa', 21.01, -10.94, 'evisa', '30 Days', 'EUR 55', 5100, '2–4 Days', 'Mauritania eVisa', 'https://anrpts.gov.mr', 'EVISA'],
  ['SLE', 'SL', '694', 'Sierra Leone', 'Africa', 8.46, -11.78, 'voa', '30 Days', 'USD 80', 6700, 'On Arrival / eVisa', 'Sierra Leone eVisa', 'https://evisa.sl', 'EVISA'],
  ['SOM', 'SO', '706', 'Somalia', 'Africa', 5.15, 46.20, 'voa', '30 Days', 'USD 60', 5100, 'On Arrival', 'Somalia Immigration', 'https://immigration.gov.so', 'DIRECT'],
  ['BEN', 'BJ', '204', 'Benin', 'Africa', 9.31, 2.32, 'evisa', '30 Days', 'EUR 50', 4600, '1–3 Days', 'Benin e-Visa', 'https://evisa.bj', 'EVISA'],
  ['BWA', 'BW', '072', 'Botswana', 'Africa', -22.33, 24.68, 'evisa', '30–90 Days', 'BWP 300', 1900, '5–10 Business Days', 'Botswana e-Visa', 'https://evisa.gov.bw', 'EVISA'],
  ['BFA', 'BF', '854', 'Burkina Faso', 'Africa', 12.24, -1.56, 'evisa', '30 Days', 'USD 94', 7900, '3–5 Days', 'Burkina Faso eVisa', 'https://www.visaburkina.bf', 'EVISA'],
  ['CMR', 'CM', '120', 'Cameroon', 'Africa', 7.37, 12.35, 'evisa', '30 Days', 'EUR 150', 13800, '3–5 Days', 'Cameroon eVisa', 'https://www.evisacam.cm', 'EVISA'],
  ['CIV', 'CI', '384', 'Côte d’Ivoire', 'Africa', 7.54, -5.55, 'evisa', '90 Days', 'EUR 73', 6750, '2–4 Days', 'SNEDAI Côte d’Ivoire', 'https://snedai.com/e-visa', 'EVISA'],
  ['COD', 'CD', '180', 'DR Congo', 'Africa', -4.04, 21.76, 'evisa', '7–30 Days', 'USD 90', 7600, '3–7 Days', 'DR Congo eVisa', 'https://evisa.gouv.cd', 'EVISA'],
  ['GNQ', 'GQ', '226', 'Equatorial Guinea', 'Africa', 1.65, 10.27, 'evisa', '30 Days', 'USD 75', 6300, '3–5 Days', 'Equatorial Guinea eVisa', 'https://equatorialguinea-evisa.com', 'EVISA'],
  ['GAB', 'GA', '266', 'Gabon', 'Africa', -0.80, 11.61, 'evisa', '30 Days', 'EUR 70', 6500, '3 Business Days', 'Gabon DGDI eVisa', 'https://evisa.dgdi.ga', 'EVISA'],
  ['GIN', 'GN', '324', 'Guinea', 'Africa', 9.95, -9.70, 'evisa', '90 Days', 'USD 80', 6700, '2–4 Days', 'Guinea eVisa', 'https://www.paf.gov.gn', 'EVISA'],
  ['LSO', 'LS', '426', 'Lesotho', 'Africa', -29.61, 28.23, 'evisa', '44 Days', 'USD 150', 12600, '3–5 Days', 'Lesotho eVisa', 'https://evisalesotho.com', 'EVISA'],
  ['MWI', 'MW', '454', 'Malawi', 'Africa', -13.25, 34.30, 'evisa', '30 Days', 'USD 50', 4200, '3–5 Days', 'Malawi e-Visa', 'https://www.evisa.gov.mw', 'EVISA'],
  ['NAM', 'NA', '516', 'Namibia', 'Africa', -22.96, 18.49, 'evisa', '90 Days', 'NAD 1,600', 7400, '3–7 Days', 'Namibia eServices', 'https://eservices.mhaiss.gov.na', 'EVISA'],
  ['NGA', 'NG', '566', 'Nigeria', 'Africa', 9.08, 8.68, 'evisa', '30 Days', 'USD 100+', 8500, '3–7 Business Days', 'Nigeria Immigration Service', 'https://portal.immigration.gov.ng', 'EVISA'],
  ['STP', 'ST', '678', 'São Tomé and Príncipe', 'Africa', 0.19, 6.61, 'evisa', '30 Days', 'EUR 20', 1850, '2–4 Days', 'eVisaST Official', 'https://www.smf.st', 'EVISA', true],
  ['SSD', 'SS', '728', 'South Sudan', 'Africa', 6.88, 31.31, 'evisa', '30 Days', 'USD 100', 8400, '3–7 Days', 'South Sudan eVisa', 'https://www.evisa.gov.ss', 'EVISA'],
  ['TGO', 'TG', '768', 'Togo', 'Africa', 8.62, 0.82, 'evisa', '15 Days', 'XOF 25,000', 3500, '3–5 Days', 'Voyage Togo eVisa', 'https://voyage.gouv.tg', 'EVISA'],
  ['DZA', 'DZ', '012', 'Algeria', 'Africa', 28.03, 1.66, 'embassy', '30 Days', 'EUR 60', 5500, '10–15 Days', 'Embassy of Algeria in India', 'https://www.mae.gov.dz', 'DIRECT'],
  ['CAF', 'CF', '140', 'Central African Republic', 'Africa', 6.61, 20.94, 'embassy', '30 Days', 'EUR 80', 7400, '10–15 Days', 'CAR Embassy', 'https://www.mea.gov.in', 'DIRECT'],
  ['TCD', 'TD', '148', 'Chad', 'Africa', 15.45, 18.73, 'embassy', '30 Days', 'EUR 100', 9200, '10–15 Days', 'Chad Immigration', 'https://evisa.td', 'DIRECT'],
  ['COG', 'CG', '178', 'Republic of the Congo', 'Africa', -0.23, 15.83, 'embassy', '30 Days', 'USD 100', 8400, '10–15 Days', 'Congo Brazzaville Embassy', 'https://www.mea.gov.in', 'DIRECT'],
  ['ERI', 'ER', '232', 'Eritrea', 'Africa', 15.18, 39.78, 'embassy', '30 Days', 'USD 50', 4200, '15–20 Days', 'Embassy of Eritrea New Delhi', 'https://www.shabait.com', 'DIRECT'],
  ['SWZ', 'SZ', '748', 'Eswatini', 'Africa', -26.52, 31.47, 'embassy', '30 Days', 'SZL 100', 500, '7–14 Days', 'Eswatini Home Affairs', 'https://www.gov.sz', 'DIRECT'],
  ['GMB', 'GM', '270', 'Gambia', 'Africa', 13.44, -15.31, 'embassy', '28 Days', 'USD 60', 5100, '7–14 Days', 'Gambia Immigration', 'https://gid.gov.gm', 'DIRECT'],
  ['GHA', 'GH', '288', 'Ghana', 'Africa', 7.95, -1.02, 'embassy', '30–60 Days', 'USD 60', 5100, '7–15 Business Days', 'Ghana High Commission India', 'https://newdelhi.mfa.gov.gh', 'DIRECT'],
  ['LBR', 'LR', '430', 'Liberia', 'Africa', 6.43, -9.43, 'embassy', '30 Days', 'USD 100', 8400, '10–15 Days', 'Liberia Immigration Service', 'https://lis.gov.lr', 'DIRECT'],
  ['LBY', 'LY', '434', 'Libya', 'Africa', 26.34, 17.23, 'evisa', '30 Days (Sponsor req.)', 'USD 65', 5500, '7–14 Days', 'Libya e-Visa', 'https://evisa.gov.ly', 'EVISA'],
  ['MLI', 'ML', '466', 'Mali', 'Africa', 17.57, -4.00, 'embassy', '30 Days', 'USD 80', 6700, '10–15 Days', 'Embassy of Mali New Delhi', 'https://www.diplomatiemali.ml', 'DIRECT'],
  ['NER', 'NE', '562', 'Niger', 'Africa', 17.61, 8.08, 'embassy', '30 Days', 'EUR 50', 4600, '10–15 Days', 'Niger MFA', 'https://www.mea.gov.in', 'DIRECT'],
  ['SDN', 'SD', '729', 'Sudan', 'Africa', 12.86, 30.22, 'embassy', '30 Days', 'USD 100', 8400, '10–20 Days', 'Embassy of Sudan New Delhi', 'https://www.mofa.gov.sd', 'DIRECT'],
];

function buildPortals(
  name: string,
  officialName: string,
  officialUrl: string,
  vacOrPartner: CompactCountryRow[14],
  visaEase: VisaEase
): PortalLink[] {
  const portals: PortalLink[] = [
    {
      name: officialName,
      url: officialUrl,
      tier: 'official',
      notes: 'Primary government / embassy immigration portal. Always verify rules & fees here.',
    },
  ];

  if (vacOrPartner === 'VFS') {
    portals.push({
      name: 'VFS Global India',
      url: 'https://www.vfsglobal.com/en/individuals/index.html',
      tier: 'authorized-vac',
      notes: `Official Visa Application Center in India for ${name} biometrics & document drop-off.`,
    });
  } else if (vacOrPartner === 'BLS') {
    portals.push({
      name: 'BLS International India',
      url: 'https://www.blsinternational.com',
      tier: 'authorized-vac',
      notes: `Authorized outsourced visa submission center in India for ${name}.`,
    });
  } else if (vacOrPartner === 'TLS') {
    portals.push({
      name: 'TLScontact India',
      url: 'https://www.tlscontact.com',
      tier: 'authorized-vac',
      notes: `Authorized biometric & application partner for ${name}.`,
    });
  } else if (vacOrPartner === 'EVISA') {
    portals.push({
      name: 'Direct Online eVisa',
      url: officialUrl,
      tier: 'authorized-vac',
      notes: 'No physical VFS visit needed for standard tourist eVisa — apply directly online.',
    });
  } else {
    portals.push({
      name: 'Embassy / Port of Entry',
      url: officialUrl,
      tier: 'authorized-vac',
      notes:
        visaEase === 'visa-free' || visaEase === 'voa'
          ? 'Handled directly at immigration counter on arrival (no VFS middleman needed).'
          : 'Apply directly via the accredited Embassy / Consulate in New Delhi or Mumbai.',
    });
  }

  portals.push({
    name: visaEase === 'visa-free' ? 'MakeMyTrip / Travel Desk' : 'Atlys / Akbar Travels / MakeMyTrip',
    url: 'https://www.atlys.com',
    tier: 'third-party',
    notes:
      'Optional third-party concierge for itinerary, form filling & document review (charges convenience fee; never mandatory).',
  });

  return portals;
}

function defaultDocs(visaEase: VisaEase): string[] {
  if (visaEase === 'visa-free') {
    return [
      'Indian Passport valid for at least 6 months with 2+ blank pages',
      'Confirmed return / onward flight tickets',
      'Confirmed hotel booking or host invitation letter',
      'Proof of sufficient funds (international card / forex / bank statement)',
      'Digital arrival card (where applicable)',
    ];
  }
  if (visaEase === 'voa') {
    return [
      'Indian Passport valid for 6+ months with 2 blank pages',
      '2 recent passport-size photos (white background)',
      'Confirmed return flights & hotel reservation',
      'Visa fee in USD/local currency or international card',
      'Proof of funds & travel insurance',
    ];
  }
  if (visaEase === 'evisa') {
    return [
      'Digital scan of Indian Passport bio page (6+ months validity)',
      'Digital passport photo (JPEG, white background)',
      'Return flight itinerary & hotel confirmation',
      'Last 3–6 months bank statement (where requested)',
      'Online payment via international debit/credit card',
    ];
  }
  return [
    'Original Indian Passport (6+ months validity, 2 blank pages)',
    'Completed official visa application form & biometric appointment',
    'Last 3–6 months stamped bank statements + 2–3 years ITR (India)',
    'Employment NOC / Salary slips (3 months) or Business registration',
    'Confirmed flight itinerary, hotel bookings & travel medical insurance',
  ];
}

export const COUNTRIES_BASE: CountryVisaProfile[] = RAW_COUNTRIES.map((row) => {
  const [
    iso3,
    iso2,
    numericCode,
    name,
    region,
    lat,
    lng,
    visaEase,
    maxStay,
    touristFeeLocal,
    touristFeeInr,
    processingTime,
    officialName,
    officialUrl,
    vacOrPartner,
    isMicrostate,
  ] = row;

  return {
    iso3,
    iso2,
    numericCode,
    name,
    region,
    lat,
    lng,
    isMicrostate: Boolean(isMicrostate),
    visaEase,
    maxStay,
    touristFeeLocal,
    touristFeeInr,
    processingTime,
    touristDocuments: defaultDocs(visaEase),
    indiaSpecificTip:
      visaEase === 'visa-free'
        ? `Indian passport holders can enter ${name} without a prior sticker visa — carry printed hotel & return flight proofs for smooth immigration.`
        : visaEase === 'voa'
          ? `Carry USD cash or an active international card and printed hotel/return tickets for smooth Visa-on-Arrival clearance in ${name}.`
          : visaEase === 'evisa'
            ? `Apply on the official ${name} eVisa portal at least 2 weeks before travel; avoid lookalike paid websites that charge 3x markup.`
            : `Book your appointment early in India (New Delhi/Mumbai/Bengaluru/Chennai/Hyderabad) and include strong home-ties proof (ITR, NOC, bank balance).`,
    portals: buildPortals(name, officialName, officialUrl, vacOrPartner, visaEase),
    generalStudentSummary: `Requires an official university acceptance letter from an accredited institution in ${name}, proof of tuition/living funds, valid Indian passport, police clearance (PCC), and medical insurance.`,
    generalWorkSummary: `Requires a verified job offer and employer-sponsored work permit from a registered entity in ${name}, apostilled Indian degree certificates, and PCC from Passport Seva.`,
  };
});
