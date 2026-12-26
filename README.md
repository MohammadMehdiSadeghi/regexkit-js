<a id="readme-top"></a>

<div align="center">

# regexkit-js

**Zero-dependency, ReDoS-safe, internationally ready regex and validation library for TypeScript and JavaScript.**

[![npm version](https://img.shields.io/npm/v/regexkit-js.svg)](https://www.npmjs.com/package/regexkit-js)
[![zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](https://www.npmjs.com/package/regexkit-js)
[![ReDoS safe](https://img.shields.io/badge/ReDoS-safe-blue.svg)](#en-security)
[![236 countries](https://img.shields.io/badge/countries-236-4F46E5.svg)](#en-phone-arch)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6.svg)](https://www.typescriptlang.org/)
[![MIT License](https://img.shields.io/badge/license-MIT-yellow.svg)](./LICENSE)

<br />

**English:** [Quick Start](#en-quick-start) · [Full Technical Reference](#en-reference) · [Security & ReDoS](#en-security)  
**فارسی:** [راهنمای فارسی (شروع سریع)](#fa-quick-start) · [مرجع کامل و تخصصی](#fa-reference) · [امنیت و ReDoS](#fa-security)

</div>

---

<a id="english-docs"></a>

# English Documentation

`regexkit-js` gives you one clean, zero-dependency toolbox for everyday validation — usable either as raw anchored `RegExp` patterns anywhere or through smart helpers with automatic digit/separator normalization, real checksum algorithms, dynamic regex builders, and Mongoose schema adapters.

<a id="en-quick-start"></a>

## Part 1 — Quick Start & Everyday Use

Everything you need to start validating in under a minute.

### Highlights

- **Dual Usage Modes** — Raw `RegExp` patterns (`.test()`, Express, React, Mongoose) or smart helpers (`isValid`, `builders`, `regexkit-js/mongoose`).
- **236 Countries & Territories** — Strict ITU-T E.164, flexible international matching, and per-country phone regexes with full VS Code autocomplete and country-name tooltips.
- **Real Checksum Validation** — Luhn (`creditCard`, `iranBankCard`), streaming ISO 7064 Mod 97-10 (`iban`, `iranSheba`), and Iranian national ID mod-11 (`iranNationalCode`).
- **Digit & Separator Normalization** — Auto-converts Persian (`۰-۹`) and Arabic-Indic (`٠-٩`) digits and strips spaces, `-`, `.`, `(`, `)`.
- **Strictly ReDoS-Safe** — All patterns, country phone regexes, and builder outputs are anchored (`^...$`) and stress-tested against 50,000-character adversarial inputs (`<= 1.1 ms`).
- **Zero Runtime Dependencies** — Dual ESM (`.mjs`) / CJS (`.cjs`) build with TypeScript declarations (`.d.ts` / `.d.cts`), `"sideEffects": false`, and subpath exports (`65.8 kB` packed).
- **Clear English Defaults** — Every error message defaults to concise English and accepts an optional custom override.

### Installation

Requires `Node.js >= 18.0.0` (also works in browsers, Deno, Bun, and edge runtimes — zero Node-only APIs).

```bash
npm install regexkit-js
```

```bash
pnpm add regexkit-js
```

```bash
yarn add regexkit-js
```

### Mode 1: Raw Regex (Universal Usage)

Import any pattern as a standard JavaScript `RegExp` and use it anywhere:

```ts
import { emailRegex, e164PhoneRegex, patterns, phoneByCountry } from "regexkit-js";
import mongoose from "mongoose";

// Plain JavaScript / TypeScript
emailRegex.test("user@example.com"); // true
patterns.email.test("user@example.com"); // true (same RegExp reference)
e164PhoneRegex.test("+14155552671"); // true
phoneByCountry.IR.test("09123456789"); // true
phoneByCountry.US.test("+14155552671"); // true

// Direct use in Mongoose
const userSchema = new mongoose.Schema({
  email: { type: String, match: [emailRegex, "Invalid email address"] },
  phone: { type: String, match: [e164PhoneRegex, "Invalid phone number"] },
});

// Direct use in Express / React forms
function validateSignup(body: { email: string; phone: string }) {
  if (!emailRegex.test(body.email)) return "Invalid email address";
  if (!e164PhoneRegex.test(body.phone)) return "Invalid phone number";
  return null;
}
```

### Mode 2: Smart Helpers, Builders & Mongoose Adapters

Use normalized boolean validators, algorithmic checksums, dynamic regex builders, and concise Mongoose schema helpers:

```ts
import { isValid, getPhoneRegex, createPasswordRegex, toEnglishDigits } from "regexkit-js";
import { match, validate } from "regexkit-js/mongoose";
import mongoose from "mongoose";

// Global & country-specific phone validation (auto-normalizes digits & separators)
isValid.phone("+44 7911 123456"); // true (global E.164 / international)
isValid.phone("09123456789", "IR"); // true
isValid.phone("۰۹۱۲-۳۴۵-۶۷۸۹", "IR"); // true (Persian/Arabic digits + hyphens)
isValid.phone("(415) 555-2671", "US"); // true (strips separators)
getPhoneRegex("DE").test("+4915123456789"); // true

// Algorithmic checksum verification
isValid.creditCard("4532-0151-1283-0366"); // true (Luhn)
isValid.iban("DE89 3704 0044 0532 0130 00"); // true (ISO 7064 Mod 97-10)
isValid.iranNationalCode("0084575948"); // true (mod-11 checksum)
isValid.iranBankCard("6037-9918-9999-9993"); // true (16 digits + Luhn)

// Dynamic password regex builder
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
toEnglishDigits("۰۹۱۲٣٤٥۶۷۸۹"); // "09123456789"

// Clean Mongoose schemas (English defaults + optional custom overrides)
const userSchema = new mongoose.Schema({
  email: { type: String, match: match.email() }, // "Invalid email address"
  password: { type: String, match: match.strongPassword("Password is too weak") },
  phone: { type: String, validate: validate.phone("GB") }, // "Invalid phone number"
  card: { type: String, validate: validate.creditCard() }, // "Invalid credit card number"
  iban: { type: String, validate: validate.iban() }, // "Invalid IBAN"
});
```

### Everyday Cheat Sheet

| Need | Raw Regex | Smart Helper | Example |
| :--- | :--- | :--- | :--- |
| Email | `emailRegex` | `isValid.email(v)` | `"user@example.com"` |
| Global Phone (E.164) | `e164PhoneRegex` | `isValid.phone(v)` | `"+14155552671"` |
| Country Phone | `phoneByCountry.IR` | `isValid.phone(v, "IR")` | `"۰۹۱۲-۳۴۵-۶۷۸۹"` |
| Strong Password | `strongPasswordRegex` | `isValid.strongPassword(v)` | `"Str0ng!Pass"` |
| URL (HTTP/HTTPS) | `urlRegex` | `isValid.url(v)` | `"https://example.com"` |
| UUID (v1–v5) | `uuidRegex` | `isValid.uuid(v)` | `"550e8400-e29b-41d4-a716-446655440000"` |
| Credit Card (Luhn) | `creditCardRegex` | `isValid.creditCard(v)` | `"4532-0151-1283-0366"` |
| IBAN (Mod 97-10) | `ibanRegex` | `isValid.iban(v)` | `"DE89 3704 0044 0532 0130 00"` |
| Iranian National ID | `iranNationalCodeRegex` | `isValid.iranNationalCode(v)` | `"0084575948"` |
| MongoDB ObjectId | `mongoObjectIdRegex` | `isValid.mongoObjectId(v)` | `"507f1f77bcf86cd799439011"` |

---

<a id="en-reference"></a>

## Part 2 — Complete Technical Reference

Deep API details, algorithmic behavior, subpath imports, IntelliSense support, and security guarantees.

Every regex below is exported both individually (e.g., `emailRegex`) and grouped under `patterns` (e.g., `patterns.email`), referencing the exact same `RegExp` instance. All validation regexes are strictly anchored with `^` and `$`.

### 1. General & Authentication Patterns

| Export | `patterns.*` | Validation Rules | Valid Example | Invalid Example |
| :--- | :--- | :--- | :--- | :--- |
| `emailRegex` | `patterns.email` | RFC-aligned; max 254 total, max 64 local; no edge or consecutive dots; valid domain & TLD (incl. punycode) | `"first.last+tag@sub.co.uk"` | `"a..b@example.com"` |
| `usernameRegex` | `patterns.username` | 3–20 chars; ASCII letters, digits, `_`, `.`; no leading/trailing `_` or `.`, no `..` | `"john_doe.1"` | `".john"`, `"a..b"` |
| `strongPasswordRegex` | `patterns.strongPassword` | Min 8 chars; ≥1 uppercase, ≥1 lowercase, ≥1 digit, ≥1 non-whitespace symbol | `"Str0ng!Pass"` | `"Password1"`, `"Passw0rd "` |
| `mediumPasswordRegex` | `patterns.mediumPassword` | Min 8 chars; ≥1 ASCII letter and ≥1 digit | `"Password1"` | `"onlyletters"` |
| `slugRegex` | `patterns.slug` | Lowercase kebab-case (`a-z`, `0-9`, single `-` separators) | `"my-blog-post-1"` | `"My-Post"`, `"a--b"` |
| `uuidRegex` | `patterns.uuid` | UUID v1–v5, case-insensitive, RFC 4122 variant bits | `"550e8400-e29b-41d4-a716-446655440000"` | `"not-a-uuid"` |
| `jwtRegex` | `patterns.jwt` | 3 non-empty Base64URL segments separated by `.` | `"hdr.payload.sig_1"` | `"a.b."`, `"a.b.c+d"` |

### 2. Web, Network & Tech Patterns

| Export | `patterns.*` | Validation Rules | Valid Example | Invalid Example |
| :--- | :--- | :--- | :--- | :--- |
| `urlRegex` | `patterns.url` | `http://` or `https://`; domain (hostname ≤253 chars), `localhost`, or IPv4; optional port `1–65535`, path, query, hash; rejects `user@host` phishing URLs | `"https://example.com:8080/a?x=1"` | `"https://a.com@evil.com"` |
| `domainRegex` | `patterns.domain` | FQDN (RFC 1035), max 253 total, max 63 per label, supports punycode TLDs | `"sub.example.co.uk"` | `"localhost"`, `"-bad.com"` |
| `ipv4Regex` | `patterns.ipv4` | Strict `0–255` octets, no leading zeros (`01` rejected) | `"192.168.1.1"` | `"256.0.0.1"`, `"01.02.03.04"` |
| `ipv6Regex` | `patterns.ipv6` | RFC 4291 full, compressed (`::`), loopback (`::1`), and IPv4-mapped/embedded (2–45 chars) | `"2001:db8::8a2e:370:7334"` | `"2001::db8::1"` |
| `macAddressRegex` | `patterns.macAddress` | 6 hex byte pairs using consistent `:` or `-` separators (mixing disallowed) | `"00:1A:2B:3C:4D:5E"` | `"00:1A-2B:3C:4D:5E"` |
| `hexColorRegex` | `patterns.hexColor` | `#` prefix followed by 3, 4, 6, or 8 hex digits | `"#1a2b3cff"` | `"fff"`, `"#12345"` |
| `mongoObjectIdRegex` | `patterns.mongoObjectId` | 24 hexadecimal characters (case-insensitive) | `"507f1f77bcf86cd799439011"` | `"507f1f77bcf8"` |
| `semverRegex` | `patterns.semver` | SemVer 2.0.0 without leading zeros, optional prerelease & build metadata | `"2.1.3-beta.1+build.12"` | `"01.0.0"`, `"1.0"` |

### 3. Numbers, Dates & Finance Patterns

| Export | `patterns.*` | Validation Rules | Valid Example | Invalid Example |
| :--- | :--- | :--- | :--- | :--- |
| `integerRegex` | `patterns.integer` | Signed or unsigned integer (`+`/`-` optional) | `"-42"`, `"+7"` | `"3.14"` |
| `positiveIntegerRegex` | `patterns.positiveInteger` | Non-negative integer (`0` and positive digits only) | `"0"`, `"42"` | `"-1"` |
| `decimalRegex` | `patterns.decimal` | Signed/unsigned integer, decimal, or leading-dot decimal | `"3.14"`, `"-.5"` | `"1."`, `"."` |
| `isoDateRegex` | `patterns.isoDate` | Format `YYYY-MM-DD` (months `01–12`, days `01–31`)* | `"2026-12-26"` | `"2026-13-01"` |
| `time24hRegex` | `patterns.time24h` | `HH:MM` or `HH:MM:SS` (`00:00–23:59:59`) | `"23:59:00"` | `"24:00"` |
| `creditCardRegex` | `patterns.creditCard` | 13–19 contiguous digits base format (use `isValid.creditCard` for Luhn) | `"4532015112830366"` | `"453201"` |
| `ibanRegex` | `patterns.iban` | ISO 13616 uppercase: 2 letters + 2 check digits + 11–30 alphanumeric BBAN | `"DE89370400440532013000"` | `"de89370400440532013000"` |

### 4. Text & Characters Patterns

| Export | `patterns.*` | Validation Rules | Valid Example | Invalid Example |
| :--- | :--- | :--- | :--- | :--- |
| `englishOnlyRegex` | `patterns.englishOnly` | ASCII letters and spaces only (at least 1 letter required) | `"Hello World"` | `"   "`, `"Hi 1"` |
| `alphaNumericRegex` | `patterns.alphaNumeric` | ASCII letters and digits only | `"abc123XYZ"` | `"abc-123"` |
| `noWhitespaceRegex` | `patterns.noWhitespace` | Non-empty string with zero whitespace characters | `"token-value"` | `"has space"` |
| `persianTextRegex` | `patterns.persianText` | Persian letters, spaces, and ZWNJ (`\u200C`); rejects digits & Latin (at least 1 letter required) | `"سلام دنیا"` | `"سلام ۱۲۳"`, `"   "` |
| `persianAndNumbersRegex` | `patterns.persianAndNumbers` | Persian letters, spaces, ZWNJ, and Persian/English digits (at least 1 letter or digit required) | `"تهران ۱۴۰۵"` | `"Hello 1"`, `"   "` |

### 5. Regional Patterns (`regexkit-js/iran`)

| Export | `patterns.*` | Validation Rules | Valid Example | Invalid Example |
| :--- | :--- | :--- | :--- | :--- |
| `iranMobileRegex` | `patterns.iranMobile` | `+989...`, `00989...`, `989...`, `09...`, or `9...` (compatible with `phoneByCountry.IR`) | `"09123456789"`, `"+989123456789"` | `"02188776655"` |
| `iranLandlineRegex` | `patterns.iranLandline` | 11-digit landline with area code `01–08` (local or international) | `"02188776655"`, `"+982188776655"` | `"09123456789"` |
| `iranNationalCodeRegex` | `patterns.iranNationalCode` | 10 contiguous digits format (use `isValid.iranNationalCode` for checksum) | `"0084575948"` | `"12345"` |
| `iranPostalCodeRegex` | `patterns.iranPostalCode` | Official Iran Post rule: no 4 identical leading digits, no `0`/`2` in pos 1–4, no `0`/`2`/`5` in pos 5, no `2` in pos 6–10 | `"1417466191"` | `"1111111111"`, `"1417566191"` |
| `iranShebaRegex` | `patterns.iranSheba` | Uppercase `IR` + 24 digits (use `isValid.iranSheba` for Mod 97-10) | `"IR820540102680020817909002"` | `"DE89370400440532013000"` |
| `iranBankCardRegex` | `patterns.iranBankCard` | 16 contiguous digits format (use `isValid.iranBankCard` for Luhn) | `"6037991899999993"` | `"603799"` |
| `jalaliDateRegex` | `patterns.jalaliDate` | `YYYY/MM/DD`; 31 days for `01–06`, 30 days for `07–12`* | `"1405/06/31"` | `"1405/07/31"` |

<a id="en-phone-arch"></a>

### 6. Global Phone Registry (`regexkit-js/phone` — 236 Countries & Territories)

| Export | Type / Signature | Description |
| :--- | :--- | :--- |
| `e164PhoneRegex` | `RegExp` | Strict ITU-T E.164: `+` followed by 7–15 digits, cannot start with `+0` |
| `internationalPhoneRegex` | `RegExp` | Flexible international with optional `+` or `00`, spaces/hyphens/dots/parentheses, bounded to 7–15 digits |
| `phoneByCountry` | `PhoneByCountryMap` | Typed map of 236 ISO 3166-1 alpha-2 codes to anchored `RegExp` with per-country JSDoc tooltips (`Iran (+98)`, `Germany (+49)`, etc.) |
| `countriesPhoneData` | `Record<CountryCode, CountryPhoneData>` | Metadata registry containing `{ code, name, dialCode, pattern }` |
| `getPhoneRegex(countryCode)` | `(code: CountryCode) => RegExp` | Case-insensitive runtime lookup; uses `hasOwnProperty` and throws `Error("Unsupported country code: ...")` for invalid codes |

**Real-world numbering details handled:**
- **NANP (`+1`)**: Validates `[2-9]\d{2}[2-9]\d{6}` for `US`/`CA` and exact assigned area codes for Caribbean/Pacific NANP countries and territories (`JM`, `PR`, `DO`, `TT`, `BB`, `BS`, `BM`, etc.).
- **Special trunk & format rules**: `IT` preserves leading `0` on landlines after `+39`; `RU`/`KZ` use trunk `8`; `HU` uses trunk `06`; `BY` uses trunk `80`; `CI` follows the 10-digit numbering plan; `BJ` supports both 10-digit `01` and legacy 8-digit formats.
- **Iran compatibility**: `phoneByCountry.IR` accepts both Iranian mobile (`09...`, `+989...`, `00989...`, `989...`, `9...`) and landline (`021...`, `+9821...`) numbers; `iranMobileRegex` matches mobile numbers only.
- **Local overlap note**: Without an international dial code, a local string can match more than one country's numbering plan (for example, `09123456789` matches both Iran's mobile plan and the UK's 11-digit `09` range). With `+989123456789`, `phoneByCountry.GB` properly returns `false`.

### 7. Sanitizers, Checksums & `isValid` Matrix

| Helper | Signature | Behavior |
| :--- | :--- | :--- |
| `toEnglishDigits` | `(input: string) => string` | Converts Persian (`۰-۹`) and Arabic-Indic (`٠-٩`) digits to ASCII `0-9` |
| `stripSeparators` | `(input: string) => string` | Removes whitespace, `-`, `.`, `(`, and `)` |

`isValid` exposes **37** boolean methods that safely return `false` for non-string inputs at runtime:

| Method(s) | Auto Digit Convert | Strip Separators | Uppercase | Algorithmic Check |
| :--- | :---: | :---: | :---: | :--- |
| `isValid.phone(value, countryCode?)` | Yes | Yes | — | Country regex or global E.164 / compact international |
| `isValid.creditCard(card)` | Yes | Yes | — | 13–19 digits + Luhn (rejects all-zero strings) |
| `isValid.iranBankCard(card)` | Yes | Yes | — | 16 digits + Luhn (rejects all-zero strings) |
| `isValid.iban(iban)` | Yes | Yes | Yes | ISO 13616 + streaming ISO 7064 Mod 97-10 (no `BigInt`) |
| `isValid.iranSheba(value)` | Yes | Yes | Yes | `IR` + 24 digits + streaming ISO 7064 Mod 97-10 |
| `isValid.iranNationalCode(code)` | Yes | Yes | — | 10-digit mod-11 checksum + rejects repeated digits (`1111111111`) |
| `isValid.iranMobile` / `iranLandline` / `iranPostalCode` | Yes | Yes | — | Corresponding Iran regional regex |
| Remaining 28 methods (`email`, `url`, `uuid`, `semver`, etc.) | Raw | Raw | — | Exact anchored pattern match (leading/trailing spaces rejected) |

### 8. Dynamic Regex Builders (`regexkit-js/builders`)

All builders return anchored, linear-time `RegExp` objects and throw descriptive English `RangeError`s on invalid bounds.

| Function | Options & Defaults |
| :--- | :--- |
| `createPasswordRegex(options?)` | `{ min = 8, max?, uppercase = true, lowercase = true, number = true, symbol = true }` |
| `createUsernameRegex(options?)` | `{ min = 3, max = 20, allowDots = true, allowUnderscore = true, allowHyphen = false }` (alphanumeric edges, no `..`) |
| `createLengthRegex(min, max?)` | Matches any character including newlines (`[\s\S]`) |

| Invalid Input | Thrown Error (`RangeError`) |
| :--- | :--- |
| Negative or non-integer `min` (`password`/`length`) | `"Minimum length must be a non-negative integer"` |
| `min < 1` or non-integer (`username`) | `"Minimum length must be a positive integer"` |
| Negative/non-integer `max` (`password`/`length`) or `< 1` (`username`) | `"Maximum length must be a non-negative/positive integer"` |
| `max < min` | `"Maximum length must be greater than or equal to minimum length"` |

### 9. Mongoose Adapters (`regexkit-js/mongoose`)

All `match.*` helpers (**37**) return `[RegExp, string]` and all `validate.*` helpers (**11**) return `{ validator: (value: string) => boolean; message: string }`. Pass an optional `message` string to override any default. Invalid country codes passed to `match.phone(code)` or `validate.phone(code)` throw immediately at schema definition time.

#### `match.*` (37 methods)

| Method | Default English Message | Method | Default English Message |
| :--- | :--- | :--- | :--- |
| `match.phone(cc?, msg?)` | `"Invalid phone number"` | `match.positiveInteger(msg?)` | `"Invalid non-negative integer"` |
| `match.e164Phone(msg?)` | `"Invalid E.164 phone number"` | `match.decimal(msg?)` | `"Invalid decimal number"` |
| `match.internationalPhone(msg?)` | `"Invalid international phone number"` | `match.isoDate(msg?)` | `"Invalid ISO date"` |
| `match.email(msg?)` | `"Invalid email address"` | `match.time24h(msg?)` | `"Invalid 24-hour time"` |
| `match.username(msg?)` | `"Invalid username"` | `match.creditCard(msg?)` | `"Invalid credit card number"` |
| `match.strongPassword(msg?)` | `"Password does not meet security requirements"` | `match.iban(msg?)` | `"Invalid IBAN"` |
| `match.mediumPassword(msg?)` | `"Password must be at least 8 characters and include a letter and a number"` | `match.englishOnly(msg?)` | `"Only English letters and spaces are allowed"` |
| `match.slug(msg?)` | `"Invalid slug"` | `match.alphaNumeric(msg?)` | `"Only English letters and numbers are allowed"` |
| `match.uuid(msg?)` | `"Invalid UUID"` | `match.noWhitespace(msg?)` | `"Whitespace is not allowed"` |
| `match.jwt(msg?)` | `"Invalid JWT token"` | `match.persianText(msg?)` | `"Only Persian letters and spaces are allowed"` |
| `match.url(msg?)` | `"Invalid URL"` | `match.persianAndNumbers(msg?)` | `"Only Persian letters, spaces, and digits are allowed"` |
| `match.domain(msg?)` | `"Invalid domain name"` | `match.iranMobile(msg?)` | `"Invalid Iranian mobile number"` |
| `match.ipv4(msg?)` | `"Invalid IPv4 address"` | `match.iranLandline(msg?)` | `"Invalid Iranian landline number"` |
| `match.ipv6(msg?)` | `"Invalid IPv6 address"` | `match.iranNationalCode(msg?)` | `"Invalid Iranian national code"` |
| `match.macAddress(msg?)` | `"Invalid MAC address"` | `match.iranPostalCode(msg?)` | `"Invalid Iranian postal code"` |
| `match.hexColor(msg?)` | `"Invalid hex color"` | `match.iranSheba(msg?)` | `"Invalid Iranian SHEBA number"` |
| `match.mongoObjectId(msg?)` | `"Invalid MongoDB ObjectId"` | `match.iranBankCard(msg?)` | `"Invalid Iranian bank card number"` |
| `match.semver(msg?)` | `"Invalid semantic version"` | `match.jalaliDate(msg?)` | `"Invalid Jalali date"` |
| `match.integer(msg?)` | `"Invalid integer"` | | |

#### `validate.*` (11 methods)

| Method | Default English Message | Method | Default English Message |
| :--- | :--- | :--- | :--- |
| `validate.phone(cc?, msg?)` | `"Invalid phone number"` | `validate.iranPostalCode(msg?)` | `"Invalid Iranian postal code"` |
| `validate.creditCard(msg?)` | `"Invalid credit card number"` | `validate.iranSheba(msg?)` | `"Invalid Iranian SHEBA number"` |
| `validate.iban(msg?)` | `"Invalid IBAN"` | `validate.email(msg?)` | `"Invalid email address"` |
| `validate.iranNationalCode(msg?)` | `"Invalid Iranian national code"` | `validate.url(msg?)` | `"Invalid URL"` |
| `validate.iranBankCard(msg?)` | `"Invalid Iranian bank card number"` | `validate.uuid(msg?)` | `"Invalid UUID"` |
| `validate.iranMobile(msg?)` | `"Invalid Iranian mobile number"` | | |

### 10. Subpath Imports, Build & VS Code IntelliSense

Built with `tsup` emitting dual **ESM (`.mjs`)** and **CommonJS (`.cjs`)** bundles plus TypeScript declarations (`.d.ts` / `.d.cts`), with `"sideEffects": false` (`65.8 kB` compressed tarball / `304.5 kB` unpacked).

```ts
import { emailRegex, isValid, createPasswordRegex } from "regexkit-js";
import { patterns, emailRegex, ipv4Regex } from "regexkit-js/patterns";
import { e164PhoneRegex, phoneByCountry, getPhoneRegex } from "regexkit-js/phone";
import { iranMobileRegex, iranPostalCodeRegex, jalaliDateRegex } from "regexkit-js/iran";
import { match, validate } from "regexkit-js/mongoose";
import { createPasswordRegex, createUsernameRegex, createLengthRegex } from "regexkit-js/builders";
```

**VS Code IntelliSense out of the box:**
- Every exported pattern, validator, builder, and sanitizer ships JSDoc descriptions and `@example` blocks inside `dist/*.d.ts`.
- Hovering any `match.*` or `validate.*` method shows its exact default English error message (e.g., `(default: "Invalid email address")`).
- Hovering or pressing `Ctrl+Space` on `phoneByCountry.` lists all **236** ISO alpha-2 codes with each country's full name and ITU dial code (e.g., `Iran (+98)`).

<a id="en-security"></a>

### 11. Security (ReDoS Protection) & Scope Notes

- **Zero catastrophic backtracking**: No nested quantifiers (`(a+)+`), no ambiguous overlapping alternations, strict `^...$` anchoring, and bounded lengths (`email`: 254, `domain` & `url` host: 253, `ipv6`: 45, `username`: 20).
- **Fixed-length country patterns**: All 236 phone regexes use disjoint prefix alternations and bounded digit counts.
- **Automated stress testing**: `tests/redos.test.ts` runs every core pattern, every country phone regex, and builder outputs against 50,000-character adversarial inputs (threshold: `< 50 ms` each).

| Adversarial Input (50,000 chars) | Measured Time | Limit |
| :--- | :---: | :---: |
| `creditCardRegex` / `iranPostalCodeRegex` | `0.01 ms` | `50 ms` |
| `ipv6Regex` (50k colons) | `0.01 ms` | `50 ms` |
| `emailRegex` (50k local part) | `0.05 ms` | `50 ms` |
| `internationalPhoneRegex` (tricky separators) | `0.11 ms` | `50 ms` |
| `urlRegex` (50k domain) | `0.21 ms` | `50 ms` |
| `strongPasswordRegex` (50k missing symbol) | `0.25 ms` | `50 ms` |
| `semverRegex` (50k prerelease) | `1.10 ms` | `50 ms` |

**Honest scope notes:**
- *Calendar dates*: `isoDateRegex` validates `YYYY-MM-DD` format (`01–12` months, `01–31` days), so `"2026-02-31"` passes format check; `jalaliDateRegex` validates 31/30-day months (`01–06`/`07–12`) without leap-year Esfand 29/30 calculation.
- *Optional prefix on `internationalPhoneRegex`*: Both `internationalPhoneRegex` and `isValid.phone(value)` (without `countryCode`) allow optional `+` or `00` (so bare 7–15 digit strings starting with `1–9` match). Use `e164PhoneRegex` when a leading `+` is mandatory.
- *Format vs. existence*: `regexkit-js` validates syntax and checksums, not whether a phone number or email address is actively registered.
- *Zero runtime advisories*: `regexkit-js` has **0 runtime dependencies**. Any `npm audit` notices come solely from `devDependencies` (`vitest` / `esbuild` toolchain) and are never shipped in `dist/` or installed by consumers.

### Contributing & License

Contributions, bug reports, and country numbering-plan updates are welcome! Run `npm install`, `npm run typecheck`, `npm test`, `npm run build`, and `npm pack --dry-run` before opening a Pull Request.

[MIT](./LICENSE) © 2026 MohammadMehdiSadeghi

[↑ Back to top](#readme-top)

---

<a id="persian-docs"></a>

<div dir="rtl">

# مستندات فارسی (Persian Documentation)

[↑ بازگشت به بالا](#readme-top) · [English Documentation](#english-docs)

`regexkit-js` یک کتابخانه **سبک، بدون هیچ وابستگی (Zero-Dependency)، ضد ReDoS و آماده برای پروژه‌های بین‌المللی** در TypeScript و JavaScript است که هم به صورت **رجکس خام استاندارد** و هم با **هلپرهای هوشمند، چک‌سام واقعی، سازنده داینامیک رجکس و آداپتور Mongoose** کار می‌کند.

<a id="fa-quick-start"></a>

## بخش اول — شروع سریع و استفاده روزمره (عمومی و کارراه‌انداز)

هر چیزی که برای شروع سریع در کمتر از یک دقیقه لازم داری.

### ویژگی‌های کلیدی

- **دو روش استفاده:** هم رجکس خام `RegExp` (در JS، Express، React، Mongoose) و هم هلپرهای هوشمند (`isValid`، `builders` و `regexkit-js/mongoose`).
- **پشتیبانی از ۲۳۶ کشور و قلمرو:** استاندارد دقیق ITU-T E.164، فرمت بین‌المللی منعطف، و رجکس اختصاصی هر کشور با autocomplete کامل و نمایش نام کشور و پیش‌شماره در هاور VS Code.
- **اعتبارسنجی الگوریتمی واقعی:** Luhn (`creditCard` و `iranBankCard`)، ISO 7064 Mod 97-10 (`iban` و `iranSheba`) و چک‌سام کد ملی ایران (`iranNationalCode`).
- **نرمال‌سازی خودکار ورودی فارسی و عربی:** تبدیل ارقام فارسی (`۰-۹`) و عربی (`٠-٩`) به انگلیسی و حذف فاصله، خط تیره، نقطه و پرانتز.
- **ضد ReDoS و سریع:** تمام الگوها با `^...$` قفل شده‌اند و روی ورودی‌های ۵۰٬۰۰۰ کاراکتری تست استرس شده‌اند (همه زیر `1.1 ms`).
- **صفر وابستگی و Tree-Shakable:** بیلد دوگانه ESM (`.mjs`) و CJS (`.cjs`) همراه با تایپ کامل (`.d.ts` / `.d.cts`) و حجم بسته `65.8 kB`.
- **پیام‌های خطای انگلیسی استاندارد:** تمام پیام‌های پیش‌فرض کوتاه و حرفه‌ای هستند و با آرگومان اختیاری `message` قابل تغییر به فارسی یا هر متن دلخواهند.

### نصب

نیازمند `Node.js >= 18.0.0` (در مرورگر، Deno، Bun و edge runtimeها هم کاملاً بدون مشکل کار می‌کند).

```bash
npm install regexkit-js
# یا
pnpm add regexkit-js
# یا
yarn add regexkit-js
```

### روش اول: استفاده خام از رجکس (مناسب هر فریم‌ورک)

```ts
import { emailRegex, e164PhoneRegex, patterns, phoneByCountry } from "regexkit-js";
import mongoose from "mongoose";

// JavaScript / TypeScript ساده
emailRegex.test("user@example.com"); // true
patterns.email.test("user@example.com"); // true
e164PhoneRegex.test("+14155552671"); // true
phoneByCountry.IR.test("09123456789"); // true
phoneByCountry.IR.test("+989123456789"); // true

// استفاده مستقیم در Mongoose
const userSchema = new mongoose.Schema({
  email: { type: String, match: [emailRegex, "Invalid email address"] },
  phone: { type: String, match: [e164PhoneRegex, "Invalid phone number"] },
});

// استفاده مستقیم در Express یا فرم‌های React
function validateSignup(body: { email: string; phone: string }) {
  if (!emailRegex.test(body.email)) return "Invalid email address";
  if (!e164PhoneRegex.test(body.phone)) return "Invalid phone number";
  return null;
}
```

### روش دوم: هلپرهای هوشمند، سازنده‌ها و آداپتور Mongoose

```ts
import { isValid, getPhoneRegex, createPasswordRegex, toEnglishDigits } from "regexkit-js";
import { match, validate } from "regexkit-js/mongoose";
import mongoose from "mongoose";

// اعتبارسنجی تلفن با تبدیل خودکار ارقام فارسی/عربی و حذف جداکننده
isValid.phone("+44 7911 123456"); // true (بین‌المللی)
isValid.phone("۰۹۱۲-۳۴۵-۶۷۸۹", "IR"); // true (ارقام فارسی + خط تیره)
isValid.phone("(415) 555-2671", "US"); // true
getPhoneRegex("DE").test("+4915123456789"); // true

// چک‌سام‌های الگوریتمی واقعی
isValid.creditCard("4532-0151-1283-0366"); // true (Luhn)
isValid.iban("DE89 3704 0044 0532 0130 00"); // true (ISO 7064 Mod 97-10)
isValid.iranNationalCode("0084575948"); // true (کد ملی ایران)
isValid.iranBankCard("6037-9918-9999-9993"); // true (کارت ۱۶ رقمی + Luhn)

// ساخت داینامیک رجکس پسورد
const customPassword = createPasswordRegex({
  min: 8,
  max: 32,
  uppercase: true,
  lowercase: true,
  number: true,
  symbol: false,
});
customPassword.test("Passw0rd"); // true

// تبدیل ارقام فارسی و عربی
toEnglishDigits("۰۹۱۲٣٤٥۶۷۸۹"); // "09123456789"

// اسکیمای تمیز Mongoose (پیام انگلیسی پیش‌فرض یا پیام فارسی دلخواه)
const userSchema = new mongoose.Schema({
  email: { type: String, match: match.email() }, // "Invalid email address"
  password: { type: String, match: match.strongPassword("رمز عبور ضعیف است") },
  phone: { type: String, validate: validate.phone("IR") },
  card: { type: String, validate: validate.creditCard() },
  iban: { type: String, validate: validate.iban() },
});
```

### تقلب سریع (پرکاربردترین موارد)

| نیاز | رجکس خام | هلپر هوشمند | نمونه معتبر |
| :--- | :--- | :--- | :--- |
| ایمیل | `emailRegex` | `isValid.email(v)` | `"user@example.com"` |
| تلفن بین‌المللی E.164 | `e164PhoneRegex` | `isValid.phone(v)` | `"+14155552671"` |
| موبایل/ثابت کشور خاص | `phoneByCountry.IR` | `isValid.phone(v, "IR")` | `"۰۹۱۲-۳۴۵-۶۷۸۹"` |
| پسورد قوی | `strongPasswordRegex` | `isValid.strongPassword(v)` | `"Str0ng!Pass"` |
| آدرس سایت (URL) | `urlRegex` | `isValid.url(v)` | `"https://example.com"` |
| شماره کارت (Luhn) | `creditCardRegex` | `isValid.creditCard(v)` | `"4532-0151-1283-0366"` |
| IBAN / شبا | `ibanRegex` | `isValid.iban(v)` | `"IR820540102680020817909002"` |
| کد ملی ایران | `iranNationalCodeRegex` | `isValid.iranNationalCode(v)` | `"0084575948"` |
| کد پستی ایران | `iranPostalCodeRegex` | `isValid.iranPostalCode(v)` | `"1417466191"` |
| تاریخ جلالی | `jalaliDateRegex` | `isValid.jalaliDate(v)` | `"1405/10/05"` |

---

<a id="fa-reference"></a>

## بخش دوم — مرجع کامل و تخصصی

جزئیات دقیق تمام ۳۶ الگو، معماری تلفن‌های ۲۳۶ کشور، الگوریتم‌های چک‌سام، سازنده‌ها، Mongoose، ایمپورت‌های سبک، IntelliSense و امنیت.

### ۱. تمام دسته‌های الگو (۳۶ الگوی قفل‌شده با `^` و `$`)

| دسته | الگوها |
| :--- | :--- |
| **عمومی و احراز هویت** | `emailRegex`, `usernameRegex`, `strongPasswordRegex`, `mediumPasswordRegex`, `slugRegex`, `uuidRegex`, `jwtRegex` |
| **تلفن جهانی** | `e164PhoneRegex`, `internationalPhoneRegex` (+ ۲۳۶ کشور در `phoneByCountry` و `countriesPhoneData`) |
| **وب، شبکه و فنی** | `urlRegex`, `domainRegex`, `ipv4Regex`, `ipv6Regex`, `macAddressRegex`, `hexColorRegex`, `mongoObjectIdRegex`, `semverRegex` |
| **اعداد، تاریخ و مالی** | `integerRegex`, `positiveIntegerRegex`, `decimalRegex`, `isoDateRegex`, `time24hRegex`, `creditCardRegex`, `ibanRegex` |
| **متن و کاراکترها** | `englishOnlyRegex`, `alphaNumericRegex`, `noWhitespaceRegex`, `persianTextRegex`, `persianAndNumbersRegex` |
| **الگوهای ایران (`regexkit-js/iran`)** | `iranMobileRegex`, `iranLandlineRegex`, `iranNationalCodeRegex`, `iranPostalCodeRegex`, `iranShebaRegex`, `iranBankCardRegex`, `jalaliDateRegex` |

**نکات دقیق الگوها:**
- `englishOnlyRegex`، `persianTextRegex` و `persianAndNumbersRegex` رشته‌های فقط فاصله (`"   "`) یا فقط نیم‌فاصله (`"\u200C"`) را رد می‌کنند.
- `urlRegex` طول hostname را به ۲۵۳ کاراکتر محدود می‌کند و URLهای فیشینگ مثل `https://google.com@evil.com` را رد می‌کند.
- `iranMobileRegex` تمام پیشوندهای `+989`، `00989`، `989`، `09` و `9` را می‌پذیرد و با `phoneByCountry.IR` سازگار است (`phoneByCountry.IR` علاوه بر موبایل، خط ثابت `021...` و `+9821...` را هم می‌پذیرد).
- `iranPostalCodeRegex` قانون رسمی پست ایران را اعمال می‌کند: بدون ۴ رقم یکسان اول، بدون `0` و `2` در ارقام ۱–۴، بدون `0`/`2`/`5` در رقم ۵، و بدون `2` در ارقام ۶–۱۰.

### ۲. توابع پاک‌سازی و چک‌سام‌های الگوریتمی

- `toEnglishDigits(input)`: تبدیل ارقام فارسی و عربی به انگلیسی.
- `stripSeparators(input)`: حذف فاصله، خط تیره (`-`)، نقطه (`.`) و پرانتزها.
- **`passesLuhn`** (در `isValid.creditCard` و `isValid.iranBankCard`): محاسبه Luhn همراه با رد کردن رشته تمام‌صفر (`0000-0000-0000-0000`).
- **`passesIbanMod97`** (در `isValid.iban` و `isValid.iranSheba`): پیاده‌سازی جریانی ISO 7064 Mod 97-10 بدون نیاز به `BigInt`.
- **`passesIranNationalCode`** (در `isValid.iranNationalCode`): چک‌سام ۱۰ رقمی mod-11 همراه با رد ارقام تکراری مثل `1111111111`.
- همه متدهای `isValid` در برابر ورودی‌های غیررشته‌ای در JS (مثل `null`، `undefined` یا عدد) کرش نمی‌کنند و `false` برمی‌گردانند.

### ۳. سازنده‌های داینامیک (`regexkit-js/builders`)

- `createPasswordRegex({ min = 8, max?, uppercase = true, lowercase = true, number = true, symbol = true })`
- `createUsernameRegex({ min = 3, max = 20, allowDots = true, allowUnderscore = true, allowHyphen = false })` (شروع و پایان همیشه حرف/عدد انگلیسی و بدون `..`)
- `createLengthRegex(min, max?)` (پشتیبانی از متن چندخطی با `[\s\S]`)
- در صورت بازه نامعتبر (مثلاً `min < 0` یا `max < min`)، خطای `RangeError` با پیام انگلیسی واضح پرتاب می‌شود.

### ۴. آداپتورهای Mongoose (`regexkit-js/mongoose`)

- **`match.*` (۳۷ متد):** خروجی `[RegExp, message]` با پیام انگلیسی پیش‌فرض (مطابق جدول بخش انگلیسی بالا) و قابلیت جایگزینی با `message` دلخواه.
- **`validate.*` (۱۱ متد):** خروجی `{ validator, message }` شامل `phone`، `creditCard`، `iban`، `iranNationalCode`، `iranBankCard`، `iranMobile`، `iranPostalCode`، `iranSheba`، `email`، `url` و `uuid`.
- ارسال کد کشور نامعتبر به `match.phone("ZZ")` یا `validate.phone("ZZ")` همان لحظه تعریف اسکیما خطای `Unsupported country code: ZZ` می‌دهد.

### ۵. ایمپورت جزئی (Subpath Imports) و VS Code IntelliSense

```ts
import { emailRegex, isValid, createPasswordRegex } from "regexkit-js";
import { patterns, ipv4Regex } from "regexkit-js/patterns";
import { e164PhoneRegex, phoneByCountry, getPhoneRegex } from "regexkit-js/phone";
import { iranMobileRegex, iranPostalCodeRegex, jalaliDateRegex } from "regexkit-js/iran";
import { match, validate } from "regexkit-js/mongoose";
import { createPasswordRegex, createUsernameRegex, createLengthRegex } from "regexkit-js/builders";
```

- خروجی دوگانه ESM (`.mjs`) و CJS (`.cjs`) با `"sideEffects": false` و حجم بسته `65.8 kB`.
- **هاور در VS Code:** توضیحات کامل و `@example` روی همه توابع، متن دقیق پیام خطای پیش‌فرض روی تمام متدهای `match.*` و `validate.*`، و نام انگلیسی + پیش‌شماره هر ۲۳۶ کشور روی کلیدهای `phoneByCountry` (مثل `Iran (+98)`).

<a id="fa-security"></a>

### ۶. امنیت (ReDoS) و نکات مرزی

- هیچ quantifier تودرتو (مثل `(a+)+`) در پروژه وجود ندارد و تمام ۲۳۶ الگوی کشور، ۳۶ الگوی اصلی و سازنده‌ها در `tests/redos.test.ts` روی ورودی‌های ۵۰٬۰۰۰ کاراکتری بین `0.01 ms` تا `1.10 ms` اجرا می‌شوند (سقف تست: `50 ms`).
- **محدودیت‌های شفاف:** `isoDateRegex` فقط قالب `YYYY-MM-DD` را چک می‌کند (نه تقویم واقعی مثل `2026-02-31`)؛ `jalaliDateRegex` سال کبیسه اسفند ۲۹/۳۰ را محاسبه نمی‌کند؛ `internationalPhoneRegex` پیشوند `+`/`00` را اختیاری می‌گیرد (برای اجباری بودن `+` از `e164PhoneRegex` استفاده کن).
- **وضعیت `npm audit`:** خود `regexkit-js` **۰ dependency و ۰ آسیب‌پذیری زمان اجرا** دارد. هشدارهای `npm audit` فقط مربوط به `devDependencies` (ابزار تست و بیلد) هستند و داخل خروجی منتشرشده قرار نمی‌گیرند.

### مشارکت و لایسنس

برای مشارکت کافی است Pull Request باز کنی و پیش از آن `npm run typecheck`، `npm test`، `npm run build` و `npm pack --dry-run` را اجرا کنی.  
منتشرشده تحت لایسنس [MIT](./LICENSE) © 2026 MohammadMehdiSadeghi

[↑ بازگشت به بالا](#readme-top)

</div>
