import { describe, expect, it } from "vitest";
import { isValid, stripSeparators, toEnglishDigits } from "../src";

describe("sanitizers", () => {
  it("converts Persian and Arabic-Indic digits to English", () => {
    expect(toEnglishDigits("۰۱۲۳۴۵۶۷۸۹")).toBe("0123456789");
    expect(toEnglishDigits("٠١٢٣٤٥٦٧٨٩")).toBe("0123456789");
    expect(toEnglishDigits("تلفن: ۰۹۱۲-۳۴۵-٦٧٨٩")).toBe("تلفن: 0912-345-6789");
  });

  it("strips spaces, hyphens, dots, and parentheses", () => {
    expect(stripSeparators("(415) 555-2671")).toBe("4155552671");
    expect(stripSeparators("4532.0151-1283 0366")).toBe("4532015112830366");
  });
});

describe("isValid helpers", () => {
  it("validates phone numbers globally and with normalization", () => {
    expect(isValid.phone("+447911123456")).toBe(true);
    expect(isValid.phone("+1 (415) 555-2671")).toBe(true);
    expect(isValid.phone("0049 30 1234567")).toBe(true);
    expect(isValid.phone("۰۹۱۲-۳۴۵-۶۷۸۹", "IR")).toBe(true);
    expect(isValid.phone("٠٩١٢٣٤٥٦٧٨٩", "IR")).toBe(true);
    expect(isValid.phone("(415) 555-2671", "US")).toBe(true);

    expect(isValid.phone("09123456789")).toBe(false);
    expect(isValid.phone("+0123456789")).toBe(false);
    expect(isValid.phone("12345")).toBe(false);
    expect(isValid.phone("not-a-phone")).toBe(false);
  });

  it("validates credit cards using the Luhn checksum", () => {
    expect(isValid.creditCard("4532-0151-1283-0366")).toBe(true);
    expect(isValid.creditCard("4532 0151 1283 0366")).toBe(true);
    expect(isValid.creditCard("۴۵۳۲-۰۱۵۱-۱۲۸۳-۰۳۶۶")).toBe(true);
    expect(isValid.creditCard("378282246310005")).toBe(true);
    expect(isValid.creditCard("4532-0151-1283-0367")).toBe(false);
    expect(isValid.creditCard("0000-0000-0000-0000")).toBe(false);
    expect(isValid.creditCard("1234-5678-9012-3456")).toBe(false);
    expect(isValid.creditCard("453201")).toBe(false);
  });

  it("validates international IBANs using ISO 7064 Mod 97-10", () => {
    expect(isValid.iban("DE89370400440532013000")).toBe(true);
    expect(isValid.iban("de89 3704 0044 0532 0130 00")).toBe(true);
    expect(isValid.iban("GB82 WEST 1234 5698 7654 32")).toBe(true);
    expect(isValid.iban("FR14 2004 1010 0505 0001 3M02 606")).toBe(true);
    expect(isValid.iban("IR820540102680020817909002")).toBe(true);
    expect(isValid.iban("IR۸۲ ۰۵۴۰ ۱۰۲۶ ۸۰۰۲ ۰۸۱۷ ۹۰۹۰ ۰۲")).toBe(true);
    expect(isValid.iban("TR33 0006 1005 1978 6457 8413 26")).toBe(true);
    expect(isValid.iban("AE07 0331 2345 6789 0123 456")).toBe(true);
    expect(isValid.iban("SA03 8000 0000 6080 1016 7519")).toBe(true);
    expect(isValid.iban("NL91 ABNA 0417 1643 00")).toBe(true);

    expect(isValid.iban("DE89370400440532013001")).toBe(false);
    expect(isValid.iban("IR820540102680020817909003")).toBe(false);
    expect(isValid.iban("INVALID")).toBe(false);
  });

  it("validates Iranian national codes, bank cards, SHEBA, mobile, and postal codes", () => {
    expect(isValid.iranNationalCode("0084575948")).toBe(true);
    expect(isValid.iranNationalCode("0012345679")).toBe(true);
    expect(isValid.iranNationalCode("۰۰۸۴۵۷۵۹۴۸")).toBe(true);
    expect(isValid.iranNationalCode("001-234567-9")).toBe(true);

    expect(isValid.iranNationalCode("0012345678")).toBe(false);
    expect(isValid.iranNationalCode("1111111111")).toBe(false);
    expect(isValid.iranNationalCode("0000000000")).toBe(false);
    expect(isValid.iranNationalCode("12345")).toBe(false);

    expect(isValid.iranBankCard("6037-9918-9999-9993")).toBe(true);
    expect(isValid.iranBankCard("۶۰۳۷-۹۹۱۸-۹۹۹۹-۹۹۹۳")).toBe(true);
    expect(isValid.iranBankCard("6037-9918-9999-9994")).toBe(false);
    expect(isValid.iranBankCard("0000-0000-0000-0000")).toBe(false);
    expect(isValid.iranBankCard("453201511283036")).toBe(false);

    expect(isValid.iranSheba("IR82 0540 1026 8002 0817 9090 02")).toBe(true);
    expect(isValid.iranSheba("DE89370400440532013000")).toBe(false);

    expect(isValid.iranMobile("۰۹۱۲-۳۴۵-۶۷۸۹")).toBe(true);
    expect(isValid.iranLandline("۰۲۱-۸۸۷۷۶۶۵۵")).toBe(true);
    expect(isValid.iranPostalCode("۱۴۱۷۴-۶۶۱۹۱")).toBe(true);
  });

  it("handles pattern validators and non-string inputs safely", () => {
    expect(isValid.email("user@example.com")).toBe(true);
    expect(isValid.url("https://example.com")).toBe(true);
    expect(isValid.uuid("550e8400-e29b-41d4-a716-446655440000")).toBe(true);
    expect(isValid.semver("1.2.3-rc.1")).toBe(true);
    expect(isValid.ipv4("127.0.0.1")).toBe(true);
    expect(isValid.slug("hello-world")).toBe(true);

    expect(isValid.email(null as unknown as string)).toBe(false);
    expect(isValid.phone(undefined as unknown as string)).toBe(false);
    expect(isValid.creditCard(123 as unknown as string)).toBe(false);
    expect(isValid.iban(null as unknown as string)).toBe(false);
    expect(isValid.iranNationalCode(undefined as unknown as string)).toBe(false);
  });
});
