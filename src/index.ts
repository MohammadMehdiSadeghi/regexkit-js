// Core patterns, grouped `patterns`, and global/country phone exports
export {
  patterns,
  // General & Authentication
  emailRegex,
  usernameRegex,
  strongPasswordRegex,
  mediumPasswordRegex,
  slugRegex,
  uuidRegex,
  jwtRegex,
  // Global & Country-Specific Phones
  e164PhoneRegex,
  internationalPhoneRegex,
  countriesPhoneData,
  phoneByCountry,
  getPhoneRegex,
  // Web, Network & Tech
  urlRegex,
  domainRegex,
  ipv4Regex,
  ipv6Regex,
  macAddressRegex,
  hexColorRegex,
  mongoObjectIdRegex,
  semverRegex,
  // Numbers, Dates & Finance
  integerRegex,
  positiveIntegerRegex,
  decimalRegex,
  isoDateRegex,
  time24hRegex,
  creditCardRegex,
  ibanRegex,
  // Text & Characters
  englishOnlyRegex,
  alphaNumericRegex,
  noWhitespaceRegex,
  persianTextRegex,
  persianAndNumbersRegex,
  // Iran Regional
  iranMobileRegex,
  iranLandlineRegex,
  iranNationalCodeRegex,
  iranPostalCodeRegex,
  iranShebaRegex,
  iranBankCardRegex,
  jalaliDateRegex,
} from "./patterns";

export type { CountryCode, CountryPhoneData, PhoneByCountryMap } from "./patterns";

// Smart validators (regex + normalization + algorithmic checksums)
export { isValid } from "./validators";

// Dynamic regex builders
export { createPasswordRegex, createUsernameRegex, createLengthRegex } from "./builders";
export type { PasswordRegexOptions, UsernameRegexOptions } from "./builders";

// Sanitizers & normalizers
export { toEnglishDigits, stripSeparators } from "./utils/sanitize";
