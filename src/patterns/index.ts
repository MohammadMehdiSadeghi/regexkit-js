import {
  emailRegex,
  jwtRegex,
  mediumPasswordRegex,
  slugRegex,
  strongPasswordRegex,
  usernameRegex,
  uuidRegex,
} from "./general";
import {
  e164PhoneRegex,
  internationalPhoneRegex,
  countriesPhoneData,
  phoneByCountry,
  getPhoneRegex,
} from "./phone";
import type { CountryCode, CountryPhoneData, PhoneByCountryMap } from "./phone";
import {
  domainRegex,
  hexColorRegex,
  ipv4Regex,
  ipv6Regex,
  macAddressRegex,
  mongoObjectIdRegex,
  semverRegex,
  urlRegex,
} from "./web";
import {
  creditCardRegex,
  decimalRegex,
  ibanRegex,
  integerRegex,
  isoDateRegex,
  positiveIntegerRegex,
  time24hRegex,
} from "./data";
import {
  alphaNumericRegex,
  englishOnlyRegex,
  noWhitespaceRegex,
  persianAndNumbersRegex,
  persianTextRegex,
} from "./text";
import {
  iranBankCardRegex,
  iranLandlineRegex,
  iranMobileRegex,
  iranNationalCodeRegex,
  iranPostalCodeRegex,
  iranShebaRegex,
  jalaliDateRegex,
} from "./iran";

export {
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
  // Iran Regional Patterns
  iranMobileRegex,
  iranLandlineRegex,
  iranNationalCodeRegex,
  iranPostalCodeRegex,
  iranShebaRegex,
  iranBankCardRegex,
  jalaliDateRegex,
};

export type { CountryCode, CountryPhoneData, PhoneByCountryMap };

/**
 * Grouped collection of all core strictly anchored, ReDoS-safe regular expressions.
 *
 * @example
 * patterns.email.test("user@example.com"); // true
 * patterns.e164Phone.test("+14155552671"); // true
 * patterns.ipv4.test("192.168.1.1"); // true
 */
export const patterns = {
  // General & Authentication
  email: emailRegex,
  username: usernameRegex,
  strongPassword: strongPasswordRegex,
  mediumPassword: mediumPasswordRegex,
  slug: slugRegex,
  uuid: uuidRegex,
  jwt: jwtRegex,
  // Global Phones
  e164Phone: e164PhoneRegex,
  internationalPhone: internationalPhoneRegex,
  // Web, Network & Tech
  url: urlRegex,
  domain: domainRegex,
  ipv4: ipv4Regex,
  ipv6: ipv6Regex,
  macAddress: macAddressRegex,
  hexColor: hexColorRegex,
  mongoObjectId: mongoObjectIdRegex,
  semver: semverRegex,
  // Numbers, Dates & Finance
  integer: integerRegex,
  positiveInteger: positiveIntegerRegex,
  decimal: decimalRegex,
  isoDate: isoDateRegex,
  time24h: time24hRegex,
  creditCard: creditCardRegex,
  iban: ibanRegex,
  // Text & Characters
  englishOnly: englishOnlyRegex,
  alphaNumeric: alphaNumericRegex,
  noWhitespace: noWhitespaceRegex,
  persianText: persianTextRegex,
  persianAndNumbers: persianAndNumbersRegex,
  // Iran Regional
  iranMobile: iranMobileRegex,
  iranLandline: iranLandlineRegex,
  iranNationalCode: iranNationalCodeRegex,
  iranPostalCode: iranPostalCodeRegex,
  iranSheba: iranShebaRegex,
  iranBankCard: iranBankCardRegex,
  jalaliDate: jalaliDateRegex,
} as const;
