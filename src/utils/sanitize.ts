const PERSIAN_DIGITS_MAP: Record<string, string> = {
  "\u06F0": "0",
  "\u06F1": "1",
  "\u06F2": "2",
  "\u06F3": "3",
  "\u06F4": "4",
  "\u06F5": "5",
  "\u06F6": "6",
  "\u06F7": "7",
  "\u06F8": "8",
  "\u06F9": "9",
  "\u0660": "0",
  "\u0661": "1",
  "\u0662": "2",
  "\u0663": "3",
  "\u0664": "4",
  "\u0665": "5",
  "\u0666": "6",
  "\u0667": "7",
  "\u0668": "8",
  "\u0669": "9",
};

const NON_ENGLISH_DIGITS_REGEX = /[\u06F0-\u06F9\u0660-\u0669]/g;
const SEPARATORS_REGEX = /[\s\-().]+/g;

/**
 * Converts Persian (`۰-۹`) and Arabic-Indic (`٠-٩`) digits to standard ASCII English digits (`0-9`).
 *
 * @example
 * toEnglishDigits("۰۹۱۲۳۴۵۶۷۸۹"); // "09123456789"
 * toEnglishDigits("٠١٢٣٤٥٦٧٨٩"); // "0123456789"
 */
export function toEnglishDigits(input: string): string {
  if (typeof input !== "string") return "";
  return input.replace(NON_ENGLISH_DIGITS_REGEX, (digit) => PERSIAN_DIGITS_MAP[digit] ?? digit);
}

/**
 * Removes common formatting separators: whitespace, hyphens (`-`), dots (`.`), and parentheses (`(` and `)`).
 *
 * @example
 * stripSeparators("(415) 555-2671"); // "4155552671"
 * stripSeparators("4532-0151-1283-0366"); // "4532015112830366"
 */
export function stripSeparators(input: string): string {
  if (typeof input !== "string") return "";
  return input.replace(SEPARATORS_REGEX, "");
}
