/**
 * Practical, RFC-aligned, ReDoS-safe email address pattern.
 * Enforces max total length of 254 chars and max local-part length of 64 chars,
 * disallows leading/trailing/consecutive dots, and requires a valid domain label and TLD.
 *
 * @example
 * emailRegex.test("user@example.com"); // true
 * emailRegex.test("first.last+tag@sub.example.co.uk"); // true
 * emailRegex.test("invalid..email@example.com"); // false
 */
export const emailRegex =
  /^(?=.{3,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+(?:[a-zA-Z]{2,63}|xn--[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,57}[a-zA-Z0-9])?)$/;

/**
 * Username pattern: 3–20 characters containing ASCII letters, digits, underscores, or dots.
 * Disallows leading or trailing dots/underscores and consecutive dots.
 *
 * @example
 * usernameRegex.test("john_doe.1"); // true
 * usernameRegex.test(".john"); // false
 * usernameRegex.test("john..doe"); // false
 */
export const usernameRegex =
  /^(?=.{3,20}$)[a-zA-Z0-9](?:[a-zA-Z0-9_]|(?:\.(?!\.)))*[a-zA-Z0-9]$/;

/**
 * Strong password pattern: minimum 8 characters with at least one uppercase letter,
 * one lowercase letter, one digit, and one non-whitespace special character.
 *
 * @example
 * strongPasswordRegex.test("Str0ng!Pass"); // true
 * strongPasswordRegex.test("weakpass1"); // false
 */
export const strongPasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

/**
 * Medium password pattern: minimum 8 characters with at least one ASCII letter and one digit.
 *
 * @example
 * mediumPasswordRegex.test("Password1"); // true
 * mediumPasswordRegex.test("onlyletters"); // false
 */
export const mediumPasswordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

/**
 * URL-friendly lowercase kebab-case slug pattern.
 *
 * @example
 * slugRegex.test("my-blog-post-1"); // true
 * slugRegex.test("My-Blog-Post"); // false
 */
export const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * UUID v1–v5 pattern (case-insensitive, RFC 4122 variant bits).
 *
 * @example
 * uuidRegex.test("550e8400-e29b-41d4-a716-446655440000"); // true
 * uuidRegex.test("not-a-uuid"); // false
 */
export const uuidRegex =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Standard 3-part Base64URL-encoded JSON Web Token (JWT) format pattern.
 *
 * @example
 * jwtRegex.test("eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjMifQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"); // true
 * jwtRegex.test("invalid.token"); // false
 */
export const jwtRegex = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
