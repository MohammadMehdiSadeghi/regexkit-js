import { describe, expect, it } from "vitest";
import {
  createLengthRegex,
  createPasswordRegex,
  createUsernameRegex,
  patterns,
  phoneByCountry,
} from "../src";

const MAX_DURATION_MS = 50;

const ADVERSARIAL_INPUTS = [
  "a".repeat(50_000) + "!",
  "a.".repeat(25_000) + "!",
  "1.".repeat(25_000) + "!",
  "1-".repeat(25_000) + "!",
  "(1".repeat(25_000) + "!",
  " ".repeat(50_000) + "1",
  "0".repeat(50_000) + "!",
  "+" + "1".repeat(50_000) + "!",
  "https://" + "a.".repeat(25_000) + "!",
  "1.0.0-" + "0".repeat(50_000) + "!",
  "2001:" + "db8:".repeat(12_500) + "!",
  "a".repeat(25_000) + "@" + "b.".repeat(12_500) + "!",
  "aA1".repeat(16_666),
  "a-b.".repeat(12_500) + "!",
];

function assertLinearTime(name: string, regex: RegExp, inputs: readonly string[]): void {
  for (const input of inputs) {
    const start = Date.now();
    regex.test(input);
    const elapsed = Date.now() - start;
    expect(elapsed, `${name} exceeded ${MAX_DURATION_MS}ms (${elapsed}ms)`).toBeLessThan(
      MAX_DURATION_MS
    );
  }
}

describe("ReDoS safety stress tests", () => {
  it("completes all core patterns in under 50ms on 50,000-char adversarial inputs", () => {
    for (const [name, regex] of Object.entries(patterns)) {
      assertLinearTime(`patterns.${name}`, regex, ADVERSARIAL_INPUTS);
    }
  });

  it("completes every country phone regex in under 50ms on 50,000-char adversarial inputs", () => {
    const phoneInputs = [
      "+" + "1".repeat(50_000) + "!",
      "0".repeat(50_000) + "!",
      "00" + "9".repeat(50_000) + "!",
      "1-".repeat(25_000) + "!",
    ];

    for (const [code, regex] of Object.entries(phoneByCountry)) {
      assertLinearTime(`phoneByCountry.${code}`, regex, phoneInputs);
    }
  });

  it("completes dynamically built regexes in under 50ms on 50,000-char adversarial inputs", () => {
    const builtRegexes: Record<string, RegExp> = {
      passwordDefault: createPasswordRegex(),
      passwordBounded: createPasswordRegex({ min: 8, max: 64 }),
      usernameDefault: createUsernameRegex(),
      usernameHyphen: createUsernameRegex({
        min: 3,
        max: 40,
        allowDots: true,
        allowUnderscore: true,
        allowHyphen: true,
      }),
      lengthMinOnly: createLengthRegex(5),
      lengthBounded: createLengthRegex(5, 100),
    };

    for (const [name, regex] of Object.entries(builtRegexes)) {
      assertLinearTime(`builder.${name}`, regex, ADVERSARIAL_INPUTS);
    }
  });
});
