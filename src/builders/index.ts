/**
 * Configuration options for `createPasswordRegex`.
 */
export interface PasswordRegexOptions {
  /** Minimum password length (default: `8`). */
  min?: number;
  /** Optional maximum password length (default: unbounded). */
  max?: number;
  /** Require at least one uppercase ASCII letter `A-Z` (default: `true`). */
  uppercase?: boolean;
  /** Require at least one lowercase ASCII letter `a-z` (default: `true`). */
  lowercase?: boolean;
  /** Require at least one ASCII digit `0-9` (default: `true`). */
  number?: boolean;
  /** Require at least one non-whitespace special character (default: `true`). */
  symbol?: boolean;
}

/**
 * Configuration options for `createUsernameRegex`.
 */
export interface UsernameRegexOptions {
  /** Minimum username length (default: `3`). */
  min?: number;
  /** Maximum username length (default: `20`). */
  max?: number;
  /** Allow dots (`.`) inside the username, disallowing consecutive dots (default: `true`). */
  allowDots?: boolean;
  /** Allow underscores (`_`) inside the username (default: `true`). */
  allowUnderscore?: boolean;
  /** Allow hyphens (`-`) inside the username (default: `false`). */
  allowHyphen?: boolean;
}

function assertLengthBounds(min: number, max: number | undefined, allowZeroMin: boolean): void {
  if (!Number.isInteger(min) || (allowZeroMin ? min < 0 : min < 1)) {
    throw new RangeError(
      allowZeroMin
        ? "Minimum length must be a non-negative integer"
        : "Minimum length must be a positive integer"
    );
  }
  if (max !== undefined) {
    if (!Number.isInteger(max) || (allowZeroMin ? max < 0 : max < 1)) {
      throw new RangeError(
        allowZeroMin
          ? "Maximum length must be a non-negative integer"
          : "Maximum length must be a positive integer"
      );
    }
    if (max < min) {
      throw new RangeError("Maximum length must be greater than or equal to minimum length");
    }
  }
}

/**
 * Builds a strictly anchored, ReDoS-safe password validation `RegExp`.
 *
 * @example
 * const passRegex = createPasswordRegex({
 *   min: 8,
 *   max: 32,
 *   uppercase: true,
 *   lowercase: true,
 *   number: true,
 *   symbol: false,
 * });
 * passRegex.test("Passw0rd"); // true
 */
export function createPasswordRegex(options: PasswordRegexOptions = {}): RegExp {
  const {
    min = 8,
    max,
    uppercase = true,
    lowercase = true,
    number = true,
    symbol = true,
  } = options;

  assertLengthBounds(min, max, true);

  const lookaheads: string[] = [];
  if (lowercase) lookaheads.push("(?=.*[a-z])");
  if (uppercase) lookaheads.push("(?=.*[A-Z])");
  if (number) lookaheads.push("(?=.*\\d)");
  if (symbol) lookaheads.push("(?=.*[^A-Za-z0-9\\s])");

  const quantifier = max === undefined ? `{${min},}` : `{${min},${max}}`;
  return new RegExp(`^${lookaheads.join("")}.${quantifier}$`);
}

/**
 * Builds a strictly anchored, ReDoS-safe username validation `RegExp`.
 * Enforces alphanumeric start/end characters and prevents consecutive dots when `allowDots` is enabled.
 *
 * @example
 * const userRegex = createUsernameRegex({ min: 4, max: 16, allowHyphen: true, allowDots: false });
 * userRegex.test("john-doe_1"); // true
 * userRegex.test("john.doe"); // false
 */
export function createUsernameRegex(options: UsernameRegexOptions = {}): RegExp {
  const {
    min = 3,
    max = 20,
    allowDots = true,
    allowUnderscore = true,
    allowHyphen = false,
  } = options;

  assertLengthBounds(min, max, false);

  if (max === 1) {
    return /^[a-zA-Z0-9]$/;
  }

  let extraChars = "";
  if (allowUnderscore) extraChars += "_";
  if (allowHyphen) extraChars += "-";

  const baseClass = `[a-zA-Z0-9${extraChars}]`;
  const middle = allowDots ? `(?:${baseClass}|\\.(?!\\.))*` : `${baseClass}*`;

  if (min === 1) {
    return new RegExp(`^(?=.{1,${max}}$)[a-zA-Z0-9](?:${middle}[a-zA-Z0-9])?$`);
  }

  return new RegExp(`^(?=.{${min},${max}}$)[a-zA-Z0-9]${middle}[a-zA-Z0-9]$`);
}

/**
 * Builds a strictly anchored, ReDoS-safe string length validation `RegExp` matching any character
 * (including newlines).
 *
 * @example
 * const lenRegex = createLengthRegex(2, 10);
 * lenRegex.test("hello"); // true
 * lenRegex.test("a"); // false
 */
export function createLengthRegex(min: number, max?: number): RegExp {
  assertLengthBounds(min, max, true);
  const quantifier = max === undefined ? `{${min},}` : `{${min},${max}}`;
  return new RegExp(`^[\\s\\S]${quantifier}$`);
}
