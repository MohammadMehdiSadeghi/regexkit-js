/**
 * English (ASCII) letters and spaces only.
 *
 * @example
 * englishOnlyRegex.test("Hello World"); // true
 * englishOnlyRegex.test("Hello 123"); // false
 */
export const englishOnlyRegex = /^(?=.*[A-Za-z])[A-Za-z ]+$/;

/**
 * ASCII alphanumeric characters (English letters and digits) only.
 *
 * @example
 * alphaNumericRegex.test("abc123"); // true
 * alphaNumericRegex.test("abc-123"); // false
 */
export const alphaNumericRegex = /^[A-Za-z0-9]+$/;

/**
 * Non-empty string containing no whitespace characters.
 *
 * @example
 * noWhitespaceRegex.test("no-spaces-here"); // true
 * noWhitespaceRegex.test("has space"); // false
 */
export const noWhitespaceRegex = /^\S+$/;

/**
 * Persian letters, spaces, and zero-width non-joiner (ZWNJ, `\u200C`).
 * Excludes digits, punctuation, and Latin characters.
 *
 * @example
 * persianTextRegex.test("سلام دنیا"); // true
 * persianTextRegex.test("می\u200Cروم"); // true
 * persianTextRegex.test("سلام 123"); // false
 */
export const persianTextRegex =
  /^(?=.*[\u0621-\u0628\u062A-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06C0\u06CC])[\u0621-\u0628\u062A-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06C0\u06CC\u200C ]+$/;

/**
 * Persian letters, spaces, zero-width non-joiner (ZWNJ, `\u200C`), and Persian (`۰-۹`) or English (`0-9`) digits.
 *
 * @example
 * persianAndNumbersRegex.test("تهران ۱۴۰۵"); // true
 * persianAndNumbersRegex.test("پلاک 42"); // true
 * persianAndNumbersRegex.test("Hello"); // false
 */
export const persianAndNumbersRegex =
  /^(?=.*[\u0621-\u0628\u062A-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06C0\u06CC\u06F0-\u06F90-9])[\u0621-\u0628\u062A-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06C0\u06CC\u200C \u06F0-\u06F90-9]+$/;
