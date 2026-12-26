import { describe, expect, it } from "vitest";
import { match, validate } from "../src/adapters/mongoose";

describe("mongoose match helpers", () => {
  it("returns [RegExp, englishMessage] tuples with clear defaults", () => {
    expect(match.email()[1]).toBe("Invalid email address");
    expect(match.phone()[1]).toBe("Invalid phone number");
    expect(match.phone("GB")[1]).toBe("Invalid phone number");
    expect(match.url()[1]).toBe("Invalid URL");
    expect(match.strongPassword()[1]).toBe("Password does not meet security requirements");
    expect(match.creditCard()[1]).toBe("Invalid credit card number");
    expect(match.iban()[1]).toBe("Invalid IBAN");
    expect(match.iranNationalCode()[1]).toBe("Invalid Iranian national code");

    expect(match.email()[0].test("user@example.com")).toBe(true);
    expect(match.phone("GB")[0].test("07911123456")).toBe(true);
    expect(match.phone("GB")[0].test("+989123456789")).toBe(false);
    expect(match.phone("GB")[0].test("12345")).toBe(false);
    expect(match.phone()[0].test("+44 7911 123456")).toBe(true);
  });

  it("ensures every match helper defaults to pure ASCII English text", () => {
    for (const [name, fn] of Object.entries(match)) {
      const tuple = (fn as () => [RegExp, string])();
      expect(tuple[0], `${name} regex`).toBeInstanceOf(RegExp);
      expect(tuple[1], `${name} default message`).toMatch(/^[A-Za-z0-9 ,./()-]+$/);
      expect(tuple[1].length, `${name} message length`).toBeGreaterThan(5);
    }
  });

  it("supports custom error message overrides", () => {
    expect(match.email("Custom email error")[1]).toBe("Custom email error");
    expect(match.strongPassword("Password is too weak")[1]).toBe("Password is too weak");
    expect(match.phone("DE", "Ungueltige Telefonnummer")[1]).toBe("Ungueltige Telefonnummer");
  });

  it("throws on unsupported country code", () => {
    expect(() => match.phone("ZZ" as never)).toThrow("Unsupported country code: ZZ");
  });
});

describe("mongoose validate helpers", () => {
  it("returns { validator, message } objects with English defaults and overrides", () => {
    const phoneCheck = validate.phone("IR");
    expect(phoneCheck.message).toBe("Invalid phone number");
    expect(phoneCheck.validator("۰۹۱۲-۳۴۵-۶۷۸۹")).toBe(true);
    expect(phoneCheck.validator("12345")).toBe(false);

    const cardCheck = validate.creditCard();
    expect(cardCheck.message).toBe("Invalid credit card number");
    expect(cardCheck.validator("4532-0151-1283-0366")).toBe(true);
    expect(cardCheck.validator("4532-0151-1283-0367")).toBe(false);

    const ibanCheck = validate.iban();
    expect(ibanCheck.message).toBe("Invalid IBAN");
    expect(ibanCheck.validator("DE89370400440532013000")).toBe(true);
    expect(ibanCheck.validator("DE89370400440532013001")).toBe(false);

    const nationalCodeCheck = validate.iranNationalCode("Custom ID error");
    expect(nationalCodeCheck.message).toBe("Custom ID error");
    expect(nationalCodeCheck.validator("0084575948")).toBe(true);
    expect(nationalCodeCheck.validator("1111111111")).toBe(false);

    expect(() => validate.phone("ZZ" as never)).toThrow("Unsupported country code: ZZ");
  });

  it("ensures every validate helper defaults to pure ASCII English text", () => {
    for (const [name, fn] of Object.entries(validate)) {
      const result = (fn as () => { validator: (v: string) => boolean; message: string })();
      expect(typeof result.validator, `${name} validator`).toBe("function");
      expect(result.message, `${name} default message`).toMatch(/^[A-Za-z0-9 ,./()-]+$/);
      expect(result.message.length, `${name} message length`).toBeGreaterThan(5);
    }
  });
});
