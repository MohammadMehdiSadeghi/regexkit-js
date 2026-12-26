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
import { stripSeparators, toEnglishDigits } from "../utils/sanitize";

const COMPACT_INTERNATIONAL_PHONE_REGEX = /^(?:\+|00)?[1-9]\d{6,14}$/;
const REPEATED_NATIONAL_CODE_REGEX = /^(\d)\1{9}$/;

function testPattern(regex: RegExp, value: string): boolean {
  return typeof value === "string" && regex.test(value);
}

function normalizeNumeric(input: string): string {
  return stripSeparators(toEnglishDigits(input));
}

function passesLuhn(digits: string): boolean {
  let sum = 0;
  let shouldDouble = false;
  let hasNonZero = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = digits.charCodeAt(i) - 48;
    if (digit < 0 || digit > 9) return false;
    if (digit !== 0) hasNonZero = true;

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return hasNonZero && sum % 10 === 0;
}

function passesIbanMod97(normalized: string): boolean {
  const rearranged = normalized.slice(4) + normalized.slice(0, 4);
  let remainder = 0;

  for (let i = 0; i < rearranged.length; i++) {
    const code = rearranged.charCodeAt(i);
    if (code >= 48 && code <= 57) {
      remainder = (remainder * 10 + (code - 48)) % 97;
    } else if (code >= 65 && code <= 90) {
      const value = code - 55;
      remainder = (remainder * 100 + value) % 97;
    } else {
      return false;
    }
  }

  return remainder === 1;
}

function passesIranNationalCode(code: string): boolean {
  if (!iranNationalCodeRegex.test(code) || REPEATED_NATIONAL_CODE_REGEX.test(code)) {
    return false;
  }

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += (code.charCodeAt(i) - 48) * (10 - i);
  }

  const remainder = sum % 11;
  const checkDigit = code.charCodeAt(9) - 48;

  return remainder < 2 ? checkDigit === remainder : checkDigit === 11 - remainder;
}

/**
 * Collection of boolean validation helpers combining pattern checks,
 * digit/separator normalization, and algorithmic checksum verification.
 *
 * @example
 * isValid.email("user@example.com"); // true
 * isValid.phone("09123456789", "IR"); // true
 * isValid.phone("+44 7911 123456"); // true
 * isValid.iban("DE89370400440532013000"); // true
 * isValid.creditCard("4532-0151-1283-0366"); // true
 */
export const isValid = {
  /**
   * Validates a phone number globally (E.164 / international) or for a specific ISO 3166-1 alpha-2 country.
   * Automatically converts Persian/Arabic digits to English and strips formatting separators (` `, `-`, `.`, `(`, `)`).
   *
   * @example
   * isValid.phone("+447911123456"); // true
   * isValid.phone("۰۹۱۲-۳۴۵-۶۷۸۹", "IR"); // true
   * isValid.phone("(415) 555-2671", "US"); // true
   */
  phone(value: string, countryCode?: CountryCode): boolean {
    if (typeof value !== "string") return false;
    const normalized = normalizeNumeric(value);
    if (countryCode !== undefined) {
      return getPhoneRegex(countryCode).test(normalized);
    }
    return e164PhoneRegex.test(normalized) || COMPACT_INTERNATIONAL_PHONE_REGEX.test(normalized);
  },

  /** Validates a strict ITU-T E.164 phone number (`+` followed by 7–15 digits). */
  e164Phone: (value: string): boolean => testPattern(e164PhoneRegex, value),

  /** Validates a flexible international phone number with optional `+` / `00` and separators. */
  internationalPhone: (value: string): boolean => testPattern(internationalPhoneRegex, value),

  /** Validates an email address. */
  email: (value: string): boolean => testPattern(emailRegex, value),

  /** Validates a username (3–20 chars, alphanumeric/underscore/dot, no leading/trailing dot or underscore, no `..`). */
  username: (value: string): boolean => testPattern(usernameRegex, value),

  /** Validates a strong password (min 8 chars, upper, lower, digit, and special char). */
  strongPassword: (value: string): boolean => testPattern(strongPasswordRegex, value),

  /** Validates a medium password (min 8 chars, letter and digit). */
  mediumPassword: (value: string): boolean => testPattern(mediumPasswordRegex, value),

  /** Validates a URL-friendly lowercase kebab-case slug. */
  slug: (value: string): boolean => testPattern(slugRegex, value),

  /** Validates a UUID v1–v5 string. */
  uuid: (value: string): boolean => testPattern(uuidRegex, value),

  /** Validates a 3-part Base64URL JWT format string. */
  jwt: (value: string): boolean => testPattern(jwtRegex, value),

  /** Validates an HTTP or HTTPS URL. */
  url: (value: string): boolean => testPattern(urlRegex, value),

  /** Validates a fully qualified domain name. */
  domain: (value: string): boolean => testPattern(domainRegex, value),

  /** Validates an IPv4 address (`0`–`255` octets, no leading zeros). */
  ipv4: (value: string): boolean => testPattern(ipv4Regex, value),

  /** Validates an RFC 4291 IPv6 address. */
  ipv6: (value: string): boolean => testPattern(ipv6Regex, value),

  /** Validates a colon- or hyphen-separated MAC address. */
  macAddress: (value: string): boolean => testPattern(macAddressRegex, value),

  /** Validates a 3-, 4-, 6-, or 8-digit hex color prefixed with `#`. */
  hexColor: (value: string): boolean => testPattern(hexColorRegex, value),

  /** Validates a 24-character MongoDB ObjectId. */
  mongoObjectId: (value: string): boolean => testPattern(mongoObjectIdRegex, value),

  /** Validates a SemVer 2.0.0 version string. */
  semver: (value: string): boolean => testPattern(semverRegex, value),

  /** Validates a signed integer. */
  integer: (value: string): boolean => testPattern(integerRegex, value),

  /** Validates a non-negative integer (`0` and positive integers). */
  positiveInteger: (value: string): boolean => testPattern(positiveIntegerRegex, value),

  /** Validates a floating-point decimal number. */
  decimal: (value: string): boolean => testPattern(decimalRegex, value),

  /** Validates an ISO 8601 date (`YYYY-MM-DD`). */
  isoDate: (value: string): boolean => testPattern(isoDateRegex, value),

  /** Validates a 24-hour time (`HH:MM` or `HH:MM:SS`). */
  time24h: (value: string): boolean => testPattern(time24hRegex, value),

  /**
   * Validates a credit card number (13–19 digits) using the Luhn mod-10 checksum algorithm.
   * Automatically converts Persian/Arabic digits and strips formatting separators.
   *
   * @example
   * isValid.creditCard("4532-0151-1283-0366"); // true
   * isValid.creditCard("4532-0151-1283-0367"); // false
   */
  creditCard(card: string): boolean {
    if (typeof card !== "string") return false;
    const normalized = normalizeNumeric(card);
    return creditCardRegex.test(normalized) && passesLuhn(normalized);
  },

  /**
   * Validates an International Bank Account Number (IBAN) using the full ISO 7064 Mod 97-10 checksum.
   * Automatically converts Persian/Arabic digits, strips formatting separators, and uppercases letters.
   *
   * @example
   * isValid.iban("DE89370400440532013000"); // true
   * isValid.iban("IR82 0540 1026 8002 0817 9090 02"); // true
   */
  iban(iban: string): boolean {
    if (typeof iban !== "string") return false;
    const normalized = normalizeNumeric(iban).toUpperCase();
    return ibanRegex.test(normalized) && passesIbanMod97(normalized);
  },

  /** Validates English letters and spaces only. */
  englishOnly: (value: string): boolean => testPattern(englishOnlyRegex, value),

  /** Validates ASCII alphanumeric characters only. */
  alphaNumeric: (value: string): boolean => testPattern(alphaNumericRegex, value),

  /** Validates a non-empty string with no whitespace characters. */
  noWhitespace: (value: string): boolean => testPattern(noWhitespaceRegex, value),

  /** Validates Persian letters, spaces, and ZWNJ (`\u200C`). */
  persianText: (value: string): boolean => testPattern(persianTextRegex, value),

  /** Validates Persian letters, spaces, ZWNJ (`\u200C`), and Persian/English digits. */
  persianAndNumbers: (value: string): boolean => testPattern(persianAndNumbersRegex, value),

  /** Validates an Iranian mobile number (normalizes Persian/Arabic digits and separators). */
  iranMobile(value: string): boolean {
    if (typeof value !== "string") return false;
    return iranMobileRegex.test(normalizeNumeric(value));
  },

  /** Validates an Iranian landline number (normalizes Persian/Arabic digits and separators). */
  iranLandline(value: string): boolean {
    if (typeof value !== "string") return false;
    return iranLandlineRegex.test(normalizeNumeric(value));
  },

  /**
   * Validates an Iranian 10-digit national ID code using the official checksum algorithm
   * and rejects repeated identical digits (e.g., `"1111111111"`).
   * Automatically converts Persian/Arabic digits and strips formatting separators.
   *
   * @example
   * isValid.iranNationalCode("0084575948"); // true
   * isValid.iranNationalCode("1111111111"); // false
   */
  iranNationalCode(code: string): boolean {
    if (typeof code !== "string") return false;
    return passesIranNationalCode(normalizeNumeric(code));
  },

  /** Validates an Iranian 10-digit postal code (normalizes Persian/Arabic digits and separators). */
  iranPostalCode(value: string): boolean {
    if (typeof value !== "string") return false;
    return iranPostalCodeRegex.test(normalizeNumeric(value));
  },

  /**
   * Validates an Iranian SHEBA (IBAN) number using both the `IR` + 24 digits format check
   * and the full ISO 7064 Mod 97-10 checksum.
   *
   * @example
   * isValid.iranSheba("IR820540102680020817909002"); // true
   */
  iranSheba(value: string): boolean {
    if (typeof value !== "string") return false;
    const normalized = normalizeNumeric(value).toUpperCase();
    return iranShebaRegex.test(normalized) && passesIbanMod97(normalized);
  },

  /**
   * Validates a 16-digit Iranian bank card number using the Luhn mod-10 checksum algorithm.
   * Automatically converts Persian/Arabic digits and strips formatting separators.
   *
   * @example
   * isValid.iranBankCard("6037-9918-9999-9993"); // true
   */
  iranBankCard(card: string): boolean {
    if (typeof card !== "string") return false;
    const normalized = normalizeNumeric(card);
    return iranBankCardRegex.test(normalized) && passesLuhn(normalized);
  },

  /** Validates a Jalali (Solar Hijri) calendar date (`YYYY/MM/DD`). */
  jalaliDate: (value: string): boolean => testPattern(jalaliDateRegex, value),
};
