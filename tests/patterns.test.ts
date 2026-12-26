import { describe, expect, it } from "vitest";
import {
  alphaNumericRegex,
  creditCardRegex,
  decimalRegex,
  domainRegex,
  emailRegex,
  englishOnlyRegex,
  hexColorRegex,
  ibanRegex,
  integerRegex,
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
  patterns,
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
} from "../src";

describe("patterns grouping and anchoring", () => {
  it("groups all individual exports under patterns", () => {
    expect(patterns.email).toBe(emailRegex);
    expect(patterns.username).toBe(usernameRegex);
    expect(patterns.strongPassword).toBe(strongPasswordRegex);
    expect(patterns.mediumPassword).toBe(mediumPasswordRegex);
    expect(patterns.slug).toBe(slugRegex);
    expect(patterns.uuid).toBe(uuidRegex);
    expect(patterns.jwt).toBe(jwtRegex);
    expect(patterns.url).toBe(urlRegex);
    expect(patterns.domain).toBe(domainRegex);
    expect(patterns.ipv4).toBe(ipv4Regex);
    expect(patterns.ipv6).toBe(ipv6Regex);
    expect(patterns.macAddress).toBe(macAddressRegex);
    expect(patterns.hexColor).toBe(hexColorRegex);
    expect(patterns.mongoObjectId).toBe(mongoObjectIdRegex);
    expect(patterns.semver).toBe(semverRegex);
    expect(patterns.integer).toBe(integerRegex);
    expect(patterns.positiveInteger).toBe(positiveIntegerRegex);
    expect(patterns.decimal).toBe(decimalRegex);
    expect(patterns.isoDate).toBe(isoDateRegex);
    expect(patterns.time24h).toBe(time24hRegex);
    expect(patterns.creditCard).toBe(creditCardRegex);
    expect(patterns.iban).toBe(ibanRegex);
    expect(patterns.englishOnly).toBe(englishOnlyRegex);
    expect(patterns.alphaNumeric).toBe(alphaNumericRegex);
    expect(patterns.noWhitespace).toBe(noWhitespaceRegex);
    expect(patterns.persianText).toBe(persianTextRegex);
    expect(patterns.persianAndNumbers).toBe(persianAndNumbersRegex);
    expect(patterns.iranMobile).toBe(iranMobileRegex);
    expect(patterns.iranLandline).toBe(iranLandlineRegex);
    expect(patterns.iranNationalCode).toBe(iranNationalCodeRegex);
    expect(patterns.iranPostalCode).toBe(iranPostalCodeRegex);
    expect(patterns.iranSheba).toBe(iranShebaRegex);
    expect(patterns.iranBankCard).toBe(iranBankCardRegex);
    expect(patterns.jalaliDate).toBe(jalaliDateRegex);
  });

  it("strictly anchors every pattern with ^ and $", () => {
    for (const [name, regex] of Object.entries(patterns)) {
      expect(regex.source.startsWith("^"), `${name} should start with ^`).toBe(true);
      expect(regex.source.endsWith("$"), `${name} should end with $`).toBe(true);
    }
  });
});

describe("general and authentication patterns", () => {
  it("validates email addresses", () => {
    expect(emailRegex.test("user@example.com")).toBe(true);
    expect(emailRegex.test("first.last+tag@sub.example.co.uk")).toBe(true);
    expect(emailRegex.test("user_123@xn--n3h.com")).toBe(true);
    expect(emailRegex.test("a@b.co")).toBe(true);

    expect(emailRegex.test("")).toBe(false);
    expect(emailRegex.test("plainaddress")).toBe(false);
    expect(emailRegex.test(".user@example.com")).toBe(false);
    expect(emailRegex.test("user.@example.com")).toBe(false);
    expect(emailRegex.test("user..name@example.com")).toBe(false);
    expect(emailRegex.test("user@-example.com")).toBe(false);
    expect(emailRegex.test("user@example-.com")).toBe(false);
    expect(emailRegex.test("user@example.c")).toBe(false);
    expect(emailRegex.test(`${"a".repeat(65)}@example.com`)).toBe(false);
    expect(emailRegex.test("user@example.com extra")).toBe(false);
  });

  it("validates usernames", () => {
    expect(usernameRegex.test("abc")).toBe(true);
    expect(usernameRegex.test("john_doe.1")).toBe(true);
    expect(usernameRegex.test("john__doe")).toBe(true);
    expect(usernameRegex.test("a".repeat(20))).toBe(true);

    expect(usernameRegex.test("ab")).toBe(false);
    expect(usernameRegex.test("a".repeat(21))).toBe(false);
    expect(usernameRegex.test(".john")).toBe(false);
    expect(usernameRegex.test("john.")).toBe(false);
    expect(usernameRegex.test("_john")).toBe(false);
    expect(usernameRegex.test("john_")).toBe(false);
    expect(usernameRegex.test("john..doe")).toBe(false);
    expect(usernameRegex.test("john-doe")).toBe(false);
    expect(usernameRegex.test("john doe")).toBe(false);
  });

  it("validates strong and medium passwords", () => {
    expect(strongPasswordRegex.test("Str0ng!Pass")).toBe(true);
    expect(strongPasswordRegex.test("A1b@cdef")).toBe(true);
    expect(strongPasswordRegex.test("Password1")).toBe(false);
    expect(strongPasswordRegex.test("password1!")).toBe(false);
    expect(strongPasswordRegex.test("PASSWORD1!")).toBe(false);
    expect(strongPasswordRegex.test("Password!")).toBe(false);
    expect(strongPasswordRegex.test("P@ss1")).toBe(false);
    expect(strongPasswordRegex.test("Passw0rd ")).toBe(false);

    expect(mediumPasswordRegex.test("Password1")).toBe(true);
    expect(mediumPasswordRegex.test("abc12345")).toBe(true);
    expect(mediumPasswordRegex.test("onlyletters")).toBe(false);
    expect(mediumPasswordRegex.test("12345678")).toBe(false);
    expect(mediumPasswordRegex.test("abc1234")).toBe(false);
  });

  it("validates slugs, UUIDs, and JWTs", () => {
    expect(slugRegex.test("my-blog-post-1")).toBe(true);
    expect(slugRegex.test("single")).toBe(true);
    expect(slugRegex.test("My-Blog-Post")).toBe(false);
    expect(slugRegex.test("-leading")).toBe(false);
    expect(slugRegex.test("trailing-")).toBe(false);
    expect(slugRegex.test("double--hyphen")).toBe(false);
    expect(slugRegex.test("under_score")).toBe(false);

    expect(uuidRegex.test("550e8400-e29b-41d4-a716-446655440000")).toBe(true);
    expect(uuidRegex.test("550E8400-E29B-41D4-A716-446655440000")).toBe(true);
    expect(uuidRegex.test("550e8400-e29b-61d4-a716-446655440000")).toBe(false);
    expect(uuidRegex.test("550e8400-e29b-41d4-0716-446655440000")).toBe(false);
    expect(uuidRegex.test("not-a-uuid")).toBe(false);

    expect(
      jwtRegex.test(
        "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjMifQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
      )
    ).toBe(true);
    expect(jwtRegex.test("two.parts")).toBe(false);
    expect(jwtRegex.test("a.b.")).toBe(false);
    expect(jwtRegex.test("a.b.c.d")).toBe(false);
    expect(jwtRegex.test("a.b.c+d")).toBe(false);
  });
});

describe("web, network, and tech patterns", () => {
  it("validates URLs and domains", () => {
    expect(urlRegex.test("https://example.com")).toBe(true);
    expect(urlRegex.test("http://www.example.com:8080/path/to/page?a=1&b=2#top")).toBe(true);
    expect(urlRegex.test("http://localhost:3000/api")).toBe(true);
    expect(urlRegex.test("http://192.168.1.1:8080/status")).toBe(true);
    expect(urlRegex.test("HTTPS://EXAMPLE.COM/")).toBe(true);
    expect(urlRegex.test("ftp://example.com")).toBe(false);
    expect(urlRegex.test("https://")).toBe(false);
    expect(urlRegex.test("https://-bad.com")).toBe(false);
    expect(urlRegex.test("https://example.com:99999")).toBe(false);
    expect(urlRegex.test("https://999.999.999.999")).toBe(false);
    expect(urlRegex.test("https://example.com/has space")).toBe(false);
    expect(urlRegex.test("https://" + "a.".repeat(130) + "com")).toBe(false);
    expect(urlRegex.test("https://google.com@evil.com")).toBe(false);

    expect(domainRegex.test("example.com")).toBe(true);
    expect(domainRegex.test("sub.example.co.uk")).toBe(true);
    expect(domainRegex.test("xn--mgba3a4f16a.xn--mgba3a4f16a")).toBe(true);
    expect(domainRegex.test("localhost")).toBe(false);
    expect(domainRegex.test("-example.com")).toBe(false);
    expect(domainRegex.test("example-.com")).toBe(false);
    expect(domainRegex.test("example..com")).toBe(false);
    expect(domainRegex.test("https://example.com")).toBe(false);
  });

  it("validates IPv4 and IPv6 addresses", () => {
    expect(ipv4Regex.test("0.0.0.0")).toBe(true);
    expect(ipv4Regex.test("192.168.1.1")).toBe(true);
    expect(ipv4Regex.test("255.255.255.255")).toBe(true);
    expect(ipv4Regex.test("256.0.0.1")).toBe(false);
    expect(ipv4Regex.test("01.02.03.04")).toBe(false);
    expect(ipv4Regex.test("192.168.1")).toBe(false);

    expect(ipv6Regex.test("::")).toBe(true);
    expect(ipv6Regex.test("::1")).toBe(true);
    expect(ipv6Regex.test("fe80::")).toBe(true);
    expect(ipv6Regex.test("fe80::204:61ff:fe9d:f156")).toBe(true);
    expect(ipv6Regex.test("2001:0db8:85a3:0000:0000:8a2e:0370:7334")).toBe(true);
    expect(ipv6Regex.test("2001:db8::8a2e:370:7334")).toBe(true);
    expect(ipv6Regex.test("::ffff:192.0.2.128")).toBe(true);
    expect(ipv6Regex.test("64:ff9b::192.0.2.33")).toBe(true);
    expect(ipv6Regex.test("2001:db8::1:2:3:192.0.2.1")).toBe(true);

    expect(ipv6Regex.test("2001::db8::1")).toBe(false);
    expect(ipv6Regex.test("2001:db8:::1")).toBe(false);
    expect(ipv6Regex.test("1:2:3:4:5:6:7:8:9")).toBe(false);
    expect(ipv6Regex.test("::1:2:3:4:5:6:7:8")).toBe(false);
    expect(ipv6Regex.test("2001:db8:85a3::8a2e:370k:7334")).toBe(false);
    expect(ipv6Regex.test("::ffff:256.0.2.128")).toBe(false);
    expect(ipv6Regex.test("192.0.2.1")).toBe(false);
    expect(ipv6Regex.test(":1:2:3")).toBe(false);
    expect(ipv6Regex.test("1:2:3:")).toBe(false);
  });

  it("validates MAC addresses, hex colors, Mongo ObjectIds, and SemVer", () => {
    expect(macAddressRegex.test("00:1A:2B:3C:4D:5E")).toBe(true);
    expect(macAddressRegex.test("00-1a-2b-3c-4d-5e")).toBe(true);
    expect(macAddressRegex.test("00:1A-2B:3C:4D:5E")).toBe(false);
    expect(macAddressRegex.test("00:1A:2B:3C:4D")).toBe(false);

    expect(hexColorRegex.test("#fff")).toBe(true);
    expect(hexColorRegex.test("#ffff")).toBe(true);
    expect(hexColorRegex.test("#1a2b3c")).toBe(true);
    expect(hexColorRegex.test("#1A2B3CFF")).toBe(true);
    expect(hexColorRegex.test("fff")).toBe(false);
    expect(hexColorRegex.test("#12345")).toBe(false);
    expect(hexColorRegex.test("#gggggg")).toBe(false);

    expect(mongoObjectIdRegex.test("507f1f77bcf86cd799439011")).toBe(true);
    expect(mongoObjectIdRegex.test("507f1f77bcf86cd79943901")).toBe(false);
    expect(mongoObjectIdRegex.test("507f1f77bcf86cd79943901z")).toBe(false);

    expect(semverRegex.test("1.0.0")).toBe(true);
    expect(semverRegex.test("0.1.0")).toBe(true);
    expect(semverRegex.test("2.1.3-beta.1")).toBe(true);
    expect(semverRegex.test("1.0.0-alpha.0+build.123")).toBe(true);
    expect(semverRegex.test("01.0.0")).toBe(false);
    expect(semverRegex.test("1.0")).toBe(false);
    expect(semverRegex.test("1.0.0-01")).toBe(false);
  });
});

describe("numbers, dates, finance, text, and Iran patterns", () => {
  it("validates numbers, dates, times, credit cards, and IBANs", () => {
    expect(integerRegex.test("0")).toBe(true);
    expect(integerRegex.test("-42")).toBe(true);
    expect(integerRegex.test("+42")).toBe(true);
    expect(integerRegex.test("3.14")).toBe(false);

    expect(positiveIntegerRegex.test("0")).toBe(true);
    expect(positiveIntegerRegex.test("42")).toBe(true);
    expect(positiveIntegerRegex.test("-1")).toBe(false);

    expect(decimalRegex.test("3.14")).toBe(true);
    expect(decimalRegex.test("-0.5")).toBe(true);
    expect(decimalRegex.test(".25")).toBe(true);
    expect(decimalRegex.test("42")).toBe(true);
    expect(decimalRegex.test("1.")).toBe(false);
    expect(decimalRegex.test(".")).toBe(false);

    expect(isoDateRegex.test("2026-12-26")).toBe(true);
    expect(isoDateRegex.test("2026-01-01")).toBe(true);
    expect(isoDateRegex.test("2026-13-01")).toBe(false);
    expect(isoDateRegex.test("2026-00-10")).toBe(false);
    expect(isoDateRegex.test("2026-01-32")).toBe(false);

    expect(time24hRegex.test("00:00")).toBe(true);
    expect(time24hRegex.test("23:59")).toBe(true);
    expect(time24hRegex.test("09:30:45")).toBe(true);
    expect(time24hRegex.test("24:00")).toBe(false);
    expect(time24hRegex.test("12:60")).toBe(false);
    expect(time24hRegex.test("12:30:60")).toBe(false);

    expect(creditCardRegex.test("4532015112830366")).toBe(true);
    expect(creditCardRegex.test("453201")).toBe(false);

    expect(ibanRegex.test("DE89370400440532013000")).toBe(true);
    expect(ibanRegex.test("IR820540102680020817909002")).toBe(true);
    expect(ibanRegex.test("de89370400440532013000")).toBe(false);
    expect(ibanRegex.test("D89370400440532013000")).toBe(false);
  });

  it("validates text and character patterns", () => {
    expect(englishOnlyRegex.test("Hello World")).toBe(true);
    expect(englishOnlyRegex.test("   ")).toBe(false);
    expect(englishOnlyRegex.test("Hello 123")).toBe(false);
    expect(englishOnlyRegex.test("سلام")).toBe(false);

    expect(alphaNumericRegex.test("abc123XYZ")).toBe(true);
    expect(alphaNumericRegex.test("abc-123")).toBe(false);

    expect(noWhitespaceRegex.test("abc123!@#")).toBe(true);
    expect(noWhitespaceRegex.test("abc 123")).toBe(false);
    expect(noWhitespaceRegex.test("")).toBe(false);

    expect(persianTextRegex.test("سلام دنیا")).toBe(true);
    expect(persianTextRegex.test("می\u200Cروم")).toBe(true);
    expect(persianTextRegex.test("   ")).toBe(false);
    expect(persianTextRegex.test("\u200C\u200C")).toBe(false);
    expect(persianTextRegex.test("سلام ۱۲۳")).toBe(false);
    expect(persianTextRegex.test("Hello")).toBe(false);

    expect(persianAndNumbersRegex.test("تهران ۱۴۰۵")).toBe(true);
    expect(persianAndNumbersRegex.test("پلاک 42")).toBe(true);
    expect(persianAndNumbersRegex.test("می\u200Cروم 1")).toBe(true);
    expect(persianAndNumbersRegex.test("   ")).toBe(false);
    expect(persianAndNumbersRegex.test("\u200C")).toBe(false);
    expect(persianAndNumbersRegex.test("Hello 1")).toBe(false);
  });

  it("validates Iran regional patterns", () => {
    expect(iranMobileRegex.test("09123456789")).toBe(true);
    expect(iranMobileRegex.test("+989123456789")).toBe(true);
    expect(iranMobileRegex.test("00989123456789")).toBe(true);
    expect(iranMobileRegex.test("989123456789")).toBe(true);
    expect(iranMobileRegex.test("9123456789")).toBe(true);
    expect(iranMobileRegex.test("02188776655")).toBe(false);
    expect(iranMobileRegex.test("0912345678")).toBe(false);

    expect(iranLandlineRegex.test("02188776655")).toBe(true);
    expect(iranLandlineRegex.test("+982188776655")).toBe(true);
    expect(iranLandlineRegex.test("00983112345678")).toBe(true);
    expect(iranLandlineRegex.test("09123456789")).toBe(false);

    expect(iranNationalCodeRegex.test("0084575948")).toBe(true);
    expect(iranNationalCodeRegex.test("12345")).toBe(false);

    expect(iranPostalCodeRegex.test("1417466191")).toBe(true);
    expect(iranPostalCodeRegex.test("1991943111")).toBe(true);
    expect(iranPostalCodeRegex.test("1111111111")).toBe(false);
    expect(iranPostalCodeRegex.test("0123456789")).toBe(false);
    expect(iranPostalCodeRegex.test("1417566191")).toBe(false);
    expect(iranPostalCodeRegex.test("1417426191")).toBe(false);

    expect(iranShebaRegex.test("IR820540102680020817909002")).toBe(true);
    expect(iranShebaRegex.test("DE89370400440532013000")).toBe(false);

    expect(iranBankCardRegex.test("6037991899999993")).toBe(true);
    expect(iranBankCardRegex.test("603799")).toBe(false);

    expect(jalaliDateRegex.test("1405/10/05")).toBe(true);
    expect(jalaliDateRegex.test("1405/06/31")).toBe(true);
    expect(jalaliDateRegex.test("1405/12/30")).toBe(true);
    expect(jalaliDateRegex.test("1405/07/31")).toBe(false);
    expect(jalaliDateRegex.test("1405/12/31")).toBe(false);
    expect(jalaliDateRegex.test("1405/13/01")).toBe(false);
    expect(jalaliDateRegex.test("1405/00/01")).toBe(false);
  });
});
