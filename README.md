# regkit

Zero-dependency, ReDoS-safe, internationally ready regex and validation library for TypeScript and JavaScript.

[![npm version](https://img.shields.io/npm/v/regkit.svg)](https://www.npmjs.com/package/regkit)
[![zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](https://www.npmjs.com/package/regkit)
[![ReDoS safe](https://img.shields.io/badge/ReDoS-safe-blue.svg)](#security-redos-protection)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6.svg)](https://www.typescriptlang.org/)
[![MIT License](https://img.shields.io/badge/license-MIT-yellow.svg)](./LICENSE)

---

## Features

- **Dual Usage Modes** — Import raw `RegExp` patterns directly for any tool (`.test()`, Mongoose, Zod, React, Express), or use smart helpers (`isValid`, `builders`, and `regkit/mongoose`).
- **All-Countries Phone Validation** — Includes ITU-T E.164, flexible international matching, and a typed ISO 3166-1 alpha-2 registry covering 220+ countries and territories (`phoneByCountry`, `countriesPhoneData`, `getPhoneRegex`, `isValid.phone`).
- **Strictly ReDoS-Safe** — Every pattern, country phone regex, and dynamically built regex is anchored (`^...$`) and stress-tested against 50,000-character adversarial inputs.
- **Zero Runtime Dependencies** — Ships pure TypeScript/JavaScript with zero external packages.
- **Algorithmic Checksums** — Real checksum verification for credit cards (Luhn), international IBANs (ISO 7064 Mod 97-10), Iranian national codes, and Iranian bank cards / SHEBA.
- **Digit & Separator Normalization** — Automatically converts Persian (`۰-۹`) and Arabic-Indic (`٠-٩`) digits and strips formatting separators (` `, `-`, `.`, `(`, `)`) in smart validators.
- **Dual ESM / CJS & Tree-Shakable** — Built with `tsup` emitting `.mjs`, `.cjs`, and `.d.ts` declarations, with `"sideEffects": false` and clean subpath exports.
- **English Error Messages** — All default error messages are concise, professional English and support optional `message` overrides.

---

## Installation

```bash
npm install regkit
```

```bash
pnpm add regkit
```

```bash
yarn add regkit
```

---

## Quick Start — Two Ways to Use

### Mode 1: Raw Regex (Universal Usage)

Import any pattern as a standard JavaScript `RegExp` and use it anywhere:

```ts
import { emailRegex, e164PhoneRegex, patterns, phoneByCountry } from "regkit";
import mongoose from "mongoose";
import { z } from "zod";

// Plain JavaScript
emailRegex.test("user@example.com"); // true
patterns.email.test("user@example.com"); // true
e164PhoneRegex.test("+14155552671"); // true
phoneByCountry.IR.test("09123456789"); // true
phoneByCountry.US.test("+14155552671"); // true

// Direct use in Mongoose
const userSchema = new mongoose.Schema({
  email: { type: String, match: [emailRegex, "Invalid email address"] },
  phone: { type: String, match: [e164PhoneRegex, "Invalid phone number"] },
});

// Direct use in Zod
const signupSchema = z.object({
  email: z.string().regex(emailRegex, "Invalid email address"),
  phone: z.string().regex(e164PhoneRegex, "Invalid phone number"),
});
```

### Mode 2: Smart Helpers, Builders & Mongoose Adapters

Use algorithmic validators, country-aware phone checks with automatic normalization, dynamic regex builders, and concise Mongoose helpers:

```ts
import { isValid, getPhoneRegex, createPasswordRegex, toEnglishDigits } from "regkit";
import { match, validate } from "regkit/mongoose";
import mongoose from "mongoose";

// International & country-specific phone validation
isValid.phone("+447911123456"); // true (E.164 / international)
isValid.phone("09123456789", "IR"); // true
isValid.phone("۰۹۱۲-۳۴۵-۶۷۸۹", "IR"); // true (normalizes Persian/Arabic digits + separators)
isValid.phone("(415) 555-2671", "US"); // true (strips separators)
getPhoneRegex("DE"); // returns RegExp for Germany

// Algorithmic checksum validation
isValid.creditCard("4532-0151-1283-0366"); // true (Luhn check)
isValid.iban("DE89370400440532013000"); // true (ISO 7064 Mod 97-10)
isValid.iranNationalCode("0084575948"); // true (official 10-digit checksum)
isValid.iranBankCard("6037-9918-9999-9993"); // true (16-digit Luhn check)

// Dynamic regex builders
const customPassword = createPasswordRegex({
  min: 8,
  max: 32,
  uppercase: true,
  lowercase: true,
  number: true,
  symbol: false,
});
customPassword.test("Passw0rd"); // true

// Digit normalization helper
toEnglishDigits("۰۹۱۲۳۴۵۶۷۸۹"); // "09123456789"

// Clean Mongoose schema helpers (English defaults + optional custom overrides)
const userSchema = new mongoose.Schema({
  email: { type: String, match: match.email() }, // "Invalid email address"
  password: { type: String, match: match.strongPassword("Password is too weak") },
  phone: { type: String, match: match.phone("GB") }, // "Invalid phone number"
  card: { type: String, validate: validate.creditCard() }, // "Invalid credit card number"
  iban: { type: String, validate: validate.iban() }, // "Invalid IBAN"
});
```

---

## Global Phone Validation Guide

`regkit` supports both universal international formats and country-specific numbering rules across 220+ ISO 3166-1 alpha-2 countries and territories.

```ts
import {
  e164PhoneRegex,
  internationalPhoneRegex,
  phoneByCountry,
  countriesPhoneData,
  getPhoneRegex,
  isValid,
} from "regkit/phone"; // or from "regkit"

// Strict ITU-T E.164 (+ followed by 7–15 digits, cannot start with +0)
e164PhoneRegex.test("+14155552671"); // true
e164PhoneRegex.test("+0123456789"); // false

// Flexible international format (spaces, hyphens, parentheses, optional + or 00)
internationalPhoneRegex.test("+1 (415) 555-2671"); // true
internationalPhoneRegex.test("0049-30-1234567"); // true

// Typed per-country RegExp lookup (full TypeScript autocomplete)
phoneByCountry.US.test("+14155552671"); // true
phoneByCountry.GB.test("07911123456"); // true
phoneByCountry.IR.test("09123456789"); // true
phoneByCountry.DE.test("+4915123456789"); // true

// Country metadata registry
countriesPhoneData.JP.name; // "Japan"
countriesPhoneData.JP.dialCode; // "+81"
countriesPhoneData.JP.pattern; // RegExp

// Runtime helper (case-insensitive; throws English Error for unsupported code)
const frRegex = getPhoneRegex("FR");
frRegex.test("+33612345678"); // true

// Smart normalized phone validator
isValid.phone("+44 7911 123456"); // true (global check)
isValid.phone("(415) 555-2671", "US"); // true (strips separators)
isValid.phone("۰۹۱۲ ۳۴۵ ۶۷۸۹", "IR"); // true (converts Persian/Arabic digits + strips separators)
isValid.phone("09123456789"); // false (local format without country code)
```

---

## Complete API Reference

Every regex below is exported both individually and under the grouped `patterns` object (e.g., `emailRegex` and `patterns.email`). All validation patterns are strictly anchored with `^` and `$`.

### General & Authentication Patterns

| Export | `patterns.*` | Description | Sample Valid Input |
| :--- | :--- | :--- | :--- |
| `emailRegex` | `patterns.email` | Practical, RFC-aligned email (max 254 total, max 64 local) | `"user@example.com"` |
| `usernameRegex` | `patterns.username` | 3–20 chars, alphanumeric/`_`/`.`, no edge `.`/`_` or `..` | `"john_doe.1"` |
| `strongPasswordRegex` | `patterns.strongPassword` | Min 8 chars, upper, lower, digit, special char | `"Str0ng!Pass"` |
| `mediumPasswordRegex` | `patterns.mediumPassword` | Min 8 chars, letter and digit | `"Password1"` |
| `slugRegex` | `patterns.slug` | Lowercase kebab-case URL slug | `"my-blog-post-1"` |
| `uuidRegex` | `patterns.uuid` | UUID v1–v5 (case-insensitive) | `"550e8400-e29b-41d4-a716-446655440000"` |
| `jwtRegex` | `patterns.jwt` | Standard 3-part Base64URL JWT format | `"eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjMifQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"` |

### Global Phone Patterns

| Export | `patterns.*` | Description | Sample Valid Input |
| :--- | :--- | :--- | :--- |
| `e164PhoneRegex` | `patterns.e164Phone` | Strict ITU-T E.164 (`+` + 7–15 digits, no `+0`) | `"+14155552671"` |
| `internationalPhoneRegex` | `patterns.internationalPhone` | Flexible international with optional `+`/`00` and separators | `"+1 (415) 555-2671"` |
| `phoneByCountry` | — | `Record<CountryCode, RegExp>` for 220+ countries | `phoneByCountry.GB.test("07911123456")` |
| `countriesPhoneData` | — | `Record<CountryCode, CountryPhoneData>` with `code`, `name`, `dialCode`, `pattern` | `countriesPhoneData.DE.dialCode` |
| `getPhoneRegex(code)` | — | Returns `RegExp` for ISO alpha-2 code (throws on invalid code) | `getPhoneRegex("FR")` |

### Web, Network & Tech Patterns

| Export | `patterns.*` | Description | Sample Valid Input |
| :--- | :--- | :--- | :--- |
| `urlRegex` | `patterns.url` | HTTP/HTTPS URL (domains, `localhost`, IPv4, port, path, query, hash) | `"https://www.example.com:8080/path?a=1#top"` |
| `domainRegex` | `patterns.domain` | Valid FQDN (RFC 1035, supports punycode TLDs) | `"sub.example.co.uk"` |
| `ipv4Regex` | `patterns.ipv4` | Strict IPv4 (`0`–`255` octets, no leading zeros) | `"192.168.1.1"` |
| `ipv6Regex` | `patterns.ipv6` | RFC 4291 IPv6 (full, compressed `::`, IPv4-embedded) | `"2001:db8::8a2e:370:7334"` |
| `macAddressRegex` | `patterns.macAddress` | MAC address with consistent `:` or `-` separators | `"00:1A:2B:3C:4D:5E"` |
| `hexColorRegex` | `patterns.hexColor` | 3-, 4-, 6-, or 8-digit hex color starting with `#` | `"#1a2b3cff"` |
| `mongoObjectIdRegex` | `patterns.mongoObjectId` | 24-character hex MongoDB `_id` | `"507f1f77bcf86cd799439011"` |
| `semverRegex` | `patterns.semver` | SemVer 2.0.0 with optional prerelease & build metadata | `"2.1.3-beta.1"` |

### Numbers, Dates & Finance Patterns

| Export | `patterns.*` | Description | Sample Valid Input |
| :--- | :--- | :--- | :--- |
| `integerRegex` | `patterns.integer` | Signed integer (`+`, `-`, or unsigned) | `"-42"` |
| `positiveIntegerRegex` | `patterns.positiveInteger` | Non-negative integer (`0` and positive) | `"42"` |
| `decimalRegex` | `patterns.decimal` | Floating-point decimal number | `"-0.5"` |
| `isoDateRegex` | `patterns.isoDate` | ISO date `YYYY-MM-DD` (months `01`–`12`, days `01`–`31`) | `"2026-12-26"` |
| `time24hRegex` | `patterns.time24h` | 24-hour time `HH:MM` or `HH:MM:SS` | `"23:59:00"` |
| `creditCardRegex` | `patterns.creditCard` | 13–19 contiguous digits base format | `"4532015112830366"` |
| `ibanRegex` | `patterns.iban` | ISO 13616 IBAN format (uppercase) | `"DE89370400440532013000"` |

### Text & Characters Patterns

| Export | `patterns.*` | Description | Sample Valid Input |
| :--- | :--- | :--- | :--- |
| `englishOnlyRegex` | `patterns.englishOnly` | English ASCII letters and spaces only | `"Hello World"` |
| `alphaNumericRegex` | `patterns.alphaNumeric` | English ASCII letters and digits only | `"abc123"` |
| `noWhitespaceRegex` | `patterns.noWhitespace` | Non-empty string with no whitespace | `"token-value"` |
| `persianTextRegex` | `patterns.persianText` | Persian letters, spaces, and ZWNJ (`\u200C`) | `"سلام دنیا"` |
| `persianAndNumbersRegex` | `patterns.persianAndNumbers` | Persian letters, spaces, ZWNJ, and Persian/English digits | `"تهران ۱۴۰۵"` |

### Regional Patterns (`regkit/iran`)

| Export | `patterns.*` | Description | Sample Valid Input |
| :--- | :--- | :--- | :--- |
| `iranMobileRegex` | `patterns.iranMobile` | Iranian mobile number (`09...`, `+989...`, `00989...`, `9...`) | `"09123456789"` |
| `iranLandlineRegex` | `patterns.iranLandline` | Iranian 11-digit landline with area code | `"02188776655"` |
| `iranNationalCodeRegex` | `patterns.iranNationalCode` | 10-digit Iranian national ID format | `"0084575948"` |
| `iranPostalCodeRegex` | `patterns.iranPostalCode` | Official 10-digit Iran Post structural format | `"1417466191"` |
| `iranShebaRegex` | `patterns.iranSheba` | Iranian SHEBA (`IR` + 24 digits) | `"IR820540102680020817909002"` |
| `iranBankCardRegex` | `patterns.iranBankCard` | 16-digit Iranian bank card format | `"6037991899999993"` |
| `jalaliDateRegex` | `patterns.jalaliDate` | Jalali calendar date `YYYY/MM/DD` | `"1405/10/05"` |

### Sanitizers

| Function | Signature | Description |
| :--- | :--- | :--- |
| `toEnglishDigits` | `(input: string) => string` | Converts Persian (`۰-۹`) and Arabic-Indic (`٠-٩`) digits to ASCII `0-9` |
| `stripSeparators` | `(input: string) => string` | Removes whitespace, hyphens (`-`), dots (`.`), and parentheses (`(`, `)`) |

### `isValid` Smart Validators

Includes boolean methods matching every pattern above (`isValid.email`, `isValid.url`, `isValid.uuid`, `isValid.ipv4`, `isValid.semver`, etc.), plus normalized and algorithmic checksum validators:

| Method | Signature | Behavior |
| :--- | :--- | :--- |
| `isValid.phone` | `(value: string, countryCode?: CountryCode) => boolean` | Normalizes digits/separators; checks country pattern or global E.164/international |
| `isValid.creditCard` | `(card: string) => boolean` | Normalizes digits/separators; verifies 13–19 digits + Luhn checksum |
| `isValid.iban` | `(iban: string) => boolean` | Normalizes digits/separators/case; verifies full ISO 7064 Mod 97-10 checksum |
| `isValid.iranNationalCode` | `(code: string) => boolean` | Normalizes digits/separators; verifies 10-digit checksum & rejects repeated digits |
| `isValid.iranBankCard` | `(card: string) => boolean` | Normalizes digits/separators; verifies 16 digits + Luhn checksum |
| `isValid.iranSheba` | `(value: string) => boolean` | Normalizes digits/separators/case; verifies `IR` + 24 digits + Mod 97-10 checksum |
| `isValid.iranMobile` | `(value: string) => boolean` | Normalizes digits/separators before testing `iranMobileRegex` |
| `isValid.iranLandline` | `(value: string) => boolean` | Normalizes digits/separators before testing `iranLandlineRegex` |
| `isValid.iranPostalCode` | `(value: string) => boolean` | Normalizes digits/separators before testing `iranPostalCodeRegex` |

### Regex Builders (`regkit/builders`)

| Function | Options / Parameters | Defaults |
| :--- | :--- | :--- |
| `createPasswordRegex(options?)` | `{ min?, max?, uppercase?, lowercase?, number?, symbol? }` | `min: 8`, `uppercase/lowercase/number/symbol: true` |
| `createUsernameRegex(options?)` | `{ min?, max?, allowDots?, allowUnderscore?, allowHyphen? }` | `min: 3`, `max: 20`, `allowDots/allowUnderscore: true`, `allowHyphen: false` |
| `createLengthRegex(min, max?)` | `(min: number, max?: number)` | Matches any character (including newlines) |

### Mongoose Adapters (`regkit/mongoose`)

All `match.*` methods return `[RegExp, string]` and all `validate.*` methods return `{ validator: (value: string) => boolean; message: string }`. Pass an optional `message` parameter to override any default English error message.

#### `match.*` Helpers

| Method | Default English Error Message |
| :--- | :--- |
| `match.phone(countryCode?, message?)` | `"Invalid phone number"` |
| `match.e164Phone(message?)` | `"Invalid E.164 phone number"` |
| `match.internationalPhone(message?)` | `"Invalid international phone number"` |
| `match.email(message?)` | `"Invalid email address"` |
| `match.username(message?)` | `"Invalid username"` |
| `match.strongPassword(message?)` | `"Password does not meet security requirements"` |
| `match.mediumPassword(message?)` | `"Password must be at least 8 characters and include a letter and a number"` |
| `match.slug(message?)` | `"Invalid slug"` |
| `match.uuid(message?)` | `"Invalid UUID"` |
| `match.jwt(message?)` | `"Invalid JWT token"` |
| `match.url(message?)` | `"Invalid URL"` |
| `match.domain(message?)` | `"Invalid domain name"` |
| `match.ipv4(message?)` | `"Invalid IPv4 address"` |
| `match.ipv6(message?)` | `"Invalid IPv6 address"` |
| `match.macAddress(message?)` | `"Invalid MAC address"` |
| `match.hexColor(message?)` | `"Invalid hex color"` |
| `match.mongoObjectId(message?)` | `"Invalid MongoDB ObjectId"` |
| `match.semver(message?)` | `"Invalid semantic version"` |
| `match.integer(message?)` | `"Invalid integer"` |
| `match.positiveInteger(message?)` | `"Invalid non-negative integer"` |
| `match.decimal(message?)` | `"Invalid decimal number"` |
| `match.isoDate(message?)` | `"Invalid ISO date"` |
| `match.time24h(message?)` | `"Invalid 24-hour time"` |
| `match.creditCard(message?)` | `"Invalid credit card number"` |
| `match.iban(message?)` | `"Invalid IBAN"` |
| `match.englishOnly(message?)` | `"Only English letters and spaces are allowed"` |
| `match.alphaNumeric(message?)` | `"Only English letters and numbers are allowed"` |
| `match.noWhitespace(message?)` | `"Whitespace is not allowed"` |
| `match.persianText(message?)` | `"Only Persian letters and spaces are allowed"` |
| `match.persianAndNumbers(message?)` | `"Only Persian letters, spaces, and digits are allowed"` |
| `match.iranMobile(message?)` | `"Invalid Iranian mobile number"` |
| `match.iranLandline(message?)` | `"Invalid Iranian landline number"` |
| `match.iranNationalCode(message?)` | `"Invalid Iranian national code"` |
| `match.iranPostalCode(message?)` | `"Invalid Iranian postal code"` |
| `match.iranSheba(message?)` | `"Invalid Iranian SHEBA number"` |
| `match.iranBankCard(message?)` | `"Invalid Iranian bank card number"` |
| `match.jalaliDate(message?)` | `"Invalid Jalali date"` |

#### `validate.*` Helpers

| Method | Default English Error Message |
| :--- | :--- |
| `validate.phone(countryCode?, message?)` | `"Invalid phone number"` |
| `validate.creditCard(message?)` | `"Invalid credit card number"` |
| `validate.iban(message?)` | `"Invalid IBAN"` |
| `validate.iranNationalCode(message?)` | `"Invalid Iranian national code"` |
| `validate.iranBankCard(message?)` | `"Invalid Iranian bank card number"` |
| `validate.iranMobile(message?)` | `"Invalid Iranian mobile number"` |
| `validate.iranPostalCode(message?)` | `"Invalid Iranian postal code"` |
| `validate.iranSheba(message?)` | `"Invalid Iranian SHEBA number"` |
| `validate.email(message?)` | `"Invalid email address"` |
| `validate.url(message?)` | `"Invalid URL"` |
| `validate.uuid(message?)` | `"Invalid UUID"` |

---

## Subpath Imports

Import only the slice you need for minimal bundle overhead:

```ts
import { emailRegex, isValid, createPasswordRegex } from "regkit";
import { patterns, emailRegex, ipv4Regex } from "regkit/patterns";
import { e164PhoneRegex, phoneByCountry, getPhoneRegex } from "regkit/phone";
import { iranMobileRegex, iranPostalCodeRegex, jalaliDateRegex } from "regkit/iran";
import { match, validate } from "regkit/mongoose";
import { createPasswordRegex, createUsernameRegex, createLengthRegex } from "regkit/builders";
```

---

## Security (ReDoS Protection)

Regular Expression Denial of Service (ReDoS) occurs when a regex enters catastrophic exponential backtracking on crafted invalid input. `regkit` prevents this by design:

- No nested quantifiers (such as `(a+)+`) or ambiguous overlapping alternations.
- Strict start/end anchoring (`^...$`) and RFC-aligned length bounds (`emailRegex`, `domainRegex`, `ipv6Regex`, `usernameRegex`).
- Fixed-length, prefix-disjoint expressions for every single country phone pattern.
- Independent linear-scan lookaheads in password patterns and `createPasswordRegex`.
- Automated stress testing in `tests/redos.test.ts` that runs every core pattern, every country phone regex, and every builder output against 50,000-character adversarial inputs and asserts each completes in under 50 ms.

---

## Contributing

Contributions, bug reports, and country numbering-plan updates are welcome!

1. Fork the repository and create a feature branch.
2. Run `npm install`, `npm run typecheck`, `npm test`, and `npm run build`.
3. Open a pull request describing your change and test coverage.

## License

[MIT](./LICENSE) © 2026 MohammadMehdiSadeghi
