/**
 * Iranian mobile phone number pattern supporting local (`09...`), bare (`9...`),
 * and international (`+989...`, `00989...`, `989...`) formats.
 * Compatible with `phoneByCountry.IR`.
 *
 * @example
 * iranMobileRegex.test("09123456789"); // true
 * iranMobileRegex.test("+989123456789"); // true
 * iranMobileRegex.test("02188776655"); // false
 */
export const iranMobileRegex = /^(?:(?:\+98|0098|98|0)?9\d{9})$/;

/**
 * Iranian 11-digit landline phone number pattern with area code (`01`–`08`),
 * supporting local (`021...`), bare (`21...`), and international (`+9821...`, `009821...`, `9821...`) formats.
 *
 * @example
 * iranLandlineRegex.test("02188776655"); // true
 * iranLandlineRegex.test("+982188776655"); // true
 * iranLandlineRegex.test("09123456789"); // false
 */
export const iranLandlineRegex = /^(?:(?:\+98|0098|98|0)?[1-8]\d{9})$/;

/**
 * Iranian national ID code format pattern (10 contiguous digits).
 * For checksum validation, use `isValid.iranNationalCode()`.
 *
 * @example
 * iranNationalCodeRegex.test("0084575948"); // true
 * iranNationalCodeRegex.test("12345"); // false
 */
export const iranNationalCodeRegex = /^\d{10}$/;

/**
 * Official 10-digit Iranian postal code pattern following Iran Post structural rules:
 * no identical first four digits, no `0` or `2` in positions 1–4,
 * no `0`, `2`, or `5` in position 5, and no `2` in positions 6–10.
 *
 * @example
 * iranPostalCodeRegex.test("1417466191"); // true
 * iranPostalCodeRegex.test("1111111111"); // false
 */
export const iranPostalCodeRegex = /^(?!(\d)\1{3})[13-9]{4}[1346-9][013-9]{5}$/;

/**
 * Iranian SHEBA (IBAN) format pattern (`IR` followed by 24 digits).
 * For full ISO 7064 Mod 97-10 checksum validation, use `isValid.iban()`.
 *
 * @example
 * iranShebaRegex.test("IR820540102680020817909002"); // true
 * iranShebaRegex.test("DE89370400440532013000"); // false
 */
export const iranShebaRegex = /^IR\d{24}$/;

/**
 * Iranian bank card format pattern (16 contiguous digits).
 * For Luhn checksum validation with automatic separator removal, use `isValid.iranBankCard()`.
 *
 * @example
 * iranBankCardRegex.test("6037991199512345"); // true
 * iranBankCardRegex.test("603799"); // false
 */
export const iranBankCardRegex = /^\d{16}$/;

/**
 * Jalali (Solar Hijri / Persian) calendar date pattern (`YYYY/MM/DD`).
 * Validates 31 days for months `01`–`06` and 30 days for months `07`–`12`.
 *
 * @example
 * jalaliDateRegex.test("1405/10/05"); // true
 * jalaliDateRegex.test("1405/06/31"); // true
 * jalaliDateRegex.test("1405/07/31"); // false
 */
export const jalaliDateRegex =
  /^[1-9]\d{3}\/(?:(?:0[1-6])\/(?:0[1-9]|[12]\d|3[01])|(?:0[7-9]|1[0-2])\/(?:0[1-9]|[12]\d|30))$/;
