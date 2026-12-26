/**
 * Signed integer pattern (optional `+` or `-` followed by one or more ASCII digits).
 *
 * @example
 * integerRegex.test("-42"); // true
 * integerRegex.test("100"); // true
 * integerRegex.test("3.14"); // false
 */
export const integerRegex = /^[+-]?\d+$/;

/**
 * Non-negative integer pattern (`0` and positive integers).
 *
 * @example
 * positiveIntegerRegex.test("0"); // true
 * positiveIntegerRegex.test("42"); // true
 * positiveIntegerRegex.test("-1"); // false
 */
export const positiveIntegerRegex = /^\d+$/;

/**
 * Floating-point decimal number pattern (supports integers, signed values, and leading-dot decimals).
 *
 * @example
 * decimalRegex.test("3.14"); // true
 * decimalRegex.test("-0.5"); // true
 * decimalRegex.test("42"); // true
 * decimalRegex.test("1."); // false
 */
export const decimalRegex = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/;

/**
 * ISO 8601 calendar date pattern (`YYYY-MM-DD`, months `01`–`12`, days `01`–`31`).
 *
 * @example
 * isoDateRegex.test("2026-12-26"); // true
 * isoDateRegex.test("2026-13-01"); // false
 */
export const isoDateRegex = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;

/**
 * 24-hour clock time pattern (`HH:MM` or `HH:MM:SS`, hours `00`–`23`, minutes/seconds `00`–`59`).
 *
 * @example
 * time24hRegex.test("23:59"); // true
 * time24hRegex.test("09:30:45"); // true
 * time24hRegex.test("24:00"); // false
 */
export const time24hRegex = /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/;

/**
 * Credit card base format pattern (13 to 19 contiguous digits).
 * For checksum validation with automatic separator removal, use `isValid.creditCard()`.
 *
 * @example
 * creditCardRegex.test("4532015112830366"); // true
 * creditCardRegex.test("453201"); // false
 */
export const creditCardRegex = /^\d{13,19}$/;

/**
 * International Bank Account Number (IBAN) format pattern per ISO 13616:
 * 2 uppercase country letters + 2 check digits + 11–30 uppercase alphanumeric BBAN characters.
 * For full ISO 7064 Mod 97-10 checksum validation with automatic normalization, use `isValid.iban()`.
 *
 * @example
 * ibanRegex.test("DE89370400440532013000"); // true
 * ibanRegex.test("IR820540102680020817909002"); // true
 */
export const ibanRegex = /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/;
