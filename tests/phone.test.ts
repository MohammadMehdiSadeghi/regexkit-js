import { describe, expect, it } from "vitest";
import {
  countriesPhoneData,
  e164PhoneRegex,
  getPhoneRegex,
  internationalPhoneRegex,
  iranMobileRegex,
  isValid,
  phoneByCountry,
  type CountryCode,
} from "../src";

describe("global phone registry", () => {
  it("contains 200+ ISO 3166-1 alpha-2 countries with valid anchored metadata", () => {
    const codes = Object.keys(countriesPhoneData) as CountryCode[];
    expect(codes.length).toBeGreaterThanOrEqual(200);
    expect(Object.keys(phoneByCountry)).toEqual(codes);

    for (const code of codes) {
      const entry = countriesPhoneData[code];
      expect(entry.code).toBe(code);
      expect(entry.name.length).toBeGreaterThan(0);
      expect(entry.dialCode).toMatch(/^\+[1-9]\d{0,3}$/);
      expect(entry.pattern).toBe(phoneByCountry[code]);
      expect(entry.pattern.source.startsWith("^"), `${code} start anchor`).toBe(true);
      expect(entry.pattern.source.endsWith("$"), `${code} end anchor`).toBe(true);
    }
  });

  it("validates E.164 and flexible international formats", () => {
    expect(e164PhoneRegex.test("+14155552671")).toBe(true);
    expect(e164PhoneRegex.test("+447911123456")).toBe(true);
    expect(e164PhoneRegex.test("+6831234")).toBe(true);
    expect(e164PhoneRegex.test("+123456789012345")).toBe(true);
    expect(e164PhoneRegex.test("+0123456789")).toBe(false);
    expect(e164PhoneRegex.test("+123456")).toBe(false);
    expect(e164PhoneRegex.test("+1234567890123456")).toBe(false);
    expect(e164PhoneRegex.test("14155552671")).toBe(false);

    expect(internationalPhoneRegex.test("+1 (415) 555-2671")).toBe(true);
    expect(internationalPhoneRegex.test("0049-30-1234567")).toBe(true);
    expect(internationalPhoneRegex.test("(415)555-2671")).toBe(true);
    expect(internationalPhoneRegex.test("+98 912 345 6789")).toBe(true);
    expect(internationalPhoneRegex.test("+12345")).toBe(false);
    expect(internationalPhoneRegex.test("+0123456789")).toBe(false);
    expect(internationalPhoneRegex.test("+1 (415) 555-2671 ext 9")).toBe(false);
  });

  it("keeps iranMobileRegex compatible with phoneByCountry.IR", () => {
    const mobiles = ["09123456789", "+989123456789", "00989123456789", "989123456789", "9123456789"];
    for (const num of mobiles) {
      expect(iranMobileRegex.test(num)).toBe(true);
      expect(phoneByCountry.IR.test(num)).toBe(true);
    }
    expect(phoneByCountry.IR.test("02188776655")).toBe(true);
    expect(phoneByCountry.IR.test("+982188776655")).toBe(true);
  });

  it("supports getPhoneRegex and throws clear English error for invalid codes", () => {
    expect(getPhoneRegex("DE")).toBe(phoneByCountry.DE);
    expect(getPhoneRegex("de" as CountryCode)).toBe(phoneByCountry.DE);
    expect(() => getPhoneRegex("ZZ" as CountryCode)).toThrow("Unsupported country code: ZZ");
  });

  it("validates 30+ diverse countries across all continents", () => {
    const samples: ReadonlyArray<[CountryCode, string[], string[]]> = [
      ["US", ["+14155552671", "4155552671", "(415) 555-2671", "0014155552671"], ["04155552671", "+11155552671", "+447911123456"]],
      ["CA", ["+14165550123", "604-555-0199"], ["+14161550123"]],
      ["GB", ["+447911123456", "07911123456", "020 7946 0958", "00447911123456"], ["+4407911123456", "12345"]],
      ["IR", ["09123456789", "+989123456789", "۰۹۱۲۳۴۵۶۷۸۹", "021-88776655"], ["00123456789", "0912345"]],
      ["DE", ["+4915123456789", "0151 23456789", "030123456", "+498912345"], ["+49123"]],
      ["FR", ["+33612345678", "06 12 34 56 78", "0142685300"], ["061234567"]],
      ["TR", ["+905321234567", "0532 123 45 67", "02121234567"], ["01321234567"]],
      ["AE", ["+971501234567", "050 123 4567", "+97141234567"], ["+971101234567"]],
      ["SA", ["+966501234567", "0501234567", "+966112345678"], ["+966301234567"]],
      ["AU", ["+61412345678", "0412 345 678", "0293744000"], ["0512345678"]],
      ["NZ", ["+64211234567", "021 123 4567"], ["0112345"]],
      ["IN", ["+919876543210", "09876543210", "9876543210"], ["+9198765432"]],
      ["PK", ["+923001234567", "0300-1234567"], ["0300123"]],
      ["CN", ["+8613800138000", "13800138000", "010-12345678"], ["+8612345"]],
      ["JP", ["+819012345678", "090-1234-5678", "03-1234-5678"], ["031234"]],
      ["KR", ["+821012345678", "010-1234-5678", "021234567"], ["01012"]],
      ["SG", ["+6591234567", "8123 4567", "61234567"], ["51234567"]],
      ["HK", ["+85291234567", "2123 4567"], ["11234567"]],
      ["TW", ["+886912345678", "0912-345-678"], ["01123456"]],
      ["BR", ["+5511987654321", "11 98765-4321", "+551134567890"], ["+5500987654321"]],
      ["AR", ["+5491112345678", "+541112345678", "01112345678"], ["1234567"]],
      ["MX", ["+525512345678", "+5215512345678", "55-1234-5678"], ["5512345"]],
      ["CO", ["+573001234567", "6012345678"], ["+572001234567"]],
      ["RU", ["+79161234567", "8 (916) 123-45-67"], ["+71161234567"]],
      ["KZ", ["+77011234567", "87011234567"], ["+79161234567"]],
      ["IT", ["+390212345678", "+393123456789", "3123456789"], ["+39123456"]],
      ["ES", ["+34612345678", "912 345 678"], ["512345678"]],
      ["NL", ["+31612345678", "06-12345678"], ["06123456"]],
      ["SE", ["+46701234567", "070-123 45 67"], ["0701"]],
      ["CH", ["+41791234567", "079 123 45 67"], ["07912345"]],
      ["EG", ["+201001234567", "0100 123 4567"], ["010012"]],
      ["NG", ["+2348031234567", "0803 123 4567"], ["12345"]],
      ["ZA", ["+27821234567", "082 123 4567"], ["0821234"]],
      ["KE", ["+254712345678", "0712 345678"], ["07123"]],
      ["JM", ["+18765551234", "658-555-1234"], ["+14155552671"]],
      ["CI", ["+2250712345678", "0112345678"], ["+2259912345678"]],
      ["HU", ["+36201234567", "06 20 123 4567"], ["+362012"]],
      ["BY", ["+375291234567", "80291234567"], ["+3752912"]],
    ];

    for (const [country, validList, invalidList] of samples) {
      for (const number of validList) {
        expect(isValid.phone(number, country), `Expected ${number} to be valid for ${country}`).toBe(
          true
        );
      }
      for (const number of invalidList) {
        expect(
          isValid.phone(number, country),
          `Expected ${number} to be invalid for ${country}`
        ).toBe(false);
      }
    }
  });
});
