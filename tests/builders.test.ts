import { describe, expect, it } from "vitest";
import { createLengthRegex, createPasswordRegex, createUsernameRegex } from "../src";

describe("regex builders", () => {
  it("builds password regexes with custom options", () => {
    const defaultPass = createPasswordRegex();
    expect(defaultPass.test("Str0ng!Pass")).toBe(true);
    expect(defaultPass.test("Password1")).toBe(false);

    const noSymbol = createPasswordRegex({
      min: 8,
      max: 16,
      uppercase: true,
      lowercase: true,
      number: true,
      symbol: false,
    });
    expect(noSymbol.test("Passw0rd")).toBe(true);
    expect(noSymbol.test("password1")).toBe(false);
    expect(noSymbol.test("A".repeat(16) + "a1")).toBe(false);
    expect(noSymbol.test("Passw0r")).toBe(false);

    const digitsOnly = createPasswordRegex({
      min: 4,
      max: 6,
      uppercase: false,
      lowercase: false,
      number: true,
      symbol: false,
    });
    expect(digitsOnly.test("1234")).toBe(true);
    expect(digitsOnly.test("123")).toBe(false);
    expect(digitsOnly.test("1234567")).toBe(false);
  });

  it("builds username regexes with custom character and length rules", () => {
    const withHyphen = createUsernameRegex({
      min: 4,
      max: 16,
      allowDots: false,
      allowUnderscore: true,
      allowHyphen: true,
    });
    expect(withHyphen.test("john-doe_1")).toBe(true);
    expect(withHyphen.test("john.doe")).toBe(false);
    expect(withHyphen.test("-john")).toBe(false);
    expect(withHyphen.test("john-")).toBe(false);
    expect(withHyphen.test("abc")).toBe(false);

    const singleCharAllowed = createUsernameRegex({ min: 1, max: 5 });
    expect(singleCharAllowed.test("a")).toBe(true);
    expect(singleCharAllowed.test("a.b")).toBe(true);
    expect(singleCharAllowed.test("a..b")).toBe(false);
    expect(singleCharAllowed.test("abcdef")).toBe(false);

    const exactlyOne = createUsernameRegex({ min: 1, max: 1 });
    expect(exactlyOne.test("z")).toBe(true);
    expect(exactlyOne.test("zz")).toBe(false);
    expect(exactlyOne.test("_")).toBe(false);
  });

  it("builds length regexes including multiline input", () => {
    const bounded = createLengthRegex(2, 5);
    expect(bounded.test("ab")).toBe(true);
    expect(bounded.test("a\nb")).toBe(true);
    expect(bounded.test("12345")).toBe(true);
    expect(bounded.test("a")).toBe(false);
    expect(bounded.test("123456")).toBe(false);

    const minOnly = createLengthRegex(3);
    expect(minOnly.test("abc")).toBe(true);
    expect(minOnly.test("abcdefghijk")).toBe(true);
    expect(minOnly.test("ab")).toBe(false);
  });

  it("throws clear English errors for invalid builder bounds", () => {
    expect(() => createPasswordRegex({ min: -1 })).toThrow(
      "Minimum length must be a non-negative integer"
    );
    expect(() => createPasswordRegex({ min: 10, max: 5 })).toThrow(
      "Maximum length must be greater than or equal to minimum length"
    );
    expect(() => createUsernameRegex({ min: 0 })).toThrow(
      "Minimum length must be a positive integer"
    );
    expect(() => createUsernameRegex({ min: 5, max: 3 })).toThrow(
      "Maximum length must be greater than or equal to minimum length"
    );
    expect(() => createLengthRegex(1.5)).toThrow("Minimum length must be a non-negative integer");
    expect(() => createLengthRegex(2, -1)).toThrow("Maximum length must be a non-negative integer");
  });
});
