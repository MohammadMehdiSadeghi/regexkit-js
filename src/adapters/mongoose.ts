import {
  alphaNumericRegex,
  creditCardRegex,
  decimalRegex,
  domainRegex,
  e164PhoneRegex,
  emailRegex,
  englishOnlyRegex,
  getPhoneRegex,
  hexColorRegex,
  ibanRegex,
  integerRegex,
  internationalPhoneRegex,
  ipv4Regex,
  ipv6Regex,
  iranBankCardRegex,
  iranLandlineRegex,
  iranMobileRegex,
  iranNationalCodeRegex,
  iranPostalCodeRegex,
  iranShebaRegex,
  isoDateRegex,
  jalaliDateRegex,
  jwtRegex,
  macAddressRegex,
  mediumPasswordRegex,
  mongoObjectIdRegex,
  noWhitespaceRegex,
  persianAndNumbersRegex,
  persianTextRegex,
  positiveIntegerRegex,
  semverRegex,
  slugRegex,
  strongPasswordRegex,
  time24hRegex,
  urlRegex,
  usernameRegex,
  uuidRegex,
} from "../patterns";
import type { CountryCode } from "../patterns/phone";
import { isValid } from "../validators";

/**
 * Tuple format expected by Mongoose's `match` schema validator option: `[RegExp, errorMessage]`.
 */
export type MongooseMatchTuple = [RegExp, string];

/**
 * Object format expected by Mongoose's `validate` schema validator option: `{ validator, message }`.
 */
export interface MongooseValidator {
  validator: (value: string) => boolean;
  message: string;
}

/**
 * Mongoose `match` tuple helpers for every built-in pattern.
 * All default error messages are in clear, professional English and can be overridden.
 *
 * @example
 * const userSchema = new mongoose.Schema({
 *   email: { type: String, match: match.email() },
 *   password: { type: String, match: match.strongPassword("Password is too weak") },
 *   phone: { type: String, match: match.phone("GB") },
 * });
 */
export const match = {
  /** Matches an international phone number or a specific country's phone pattern (default: `"Invalid phone number"`). */
  phone: (countryCode?: CountryCode, message = "Invalid phone number"): MongooseMatchTuple => [
    countryCode !== undefined ? getPhoneRegex(countryCode) : internationalPhoneRegex,
    message,
  ],

  /** Matches a strict ITU-T E.164 phone number (default: `"Invalid E.164 phone number"`). */
  e164Phone: (message = "Invalid E.164 phone number"): MongooseMatchTuple => [
    e164PhoneRegex,
    message,
  ],

  /** Matches a flexible international phone number (default: `"Invalid international phone number"`). */
  internationalPhone: (message = "Invalid international phone number"): MongooseMatchTuple => [
    internationalPhoneRegex,
    message,
  ],

  /** Matches an email address (default: `"Invalid email address"`). */
  email: (message = "Invalid email address"): MongooseMatchTuple => [emailRegex, message],

  /** Matches a valid username (default: `"Invalid username"`). */
  username: (message = "Invalid username"): MongooseMatchTuple => [usernameRegex, message],

  /** Matches a strong password (default: `"Password does not meet security requirements"`). */
  strongPassword: (
    message = "Password does not meet security requirements"
  ): MongooseMatchTuple => [strongPasswordRegex, message],

  /** Matches a medium-strength password (default: `"Password must be at least 8 characters and include a letter and a number"`). */
  mediumPassword: (
    message = "Password must be at least 8 characters and include a letter and a number"
  ): MongooseMatchTuple => [mediumPasswordRegex, message],

  /** Matches a lowercase kebab-case slug (default: `"Invalid slug"`). */
  slug: (message = "Invalid slug"): MongooseMatchTuple => [slugRegex, message],

  /** Matches a UUID v1–v5 (default: `"Invalid UUID"`). */
  uuid: (message = "Invalid UUID"): MongooseMatchTuple => [uuidRegex, message],

  /** Matches a 3-part Base64URL JWT format string (default: `"Invalid JWT token"`). */
  jwt: (message = "Invalid JWT token"): MongooseMatchTuple => [jwtRegex, message],

  /** Matches an HTTP/HTTPS URL (default: `"Invalid URL"`). */
  url: (message = "Invalid URL"): MongooseMatchTuple => [urlRegex, message],

  /** Matches a fully qualified domain name (default: `"Invalid domain name"`). */
  domain: (message = "Invalid domain name"): MongooseMatchTuple => [domainRegex, message],

  /** Matches a strict IPv4 address (default: `"Invalid IPv4 address"`). */
  ipv4: (message = "Invalid IPv4 address"): MongooseMatchTuple => [ipv4Regex, message],

  /** Matches an RFC 4291 IPv6 address (default: `"Invalid IPv6 address"`). */
  ipv6: (message = "Invalid IPv6 address"): MongooseMatchTuple => [ipv6Regex, message],

  /** Matches a MAC address (default: `"Invalid MAC address"`). */
  macAddress: (message = "Invalid MAC address"): MongooseMatchTuple => [macAddressRegex, message],

  /** Matches a hex color (`#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`) (default: `"Invalid hex color"`). */
  hexColor: (message = "Invalid hex color"): MongooseMatchTuple => [hexColorRegex, message],

  /** Matches a 24-character MongoDB ObjectId (default: `"Invalid MongoDB ObjectId"`). */
  mongoObjectId: (message = "Invalid MongoDB ObjectId"): MongooseMatchTuple => [
    mongoObjectIdRegex,
    message,
  ],

  /** Matches a SemVer 2.0.0 version string (default: `"Invalid semantic version"`). */
  semver: (message = "Invalid semantic version"): MongooseMatchTuple => [semverRegex, message],

  /** Matches a signed integer (default: `"Invalid integer"`). */
  integer: (message = "Invalid integer"): MongooseMatchTuple => [integerRegex, message],

  /** Matches a non-negative integer (default: `"Invalid non-negative integer"`). */
  positiveInteger: (message = "Invalid non-negative integer"): MongooseMatchTuple => [
    positiveIntegerRegex,
    message,
  ],

  /** Matches a floating-point decimal number (default: `"Invalid decimal number"`). */
  decimal: (message = "Invalid decimal number"): MongooseMatchTuple => [decimalRegex, message],

  /** Matches an ISO 8601 date (`YYYY-MM-DD`) (default: `"Invalid ISO date"`). */
  isoDate: (message = "Invalid ISO date"): MongooseMatchTuple => [isoDateRegex, message],

  /** Matches a 24-hour time (`HH:MM` or `HH:MM:SS`) (default: `"Invalid 24-hour time"`). */
  time24h: (message = "Invalid 24-hour time"): MongooseMatchTuple => [time24hRegex, message],

  /** Matches a credit card base format of 13–19 digits (default: `"Invalid credit card number"`). */
  creditCard: (message = "Invalid credit card number"): MongooseMatchTuple => [
    creditCardRegex,
    message,
  ],

  /** Matches an IBAN format string (default: `"Invalid IBAN"`). */
  iban: (message = "Invalid IBAN"): MongooseMatchTuple => [ibanRegex, message],

  /** Matches English letters and spaces only (default: `"Only English letters and spaces are allowed"`). */
  englishOnly: (message = "Only English letters and spaces are allowed"): MongooseMatchTuple => [
    englishOnlyRegex,
    message,
  ],

  /** Matches ASCII alphanumeric characters only (default: `"Only English letters and numbers are allowed"`). */
  alphaNumeric: (message = "Only English letters and numbers are allowed"): MongooseMatchTuple => [
    alphaNumericRegex,
    message,
  ],

  /** Matches a non-empty string with no whitespace (default: `"Whitespace is not allowed"`). */
  noWhitespace: (message = "Whitespace is not allowed"): MongooseMatchTuple => [
    noWhitespaceRegex,
    message,
  ],

  /** Matches Persian letters, spaces, and ZWNJ (default: `"Only Persian letters and spaces are allowed"`). */
  persianText: (message = "Only Persian letters and spaces are allowed"): MongooseMatchTuple => [
    persianTextRegex,
    message,
  ],

  /** Matches Persian letters, spaces, ZWNJ, and Persian/English digits (default: `"Only Persian letters, spaces, and digits are allowed"`). */
  persianAndNumbers: (
    message = "Only Persian letters, spaces, and digits are allowed"
  ): MongooseMatchTuple => [persianAndNumbersRegex, message],

  /** Matches an Iranian mobile number (default: `"Invalid Iranian mobile number"`). */
  iranMobile: (message = "Invalid Iranian mobile number"): MongooseMatchTuple => [
    iranMobileRegex,
    message,
  ],

  /** Matches an Iranian landline number (default: `"Invalid Iranian landline number"`). */
  iranLandline: (message = "Invalid Iranian landline number"): MongooseMatchTuple => [
    iranLandlineRegex,
    message,
  ],

  /** Matches an Iranian 10-digit national code format (default: `"Invalid Iranian national code"`). */
  iranNationalCode: (message = "Invalid Iranian national code"): MongooseMatchTuple => [
    iranNationalCodeRegex,
    message,
  ],

  /** Matches an Iranian 10-digit postal code (default: `"Invalid Iranian postal code"`). */
  iranPostalCode: (message = "Invalid Iranian postal code"): MongooseMatchTuple => [
    iranPostalCodeRegex,
    message,
  ],

  /** Matches an Iranian SHEBA (IBAN) format string (default: `"Invalid Iranian SHEBA number"`). */
  iranSheba: (message = "Invalid Iranian SHEBA number"): MongooseMatchTuple => [
    iranShebaRegex,
    message,
  ],

  /** Matches an Iranian 16-digit bank card format string (default: `"Invalid Iranian bank card number"`). */
  iranBankCard: (message = "Invalid Iranian bank card number"): MongooseMatchTuple => [
    iranBankCardRegex,
    message,
  ],

  /** Matches a Jalali calendar date (`YYYY/MM/DD`) (default: `"Invalid Jalali date"`). */
  jalaliDate: (message = "Invalid Jalali date"): MongooseMatchTuple => [jalaliDateRegex, message],
};

/**
 * Mongoose `validate` object helpers for algorithmic checksum checks and digit-normalized validators.
 * All default error messages are in clear, professional English and can be overridden.
 *
 * @example
 * const userSchema = new mongoose.Schema({
 *   phone: { type: String, validate: validate.phone("IR") },
 *   card: { type: String, validate: validate.creditCard() },
 *   iban: { type: String, validate: validate.iban() },
 *   nationalCode: { type: String, validate: validate.iranNationalCode() },
 * });
 */
export const validate = {
  /** Validates a phone number with automatic digit conversion and separator stripping (default: `"Invalid phone number"`). */
  phone(countryCode?: CountryCode, message = "Invalid phone number"): MongooseValidator {
    if (countryCode !== undefined) {
      getPhoneRegex(countryCode);
    }
    return {
      validator: (value: string) => isValid.phone(value, countryCode),
      message,
    };
  },

  /** Validates a credit card number using the Luhn checksum algorithm (default: `"Invalid credit card number"`). */
  creditCard: (message = "Invalid credit card number"): MongooseValidator => ({
    validator: (value: string) => isValid.creditCard(value),
    message,
  }),

  /** Validates an IBAN using the full ISO 7064 Mod 97-10 checksum algorithm (default: `"Invalid IBAN"`). */
  iban: (message = "Invalid IBAN"): MongooseValidator => ({
    validator: (value: string) => isValid.iban(value),
    message,
  }),

  /** Validates an Iranian 10-digit national ID code with checksum verification (default: `"Invalid Iranian national code"`). */
  iranNationalCode: (message = "Invalid Iranian national code"): MongooseValidator => ({
    validator: (value: string) => isValid.iranNationalCode(value),
    message,
  }),

  /** Validates a 16-digit Iranian bank card number using the Luhn checksum algorithm (default: `"Invalid Iranian bank card number"`). */
  iranBankCard: (message = "Invalid Iranian bank card number"): MongooseValidator => ({
    validator: (value: string) => isValid.iranBankCard(value),
    message,
  }),

  /** Validates an Iranian mobile number with digit conversion and separator stripping (default: `"Invalid Iranian mobile number"`). */
  iranMobile: (message = "Invalid Iranian mobile number"): MongooseValidator => ({
    validator: (value: string) => isValid.iranMobile(value),
    message,
  }),

  /** Validates an Iranian postal code with digit conversion and separator stripping (default: `"Invalid Iranian postal code"`). */
  iranPostalCode: (message = "Invalid Iranian postal code"): MongooseValidator => ({
    validator: (value: string) => isValid.iranPostalCode(value),
    message,
  }),

  /** Validates an Iranian SHEBA (IBAN) number using ISO 7064 Mod 97-10 checksum verification (default: `"Invalid Iranian SHEBA number"`). */
  iranSheba: (message = "Invalid Iranian SHEBA number"): MongooseValidator => ({
    validator: (value: string) => isValid.iranSheba(value),
    message,
  }),

  /** Validates an email address (default: `"Invalid email address"`). */
  email: (message = "Invalid email address"): MongooseValidator => ({
    validator: (value: string) => isValid.email(value),
    message,
  }),

  /** Validates an HTTP/HTTPS URL (default: `"Invalid URL"`). */
  url: (message = "Invalid URL"): MongooseValidator => ({
    validator: (value: string) => isValid.url(value),
    message,
  }),

  /** Validates a UUID v1–v5 (default: `"Invalid UUID"`). */
  uuid: (message = "Invalid UUID"): MongooseValidator => ({
    validator: (value: string) => isValid.uuid(value),
    message,
  }),
};
