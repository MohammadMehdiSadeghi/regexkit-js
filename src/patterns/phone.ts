/**
 * Metadata and compiled validation regex for a country's phone numbers.
 */
export interface CountryPhoneData {
  /** ISO 3166-1 alpha-2 country code (e.g., `"US"`, `"GB"`, `"IR"`). */
  readonly code: CountryCode;
  /** English country or territory name. */
  readonly name: string;
  /** ITU-T E.164 international dialing code (e.g., `"+1"`, `"+44"`, `"+98"`). */
  readonly dialCode: string;
  /** Strictly anchored, ReDoS-safe pattern matching local and international formats (without separators). */
  readonly pattern: RegExp;
}

/**
 * Strict ITU-T E.164 international phone number pattern:
 * leading `+` followed by 7 to 15 digits, cannot start with `+0`.
 *
 * @example
 * e164PhoneRegex.test("+14155552671"); // true
 * e164PhoneRegex.test("+447911123456"); // true
 * e164PhoneRegex.test("+0123456789"); // false
 */
export const e164PhoneRegex = /^\+[1-9]\d{6,14}$/;

/**
 * Flexible international phone number pattern supporting optional `+` or `00` prefix,
 * spaces, hyphens, dots, and parentheses, safely bounded to 7–15 digits to prevent ReDoS.
 *
 * @example
 * internationalPhoneRegex.test("+1 (415) 555-2671"); // true
 * internationalPhoneRegex.test("0049-30-1234567"); // true
 * internationalPhoneRegex.test("+12345"); // false
 */
export const internationalPhoneRegex =
  /^(?:\+|00)?(?=(?:[\s\-().]*\d){7,15}[\s\-().]*$)(?:\([1-9]\d{0,4}\)[\s\-().]{0,2}\d{1,14}|[1-9]\d{0,14})(?:[\s\-().]{1,3}\d{1,14}){0,7}$/;

type PhoneSpec = readonly [name: string, dialCode: string, local: string, trunk?: string];

const RAW_COUNTRY_PHONE_SPECS = {
  // North America & Caribbean (NANP +1)
  US: ["United States", "+1", "[2-9]\\d{2}[2-9]\\d{6}"],
  CA: ["Canada", "+1", "[2-9]\\d{2}[2-9]\\d{6}"],
  AG: ["Antigua and Barbuda", "+1", "268[2-9]\\d{6}"],
  AI: ["Anguilla", "+1", "264[2-9]\\d{6}"],
  AS: ["American Samoa", "+1", "684[2-9]\\d{6}"],
  BB: ["Barbados", "+1", "246[2-9]\\d{6}"],
  BM: ["Bermuda", "+1", "441[2-9]\\d{6}"],
  BS: ["Bahamas", "+1", "242[2-9]\\d{6}"],
  DM: ["Dominica", "+1", "767[2-9]\\d{6}"],
  DO: ["Dominican Republic", "+1", "(?:809|829|849)[2-9]\\d{6}"],
  GD: ["Grenada", "+1", "473[2-9]\\d{6}"],
  GU: ["Guam", "+1", "671[2-9]\\d{6}"],
  JM: ["Jamaica", "+1", "(?:658|876)[2-9]\\d{6}"],
  KN: ["Saint Kitts and Nevis", "+1", "869[2-9]\\d{6}"],
  KY: ["Cayman Islands", "+1", "345[2-9]\\d{6}"],
  LC: ["Saint Lucia", "+1", "758[2-9]\\d{6}"],
  MP: ["Northern Mariana Islands", "+1", "670[2-9]\\d{6}"],
  MS: ["Montserrat", "+1", "664[2-9]\\d{6}"],
  PR: ["Puerto Rico", "+1", "(?:787|939)[2-9]\\d{6}"],
  SX: ["Sint Maarten", "+1", "721[2-9]\\d{6}"],
  TC: ["Turks and Caicos Islands", "+1", "649[2-9]\\d{6}"],
  TT: ["Trinidad and Tobago", "+1", "868[2-9]\\d{6}"],
  VC: ["Saint Vincent and the Grenadines", "+1", "784[2-9]\\d{6}"],
  VG: ["British Virgin Islands", "+1", "284[2-9]\\d{6}"],
  VI: ["U.S. Virgin Islands", "+1", "340[2-9]\\d{6}"],

  // Europe
  AD: ["Andorra", "+376", "[3-9]\\d{5}"],
  AL: ["Albania", "+355", "[2-9]\\d{7,8}", "0"],
  AT: ["Austria", "+43", "[1-9]\\d{3,12}", "0"],
  AX: ["Aland Islands", "+358", "[1-9]\\d{5,10}", "0"],
  BA: ["Bosnia and Herzegovina", "+387", "[3-6]\\d{7,8}", "0"],
  BE: ["Belgium", "+32", "[1-9]\\d{7,8}", "0"],
  BG: ["Bulgaria", "+359", "[2-9]\\d{6,8}", "0"],
  BY: ["Belarus", "+375", "[1-9]\\d{8}", "80"],
  CH: ["Switzerland", "+41", "[1-9]\\d{8}", "0"],
  CY: ["Cyprus", "+357", "[25789]\\d{7}"],
  CZ: ["Czech Republic", "+420", "[2-9]\\d{8}"],
  DE: ["Germany", "+49", "[1-9]\\d{4,12}", "0"],
  DK: ["Denmark", "+45", "[2-9]\\d{7}"],
  EE: ["Estonia", "+372", "[3-9]\\d{6,7}"],
  ES: ["Spain", "+34", "[6-9]\\d{8}"],
  FI: ["Finland", "+358", "[1-9]\\d{5,10}", "0"],
  FO: ["Faroe Islands", "+298", "[2-9]\\d{5}"],
  FR: ["France", "+33", "[1-9]\\d{8}", "0"],
  GB: ["United Kingdom", "+44", "[1-9]\\d{8,9}", "0"],
  GG: ["Guernsey", "+44", "(?:1481\\d{6}|7(?:781|839|911)\\d{6})", "0"],
  GI: ["Gibraltar", "+350", "[256]\\d{7}"],
  GR: ["Greece", "+30", "[26-9]\\d{9}"],
  HR: ["Croatia", "+385", "[1-9]\\d{7,8}", "0"],
  HU: ["Hungary", "+36", "[1-9]\\d{7,8}", "06"],
  IE: ["Ireland", "+353", "[1-9]\\d{6,8}", "0"],
  IM: ["Isle of Man", "+44", "(?:1624\\d{6}|7(?:524|624|924)\\d{6})", "0"],
  IS: ["Iceland", "+354", "[4-9]\\d{6}"],
  IT: ["Italy", "+39", "(?:0\\d{5,10}|3\\d{8,9})"],
  JE: ["Jersey", "+44", "(?:1534\\d{6}|7(?:509|700|797|829|937)\\d{6})", "0"],
  LI: ["Liechtenstein", "+423", "[2-9]\\d{6,8}"],
  LT: ["Lithuania", "+370", "[3-9]\\d{7}", "8"],
  LU: ["Luxembourg", "+352", "[2-9]\\d{5,8}"],
  LV: ["Latvia", "+371", "[26789]\\d{7}"],
  MC: ["Monaco", "+377", "[3469]\\d{7,8}", "0"],
  MD: ["Moldova", "+373", "[2-9]\\d{7}", "0"],
  ME: ["Montenegro", "+382", "[2-9]\\d{7,8}", "0"],
  MK: ["North Macedonia", "+389", "[2-7]\\d{7}", "0"],
  MT: ["Malta", "+356", "[279]\\d{7}"],
  NL: ["Netherlands", "+31", "[1-9]\\d{8}", "0"],
  NO: ["Norway", "+47", "[2-9]\\d{7}"],
  PL: ["Poland", "+48", "[1-9]\\d{8}"],
  PT: ["Portugal", "+351", "[236789]\\d{8}"],
  RO: ["Romania", "+40", "[237]\\d{8}", "0"],
  RS: ["Serbia", "+381", "[1-9]\\d{6,9}", "0"],
  RU: ["Russia", "+7", "[3489]\\d{9}", "8"],
  SE: ["Sweden", "+46", "[1-9]\\d{6,9}", "0"],
  SI: ["Slovenia", "+386", "[1-9]\\d{7}", "0"],
  SK: ["Slovakia", "+421", "[2-9]\\d{8}", "0"],
  SM: ["San Marino", "+378", "(?:0549\\d{6}|[567]\\d{7,9})"],
  UA: ["Ukraine", "+380", "[1-9]\\d{8}", "0"],
  VA: ["Vatican City", "+39", "06698\\d{5}"],
  XK: ["Kosovo", "+383", "[2-4]\\d{7}", "0"],

  // Middle East & Asia
  AE: ["United Arab Emirates", "+971", "(?:5\\d{8}|[2-4679]\\d{7})", "0"],
  AF: ["Afghanistan", "+93", "[2-7]\\d{8}", "0"],
  AM: ["Armenia", "+374", "[1-9]\\d{7}", "0"],
  AZ: ["Azerbaijan", "+994", "[1-9]\\d{8}", "0"],
  BD: ["Bangladesh", "+880", "[1-9]\\d{7,9}", "0"],
  BH: ["Bahrain", "+973", "[136-9]\\d{7}"],
  BN: ["Brunei", "+673", "[2-8]\\d{6}"],
  BT: ["Bhutan", "+975", "[1-8]\\d{6,7}"],
  CN: ["China", "+86", "(?:1[3-9]\\d{9}|1[0-2]\\d{8,9}|[2-9]\\d{8,10})", "0"],
  GE: ["Georgia", "+995", "[3-9]\\d{8}", "0"],
  HK: ["Hong Kong", "+852", "[2-9]\\d{7}"],
  ID: ["Indonesia", "+62", "[1-9]\\d{7,11}", "0"],
  IL: ["Israel", "+972", "[2-9]\\d{7,8}", "0"],
  IN: ["India", "+91", "[1-9]\\d{9}", "0"],
  IQ: ["Iraq", "+964", "(?:7\\d{9}|[1-6]\\d{7,8})", "0"],
  IR: ["Iran", "+98", "[1-9]\\d{9}", "0"],
  JO: ["Jordan", "+962", "(?:7\\d{8}|[2356]\\d{7})", "0"],
  JP: ["Japan", "+81", "[1-9]\\d{8,9}", "0"],
  KG: ["Kyrgyzstan", "+996", "[2-9]\\d{8}", "0"],
  KH: ["Cambodia", "+855", "[1-9]\\d{7,8}", "0"],
  KP: ["North Korea", "+850", "[1-9]\\d{6,9}", "0"],
  KR: ["South Korea", "+82", "[1-9]\\d{7,9}", "0"],
  KW: ["Kuwait", "+965", "[2569]\\d{7}"],
  KZ: ["Kazakhstan", "+7", "[67]\\d{9}", "8"],
  LA: ["Laos", "+856", "[2-9]\\d{7,9}", "0"],
  LB: ["Lebanon", "+961", "[1-9]\\d{6,7}", "0"],
  LK: ["Sri Lanka", "+94", "[1-9]\\d{8}", "0"],
  MM: ["Myanmar", "+95", "[1-9]\\d{6,9}", "0"],
  MN: ["Mongolia", "+976", "[1-9]\\d{7}", "0"],
  MO: ["Macau", "+853", "[268]\\d{7}"],
  MV: ["Maldives", "+960", "[34679]\\d{6}"],
  MY: ["Malaysia", "+60", "[1-9]\\d{7,9}", "0"],
  NP: ["Nepal", "+977", "[1-9]\\d{7,9}", "0"],
  OM: ["Oman", "+968", "[279]\\d{7}"],
  PH: ["Philippines", "+63", "[2-9]\\d{8,9}", "0"],
  PK: ["Pakistan", "+92", "[1-9]\\d{8,9}", "0"],
  PS: ["Palestine", "+970", "(?:5\\d{8}|[2489]\\d{7})", "0"],
  QA: ["Qatar", "+974", "[3-7]\\d{7}"],
  SA: ["Saudi Arabia", "+966", "[15]\\d{8}", "0"],
  SG: ["Singapore", "+65", "[3689]\\d{7}"],
  SY: ["Syria", "+963", "[1-9]\\d{7,8}", "0"],
  TH: ["Thailand", "+66", "[2-9]\\d{7,8}", "0"],
  TJ: ["Tajikistan", "+992", "[1-9]\\d{8}", "8"],
  TL: ["Timor-Leste", "+670", "(?:7\\d{7}|[2-4]\\d{6})"],
  TM: ["Turkmenistan", "+993", "[1-6]\\d{7}", "8"],
  TR: ["Turkey", "+90", "[2-589]\\d{9}", "0"],
  TW: ["Taiwan", "+886", "[2-9]\\d{7,8}", "0"],
  UZ: ["Uzbekistan", "+998", "[2-9]\\d{8}"],
  VN: ["Vietnam", "+84", "[2-9]\\d{8,9}", "0"],
  YE: ["Yemen", "+967", "(?:7\\d{8}|[1-7]\\d{6,7})", "0"],

  // Africa
  AO: ["Angola", "+244", "[29]\\d{8}"],
  BF: ["Burkina Faso", "+226", "[25-7]\\d{7}"],
  BI: ["Burundi", "+257", "[267]\\d{7}"],
  BJ: ["Benin", "+229", "(?:01\\d{8}|[24-9]\\d{7})"],
  BW: ["Botswana", "+267", "[2-7]\\d{6,7}"],
  CD: ["Democratic Republic of the Congo", "+243", "[1-9]\\d{8}", "0"],
  CF: ["Central African Republic", "+236", "[27]\\d{7}"],
  CG: ["Republic of the Congo", "+242", "[02]\\d{8}"],
  CI: ["Ivory Coast", "+225", "(?:0[157]|2[157])\\d{8}"],
  CM: ["Cameroon", "+237", "[26]\\d{8}"],
  CV: ["Cabo Verde", "+238", "[259]\\d{6}"],
  DJ: ["Djibouti", "+253", "[27]\\d{7}"],
  DZ: ["Algeria", "+213", "(?:[5-7]\\d{8}|[2-4]\\d{7})", "0"],
  EG: ["Egypt", "+20", "[1-9]\\d{7,9}", "0"],
  ER: ["Eritrea", "+291", "[178]\\d{6}", "0"],
  ET: ["Ethiopia", "+251", "[1-9]\\d{8}", "0"],
  GA: ["Gabon", "+241", "(?:0\\d{6,7}|[1-7]\\d{6,7})"],
  GH: ["Ghana", "+233", "[2-5]\\d{8}", "0"],
  GM: ["Gambia", "+220", "[2-9]\\d{6}"],
  GN: ["Guinea", "+224", "[367]\\d{7,8}"],
  GQ: ["Equatorial Guinea", "+240", "[235]\\d{8}"],
  GW: ["Guinea-Bissau", "+245", "(?:9\\d{8}|[34]\\d{6})"],
  KE: ["Kenya", "+254", "[1-9]\\d{8}", "0"],
  KM: ["Comoros", "+269", "[347]\\d{6}"],
  LR: ["Liberia", "+231", "[2-9]\\d{6,8}", "0"],
  LS: ["Lesotho", "+266", "[256]\\d{7}"],
  LY: ["Libya", "+218", "[2-9]\\d{8}", "0"],
  MA: ["Morocco", "+212", "[5-8]\\d{8}", "0"],
  MG: ["Madagascar", "+261", "[23]\\d{8}", "0"],
  ML: ["Mali", "+223", "[24-9]\\d{7}"],
  MR: ["Mauritania", "+222", "[2-4]\\d{7}"],
  MU: ["Mauritius", "+230", "[2-6]\\d{6,7}"],
  MW: ["Malawi", "+265", "(?:[1-9]\\d{8}|1\\d{6})", "0"],
  MZ: ["Mozambique", "+258", "[28]\\d{7,8}"],
  NA: ["Namibia", "+264", "[68]\\d{7,8}", "0"],
  NE: ["Niger", "+227", "[289]\\d{7}"],
  NG: ["Nigeria", "+234", "[1-9]\\d{6,9}", "0"],
  RE: ["Reunion", "+262", "(?:262|692|693)\\d{6}", "0"],
  RW: ["Rwanda", "+250", "[27]\\d{8}", "0"],
  SC: ["Seychelles", "+248", "[246]\\d{6}"],
  SD: ["Sudan", "+249", "[19]\\d{8}", "0"],
  SH: ["Saint Helena", "+290", "[256]\\d{3,4}"],
  SL: ["Sierra Leone", "+232", "[2-9]\\d{7}", "0"],
  SN: ["Senegal", "+221", "[3789]\\d{8}"],
  SO: ["Somalia", "+252", "[1-9]\\d{6,8}", "0"],
  SS: ["South Sudan", "+211", "[19]\\d{8}", "0"],
  ST: ["Sao Tome and Principe", "+239", "[29]\\d{6}"],
  SZ: ["Eswatini", "+268", "[27]\\d{7}"],
  TD: ["Chad", "+235", "[2679]\\d{7}"],
  TG: ["Togo", "+228", "[279]\\d{7}"],
  TN: ["Tunisia", "+216", "[2-9]\\d{7}"],
  TZ: ["Tanzania", "+255", "[2-8]\\d{8}", "0"],
  UG: ["Uganda", "+256", "[2-7]\\d{8}", "0"],
  YT: ["Mayotte", "+262", "(?:269|639)\\d{6}", "0"],
  ZA: ["South Africa", "+27", "[1-9]\\d{8}", "0"],
  ZM: ["Zambia", "+260", "[279]\\d{8}", "0"],
  ZW: ["Zimbabwe", "+263", "[1-8]\\d{6,8}", "0"],

  // Central & South America
  AR: ["Argentina", "+54", "9?[1-9]\\d{9}", "0"],
  AW: ["Aruba", "+297", "[25-9]\\d{6}"],
  BO: ["Bolivia", "+591", "[2-7]\\d{7}", "0"],
  BQ: ["Caribbean Netherlands", "+599", "[347]\\d{6}"],
  BR: ["Brazil", "+55", "[1-9][1-9](?:9\\d{8}|[2-5]\\d{7})", "0"],
  BZ: ["Belize", "+501", "[2-8]\\d{6}"],
  CL: ["Chile", "+56", "[2-9]\\d{8}"],
  CO: ["Colombia", "+57", "(?:3\\d{9}|60[1-8]\\d{7})"],
  CR: ["Costa Rica", "+506", "[24-8]\\d{7}"],
  CU: ["Cuba", "+53", "[2-5]\\d{6,7}", "0"],
  CW: ["Curacao", "+599", "9\\d{7}"],
  EC: ["Ecuador", "+593", "(?:9\\d{8}|[2-7]\\d{7})", "0"],
  FK: ["Falkland Islands", "+500", "[2-7]\\d{4}"],
  GF: ["French Guiana", "+594", "(?:594|694)\\d{6}", "0"],
  GL: ["Greenland", "+299", "[2-9]\\d{5}"],
  GP: ["Guadeloupe", "+590", "(?:590|690|691)\\d{6}", "0"],
  GT: ["Guatemala", "+502", "[2-7]\\d{7}"],
  GY: ["Guyana", "+592", "[2-7]\\d{6}"],
  HN: ["Honduras", "+504", "[23789]\\d{7}"],
  HT: ["Haiti", "+509", "[2-4]\\d{7}"],
  MQ: ["Martinique", "+596", "(?:596|696|697)\\d{6}", "0"],
  MX: ["Mexico", "+52", "1?[1-9]\\d{9}"],
  NI: ["Nicaragua", "+505", "[2578]\\d{7}"],
  PA: ["Panama", "+507", "(?:6\\d{7}|[1-9]\\d{6})"],
  PE: ["Peru", "+51", "(?:9\\d{8}|[1-8]\\d{7})", "0"],
  PM: ["Saint Pierre and Miquelon", "+508", "[45]\\d{5}", "0"],
  PY: ["Paraguay", "+595", "(?:9\\d{8}|[2-8]\\d{7,8})", "0"],
  SR: ["Suriname", "+597", "[2-8]\\d{5,6}"],
  SV: ["El Salvador", "+503", "[267]\\d{7}"],
  UY: ["Uruguay", "+598", "(?:9\\d{7}|[24]\\d{7})", "0"],
  VE: ["Venezuela", "+58", "[24]\\d{9}", "0"],

  // Oceania
  AU: ["Australia", "+61", "[2-478]\\d{8}", "0"],
  CK: ["Cook Islands", "+682", "[2-9]\\d{4}"],
  FJ: ["Fiji", "+679", "[2-9]\\d{6}"],
  FM: ["Micronesia", "+691", "[389]\\d{6}"],
  KI: ["Kiribati", "+686", "[2-9]\\d{4,7}"],
  MH: ["Marshall Islands", "+692", "[2-6]\\d{6}"],
  NC: ["New Caledonia", "+687", "[2-9]\\d{5}"],
  NF: ["Norfolk Island", "+672", "3\\d{5}"],
  NR: ["Nauru", "+674", "[45]\\d{6}"],
  NU: ["Niue", "+683", "[4-9]\\d{3,6}"],
  NZ: ["New Zealand", "+64", "[2-9]\\d{7,9}", "0"],
  PF: ["French Polynesia", "+689", "(?:40|8[79])\\d{6}"],
  PG: ["Papua New Guinea", "+675", "[3-9]\\d{6,7}"],
  PW: ["Palau", "+680", "[2-8]\\d{6}"],
  SB: ["Solomon Islands", "+677", "[2-8]\\d{4,6}"],
  TK: ["Tokelau", "+690", "[2-9]\\d{3,6}"],
  TO: ["Tonga", "+676", "[2-8]\\d{4,6}"],
  TV: ["Tuvalu", "+688", "[29]\\d{4,5}"],
  VU: ["Vanuatu", "+678", "[2-7]\\d{4,6}"],
  WF: ["Wallis and Futuna", "+681", "[4-9]\\d{5}"],
  WS: ["Samoa", "+685", "[2-8]\\d{4,6}"],
} as const satisfies Record<string, PhoneSpec>;

/**
 * Union type of all supported ISO 3166-1 alpha-2 country and territory codes.
 */
export type CountryCode = keyof typeof RAW_COUNTRY_PHONE_SPECS;

/**
 * Typed country phone regex map with per-country JSDoc tooltips (name and ITU dial code)
 * for rich VS Code IntelliSense hover and autocomplete across all 236 countries and territories.
 */
export interface PhoneByCountryMap {
  /** United States (+1) — local and international phone formats (no separators). */
  readonly US: RegExp;
  /** Canada (+1) — local and international phone formats (no separators). */
  readonly CA: RegExp;
  /** Antigua and Barbuda (+1) — local and international phone formats (no separators). */
  readonly AG: RegExp;
  /** Anguilla (+1) — local and international phone formats (no separators). */
  readonly AI: RegExp;
  /** American Samoa (+1) — local and international phone formats (no separators). */
  readonly AS: RegExp;
  /** Barbados (+1) — local and international phone formats (no separators). */
  readonly BB: RegExp;
  /** Bermuda (+1) — local and international phone formats (no separators). */
  readonly BM: RegExp;
  /** Bahamas (+1) — local and international phone formats (no separators). */
  readonly BS: RegExp;
  /** Dominica (+1) — local and international phone formats (no separators). */
  readonly DM: RegExp;
  /** Dominican Republic (+1) — local and international phone formats (no separators). */
  readonly DO: RegExp;
  /** Grenada (+1) — local and international phone formats (no separators). */
  readonly GD: RegExp;
  /** Guam (+1) — local and international phone formats (no separators). */
  readonly GU: RegExp;
  /** Jamaica (+1) — local and international phone formats (no separators). */
  readonly JM: RegExp;
  /** Saint Kitts and Nevis (+1) — local and international phone formats (no separators). */
  readonly KN: RegExp;
  /** Cayman Islands (+1) — local and international phone formats (no separators). */
  readonly KY: RegExp;
  /** Saint Lucia (+1) — local and international phone formats (no separators). */
  readonly LC: RegExp;
  /** Northern Mariana Islands (+1) — local and international phone formats (no separators). */
  readonly MP: RegExp;
  /** Montserrat (+1) — local and international phone formats (no separators). */
  readonly MS: RegExp;
  /** Puerto Rico (+1) — local and international phone formats (no separators). */
  readonly PR: RegExp;
  /** Sint Maarten (+1) — local and international phone formats (no separators). */
  readonly SX: RegExp;
  /** Turks and Caicos Islands (+1) — local and international phone formats (no separators). */
  readonly TC: RegExp;
  /** Trinidad and Tobago (+1) — local and international phone formats (no separators). */
  readonly TT: RegExp;
  /** Saint Vincent and the Grenadines (+1) — local and international phone formats (no separators). */
  readonly VC: RegExp;
  /** British Virgin Islands (+1) — local and international phone formats (no separators). */
  readonly VG: RegExp;
  /** U.S. Virgin Islands (+1) — local and international phone formats (no separators). */
  readonly VI: RegExp;
  /** Andorra (+376) — local and international phone formats (no separators). */
  readonly AD: RegExp;
  /** Albania (+355) — local and international phone formats (no separators). */
  readonly AL: RegExp;
  /** Austria (+43) — local and international phone formats (no separators). */
  readonly AT: RegExp;
  /** Aland Islands (+358) — local and international phone formats (no separators). */
  readonly AX: RegExp;
  /** Bosnia and Herzegovina (+387) — local and international phone formats (no separators). */
  readonly BA: RegExp;
  /** Belgium (+32) — local and international phone formats (no separators). */
  readonly BE: RegExp;
  /** Bulgaria (+359) — local and international phone formats (no separators). */
  readonly BG: RegExp;
  /** Belarus (+375) — local and international phone formats (no separators). */
  readonly BY: RegExp;
  /** Switzerland (+41) — local and international phone formats (no separators). */
  readonly CH: RegExp;
  /** Cyprus (+357) — local and international phone formats (no separators). */
  readonly CY: RegExp;
  /** Czech Republic (+420) — local and international phone formats (no separators). */
  readonly CZ: RegExp;
  /** Germany (+49) — local and international phone formats (no separators). */
  readonly DE: RegExp;
  /** Denmark (+45) — local and international phone formats (no separators). */
  readonly DK: RegExp;
  /** Estonia (+372) — local and international phone formats (no separators). */
  readonly EE: RegExp;
  /** Spain (+34) — local and international phone formats (no separators). */
  readonly ES: RegExp;
  /** Finland (+358) — local and international phone formats (no separators). */
  readonly FI: RegExp;
  /** Faroe Islands (+298) — local and international phone formats (no separators). */
  readonly FO: RegExp;
  /** France (+33) — local and international phone formats (no separators). */
  readonly FR: RegExp;
  /** United Kingdom (+44) — local and international phone formats (no separators). */
  readonly GB: RegExp;
  /** Guernsey (+44) — local and international phone formats (no separators). */
  readonly GG: RegExp;
  /** Gibraltar (+350) — local and international phone formats (no separators). */
  readonly GI: RegExp;
  /** Greece (+30) — local and international phone formats (no separators). */
  readonly GR: RegExp;
  /** Croatia (+385) — local and international phone formats (no separators). */
  readonly HR: RegExp;
  /** Hungary (+36) — local and international phone formats (no separators). */
  readonly HU: RegExp;
  /** Ireland (+353) — local and international phone formats (no separators). */
  readonly IE: RegExp;
  /** Isle of Man (+44) — local and international phone formats (no separators). */
  readonly IM: RegExp;
  /** Iceland (+354) — local and international phone formats (no separators). */
  readonly IS: RegExp;
  /** Italy (+39) — local and international phone formats (no separators). */
  readonly IT: RegExp;
  /** Jersey (+44) — local and international phone formats (no separators). */
  readonly JE: RegExp;
  /** Liechtenstein (+423) — local and international phone formats (no separators). */
  readonly LI: RegExp;
  /** Lithuania (+370) — local and international phone formats (no separators). */
  readonly LT: RegExp;
  /** Luxembourg (+352) — local and international phone formats (no separators). */
  readonly LU: RegExp;
  /** Latvia (+371) — local and international phone formats (no separators). */
  readonly LV: RegExp;
  /** Monaco (+377) — local and international phone formats (no separators). */
  readonly MC: RegExp;
  /** Moldova (+373) — local and international phone formats (no separators). */
  readonly MD: RegExp;
  /** Montenegro (+382) — local and international phone formats (no separators). */
  readonly ME: RegExp;
  /** North Macedonia (+389) — local and international phone formats (no separators). */
  readonly MK: RegExp;
  /** Malta (+356) — local and international phone formats (no separators). */
  readonly MT: RegExp;
  /** Netherlands (+31) — local and international phone formats (no separators). */
  readonly NL: RegExp;
  /** Norway (+47) — local and international phone formats (no separators). */
  readonly NO: RegExp;
  /** Poland (+48) — local and international phone formats (no separators). */
  readonly PL: RegExp;
  /** Portugal (+351) — local and international phone formats (no separators). */
  readonly PT: RegExp;
  /** Romania (+40) — local and international phone formats (no separators). */
  readonly RO: RegExp;
  /** Serbia (+381) — local and international phone formats (no separators). */
  readonly RS: RegExp;
  /** Russia (+7) — local and international phone formats (no separators). */
  readonly RU: RegExp;
  /** Sweden (+46) — local and international phone formats (no separators). */
  readonly SE: RegExp;
  /** Slovenia (+386) — local and international phone formats (no separators). */
  readonly SI: RegExp;
  /** Slovakia (+421) — local and international phone formats (no separators). */
  readonly SK: RegExp;
  /** San Marino (+378) — local and international phone formats (no separators). */
  readonly SM: RegExp;
  /** Ukraine (+380) — local and international phone formats (no separators). */
  readonly UA: RegExp;
  /** Vatican City (+39) — local and international phone formats (no separators). */
  readonly VA: RegExp;
  /** Kosovo (+383) — local and international phone formats (no separators). */
  readonly XK: RegExp;
  /** United Arab Emirates (+971) — local and international phone formats (no separators). */
  readonly AE: RegExp;
  /** Afghanistan (+93) — local and international phone formats (no separators). */
  readonly AF: RegExp;
  /** Armenia (+374) — local and international phone formats (no separators). */
  readonly AM: RegExp;
  /** Azerbaijan (+994) — local and international phone formats (no separators). */
  readonly AZ: RegExp;
  /** Bangladesh (+880) — local and international phone formats (no separators). */
  readonly BD: RegExp;
  /** Bahrain (+973) — local and international phone formats (no separators). */
  readonly BH: RegExp;
  /** Brunei (+673) — local and international phone formats (no separators). */
  readonly BN: RegExp;
  /** Bhutan (+975) — local and international phone formats (no separators). */
  readonly BT: RegExp;
  /** China (+86) — local and international phone formats (no separators). */
  readonly CN: RegExp;
  /** Georgia (+995) — local and international phone formats (no separators). */
  readonly GE: RegExp;
  /** Hong Kong (+852) — local and international phone formats (no separators). */
  readonly HK: RegExp;
  /** Indonesia (+62) — local and international phone formats (no separators). */
  readonly ID: RegExp;
  /** Israel (+972) — local and international phone formats (no separators). */
  readonly IL: RegExp;
  /** India (+91) — local and international phone formats (no separators). */
  readonly IN: RegExp;
  /** Iraq (+964) — local and international phone formats (no separators). */
  readonly IQ: RegExp;
  /** Iran (+98) — local and international phone formats (no separators). */
  readonly IR: RegExp;
  /** Jordan (+962) — local and international phone formats (no separators). */
  readonly JO: RegExp;
  /** Japan (+81) — local and international phone formats (no separators). */
  readonly JP: RegExp;
  /** Kyrgyzstan (+996) — local and international phone formats (no separators). */
  readonly KG: RegExp;
  /** Cambodia (+855) — local and international phone formats (no separators). */
  readonly KH: RegExp;
  /** North Korea (+850) — local and international phone formats (no separators). */
  readonly KP: RegExp;
  /** South Korea (+82) — local and international phone formats (no separators). */
  readonly KR: RegExp;
  /** Kuwait (+965) — local and international phone formats (no separators). */
  readonly KW: RegExp;
  /** Kazakhstan (+7) — local and international phone formats (no separators). */
  readonly KZ: RegExp;
  /** Laos (+856) — local and international phone formats (no separators). */
  readonly LA: RegExp;
  /** Lebanon (+961) — local and international phone formats (no separators). */
  readonly LB: RegExp;
  /** Sri Lanka (+94) — local and international phone formats (no separators). */
  readonly LK: RegExp;
  /** Myanmar (+95) — local and international phone formats (no separators). */
  readonly MM: RegExp;
  /** Mongolia (+976) — local and international phone formats (no separators). */
  readonly MN: RegExp;
  /** Macau (+853) — local and international phone formats (no separators). */
  readonly MO: RegExp;
  /** Maldives (+960) — local and international phone formats (no separators). */
  readonly MV: RegExp;
  /** Malaysia (+60) — local and international phone formats (no separators). */
  readonly MY: RegExp;
  /** Nepal (+977) — local and international phone formats (no separators). */
  readonly NP: RegExp;
  /** Oman (+968) — local and international phone formats (no separators). */
  readonly OM: RegExp;
  /** Philippines (+63) — local and international phone formats (no separators). */
  readonly PH: RegExp;
  /** Pakistan (+92) — local and international phone formats (no separators). */
  readonly PK: RegExp;
  /** Palestine (+970) — local and international phone formats (no separators). */
  readonly PS: RegExp;
  /** Qatar (+974) — local and international phone formats (no separators). */
  readonly QA: RegExp;
  /** Saudi Arabia (+966) — local and international phone formats (no separators). */
  readonly SA: RegExp;
  /** Singapore (+65) — local and international phone formats (no separators). */
  readonly SG: RegExp;
  /** Syria (+963) — local and international phone formats (no separators). */
  readonly SY: RegExp;
  /** Thailand (+66) — local and international phone formats (no separators). */
  readonly TH: RegExp;
  /** Tajikistan (+992) — local and international phone formats (no separators). */
  readonly TJ: RegExp;
  /** Timor-Leste (+670) — local and international phone formats (no separators). */
  readonly TL: RegExp;
  /** Turkmenistan (+993) — local and international phone formats (no separators). */
  readonly TM: RegExp;
  /** Turkey (+90) — local and international phone formats (no separators). */
  readonly TR: RegExp;
  /** Taiwan (+886) — local and international phone formats (no separators). */
  readonly TW: RegExp;
  /** Uzbekistan (+998) — local and international phone formats (no separators). */
  readonly UZ: RegExp;
  /** Vietnam (+84) — local and international phone formats (no separators). */
  readonly VN: RegExp;
  /** Yemen (+967) — local and international phone formats (no separators). */
  readonly YE: RegExp;
  /** Angola (+244) — local and international phone formats (no separators). */
  readonly AO: RegExp;
  /** Burkina Faso (+226) — local and international phone formats (no separators). */
  readonly BF: RegExp;
  /** Burundi (+257) — local and international phone formats (no separators). */
  readonly BI: RegExp;
  /** Benin (+229) — local and international phone formats (no separators). */
  readonly BJ: RegExp;
  /** Botswana (+267) — local and international phone formats (no separators). */
  readonly BW: RegExp;
  /** Democratic Republic of the Congo (+243) — local and international phone formats (no separators). */
  readonly CD: RegExp;
  /** Central African Republic (+236) — local and international phone formats (no separators). */
  readonly CF: RegExp;
  /** Republic of the Congo (+242) — local and international phone formats (no separators). */
  readonly CG: RegExp;
  /** Ivory Coast (+225) — local and international phone formats (no separators). */
  readonly CI: RegExp;
  /** Cameroon (+237) — local and international phone formats (no separators). */
  readonly CM: RegExp;
  /** Cabo Verde (+238) — local and international phone formats (no separators). */
  readonly CV: RegExp;
  /** Djibouti (+253) — local and international phone formats (no separators). */
  readonly DJ: RegExp;
  /** Algeria (+213) — local and international phone formats (no separators). */
  readonly DZ: RegExp;
  /** Egypt (+20) — local and international phone formats (no separators). */
  readonly EG: RegExp;
  /** Eritrea (+291) — local and international phone formats (no separators). */
  readonly ER: RegExp;
  /** Ethiopia (+251) — local and international phone formats (no separators). */
  readonly ET: RegExp;
  /** Gabon (+241) — local and international phone formats (no separators). */
  readonly GA: RegExp;
  /** Ghana (+233) — local and international phone formats (no separators). */
  readonly GH: RegExp;
  /** Gambia (+220) — local and international phone formats (no separators). */
  readonly GM: RegExp;
  /** Guinea (+224) — local and international phone formats (no separators). */
  readonly GN: RegExp;
  /** Equatorial Guinea (+240) — local and international phone formats (no separators). */
  readonly GQ: RegExp;
  /** Guinea-Bissau (+245) — local and international phone formats (no separators). */
  readonly GW: RegExp;
  /** Kenya (+254) — local and international phone formats (no separators). */
  readonly KE: RegExp;
  /** Comoros (+269) — local and international phone formats (no separators). */
  readonly KM: RegExp;
  /** Liberia (+231) — local and international phone formats (no separators). */
  readonly LR: RegExp;
  /** Lesotho (+266) — local and international phone formats (no separators). */
  readonly LS: RegExp;
  /** Libya (+218) — local and international phone formats (no separators). */
  readonly LY: RegExp;
  /** Morocco (+212) — local and international phone formats (no separators). */
  readonly MA: RegExp;
  /** Madagascar (+261) — local and international phone formats (no separators). */
  readonly MG: RegExp;
  /** Mali (+223) — local and international phone formats (no separators). */
  readonly ML: RegExp;
  /** Mauritania (+222) — local and international phone formats (no separators). */
  readonly MR: RegExp;
  /** Mauritius (+230) — local and international phone formats (no separators). */
  readonly MU: RegExp;
  /** Malawi (+265) — local and international phone formats (no separators). */
  readonly MW: RegExp;
  /** Mozambique (+258) — local and international phone formats (no separators). */
  readonly MZ: RegExp;
  /** Namibia (+264) — local and international phone formats (no separators). */
  readonly NA: RegExp;
  /** Niger (+227) — local and international phone formats (no separators). */
  readonly NE: RegExp;
  /** Nigeria (+234) — local and international phone formats (no separators). */
  readonly NG: RegExp;
  /** Reunion (+262) — local and international phone formats (no separators). */
  readonly RE: RegExp;
  /** Rwanda (+250) — local and international phone formats (no separators). */
  readonly RW: RegExp;
  /** Seychelles (+248) — local and international phone formats (no separators). */
  readonly SC: RegExp;
  /** Sudan (+249) — local and international phone formats (no separators). */
  readonly SD: RegExp;
  /** Saint Helena (+290) — local and international phone formats (no separators). */
  readonly SH: RegExp;
  /** Sierra Leone (+232) — local and international phone formats (no separators). */
  readonly SL: RegExp;
  /** Senegal (+221) — local and international phone formats (no separators). */
  readonly SN: RegExp;
  /** Somalia (+252) — local and international phone formats (no separators). */
  readonly SO: RegExp;
  /** South Sudan (+211) — local and international phone formats (no separators). */
  readonly SS: RegExp;
  /** Sao Tome and Principe (+239) — local and international phone formats (no separators). */
  readonly ST: RegExp;
  /** Eswatini (+268) — local and international phone formats (no separators). */
  readonly SZ: RegExp;
  /** Chad (+235) — local and international phone formats (no separators). */
  readonly TD: RegExp;
  /** Togo (+228) — local and international phone formats (no separators). */
  readonly TG: RegExp;
  /** Tunisia (+216) — local and international phone formats (no separators). */
  readonly TN: RegExp;
  /** Tanzania (+255) — local and international phone formats (no separators). */
  readonly TZ: RegExp;
  /** Uganda (+256) — local and international phone formats (no separators). */
  readonly UG: RegExp;
  /** Mayotte (+262) — local and international phone formats (no separators). */
  readonly YT: RegExp;
  /** South Africa (+27) — local and international phone formats (no separators). */
  readonly ZA: RegExp;
  /** Zambia (+260) — local and international phone formats (no separators). */
  readonly ZM: RegExp;
  /** Zimbabwe (+263) — local and international phone formats (no separators). */
  readonly ZW: RegExp;
  /** Argentina (+54) — local and international phone formats (no separators). */
  readonly AR: RegExp;
  /** Aruba (+297) — local and international phone formats (no separators). */
  readonly AW: RegExp;
  /** Bolivia (+591) — local and international phone formats (no separators). */
  readonly BO: RegExp;
  /** Caribbean Netherlands (+599) — local and international phone formats (no separators). */
  readonly BQ: RegExp;
  /** Brazil (+55) — local and international phone formats (no separators). */
  readonly BR: RegExp;
  /** Belize (+501) — local and international phone formats (no separators). */
  readonly BZ: RegExp;
  /** Chile (+56) — local and international phone formats (no separators). */
  readonly CL: RegExp;
  /** Colombia (+57) — local and international phone formats (no separators). */
  readonly CO: RegExp;
  /** Costa Rica (+506) — local and international phone formats (no separators). */
  readonly CR: RegExp;
  /** Cuba (+53) — local and international phone formats (no separators). */
  readonly CU: RegExp;
  /** Curacao (+599) — local and international phone formats (no separators). */
  readonly CW: RegExp;
  /** Ecuador (+593) — local and international phone formats (no separators). */
  readonly EC: RegExp;
  /** Falkland Islands (+500) — local and international phone formats (no separators). */
  readonly FK: RegExp;
  /** French Guiana (+594) — local and international phone formats (no separators). */
  readonly GF: RegExp;
  /** Greenland (+299) — local and international phone formats (no separators). */
  readonly GL: RegExp;
  /** Guadeloupe (+590) — local and international phone formats (no separators). */
  readonly GP: RegExp;
  /** Guatemala (+502) — local and international phone formats (no separators). */
  readonly GT: RegExp;
  /** Guyana (+592) — local and international phone formats (no separators). */
  readonly GY: RegExp;
  /** Honduras (+504) — local and international phone formats (no separators). */
  readonly HN: RegExp;
  /** Haiti (+509) — local and international phone formats (no separators). */
  readonly HT: RegExp;
  /** Martinique (+596) — local and international phone formats (no separators). */
  readonly MQ: RegExp;
  /** Mexico (+52) — local and international phone formats (no separators). */
  readonly MX: RegExp;
  /** Nicaragua (+505) — local and international phone formats (no separators). */
  readonly NI: RegExp;
  /** Panama (+507) — local and international phone formats (no separators). */
  readonly PA: RegExp;
  /** Peru (+51) — local and international phone formats (no separators). */
  readonly PE: RegExp;
  /** Saint Pierre and Miquelon (+508) — local and international phone formats (no separators). */
  readonly PM: RegExp;
  /** Paraguay (+595) — local and international phone formats (no separators). */
  readonly PY: RegExp;
  /** Suriname (+597) — local and international phone formats (no separators). */
  readonly SR: RegExp;
  /** El Salvador (+503) — local and international phone formats (no separators). */
  readonly SV: RegExp;
  /** Uruguay (+598) — local and international phone formats (no separators). */
  readonly UY: RegExp;
  /** Venezuela (+58) — local and international phone formats (no separators). */
  readonly VE: RegExp;
  /** Australia (+61) — local and international phone formats (no separators). */
  readonly AU: RegExp;
  /** Cook Islands (+682) — local and international phone formats (no separators). */
  readonly CK: RegExp;
  /** Fiji (+679) — local and international phone formats (no separators). */
  readonly FJ: RegExp;
  /** Micronesia (+691) — local and international phone formats (no separators). */
  readonly FM: RegExp;
  /** Kiribati (+686) — local and international phone formats (no separators). */
  readonly KI: RegExp;
  /** Marshall Islands (+692) — local and international phone formats (no separators). */
  readonly MH: RegExp;
  /** New Caledonia (+687) — local and international phone formats (no separators). */
  readonly NC: RegExp;
  /** Norfolk Island (+672) — local and international phone formats (no separators). */
  readonly NF: RegExp;
  /** Nauru (+674) — local and international phone formats (no separators). */
  readonly NR: RegExp;
  /** Niue (+683) — local and international phone formats (no separators). */
  readonly NU: RegExp;
  /** New Zealand (+64) — local and international phone formats (no separators). */
  readonly NZ: RegExp;
  /** French Polynesia (+689) — local and international phone formats (no separators). */
  readonly PF: RegExp;
  /** Papua New Guinea (+675) — local and international phone formats (no separators). */
  readonly PG: RegExp;
  /** Palau (+680) — local and international phone formats (no separators). */
  readonly PW: RegExp;
  /** Solomon Islands (+677) — local and international phone formats (no separators). */
  readonly SB: RegExp;
  /** Tokelau (+690) — local and international phone formats (no separators). */
  readonly TK: RegExp;
  /** Tonga (+676) — local and international phone formats (no separators). */
  readonly TO: RegExp;
  /** Tuvalu (+688) — local and international phone formats (no separators). */
  readonly TV: RegExp;
  /** Vanuatu (+678) — local and international phone formats (no separators). */
  readonly VU: RegExp;
  /** Wallis and Futuna (+681) — local and international phone formats (no separators). */
  readonly WF: RegExp;
  /** Samoa (+685) — local and international phone formats (no separators). */
  readonly WS: RegExp;
}

function compileCountryRegex(dialCode: string, local: string, trunk?: string): RegExp {
  const cc = dialCode.slice(1);
  const prefix = trunk ? `(?:\\+?${cc}|00${cc}|${trunk})?` : `(?:\\+?${cc}|00${cc})?`;
  return new RegExp(`^(?:${prefix}(?:${local}))$`);
}

function buildCountriesPhoneData(): Record<CountryCode, CountryPhoneData> {
  const registry = {} as Record<CountryCode, CountryPhoneData>;
  const keys = Object.keys(RAW_COUNTRY_PHONE_SPECS) as CountryCode[];
  for (const code of keys) {
    const spec = RAW_COUNTRY_PHONE_SPECS[code];
    const [name, dialCode, local, trunk] = spec;
    registry[code] = {
      code,
      name,
      dialCode,
      pattern: compileCountryRegex(dialCode, local, trunk),
    };
  }
  return registry;
}

function buildPhoneByCountry(
  registry: Record<CountryCode, CountryPhoneData>
): Record<CountryCode, RegExp> {
  const map = {} as Record<CountryCode, RegExp>;
  const keys = Object.keys(registry) as CountryCode[];
  for (const code of keys) {
    map[code] = registry[code].pattern;
  }
  return map;
}

/**
 * Complete ISO 3166-1 alpha-2 country phone metadata registry covering 236 countries and territories,
 * including each country's English name, ITU dial code, and strictly anchored ReDoS-safe `RegExp`.
 *
 * @example
 * countriesPhoneData.DE.dialCode; // "+49"
 * countriesPhoneData.IR.pattern.test("09123456789"); // true
 */
export const countriesPhoneData: Record<CountryCode, CountryPhoneData> =
  /*#__PURE__*/ buildCountriesPhoneData();

/**
 * Typed lookup map of ISO 3166-1 alpha-2 country codes to their strictly anchored phone `RegExp`.
 *
 * @example
 * phoneByCountry.US.test("+14155552671"); // true
 * phoneByCountry.IR.test("09123456789"); // true
 * phoneByCountry.GB.test("07911123456"); // true
 */
export const phoneByCountry: PhoneByCountryMap =
  /*#__PURE__*/ buildPhoneByCountry(countriesPhoneData);

/**
 * Returns the strictly anchored, ReDoS-safe phone validation `RegExp` for a given ISO 3166-1 alpha-2 country code.
 * Throws an `Error` if an unsupported country code is provided at runtime.
 *
 * @example
 * const deRegex = getPhoneRegex("DE");
 * deRegex.test("+4915123456789"); // true
 */
export function getPhoneRegex(countryCode: CountryCode): RegExp {
  const normalized = (typeof countryCode === "string"
    ? countryCode.toUpperCase()
    : countryCode) as CountryCode;
  if (!Object.prototype.hasOwnProperty.call(phoneByCountry, normalized)) {
    throw new Error(`Unsupported country code: ${String(countryCode)}`);
  }
  return phoneByCountry[normalized];
}
