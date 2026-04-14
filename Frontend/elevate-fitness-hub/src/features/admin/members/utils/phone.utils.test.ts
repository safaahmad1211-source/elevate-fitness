import { describe, expect, it } from "vitest";
import { getExampleNumber, parsePhoneNumber } from "libphonenumber-js/max";
import examples from "libphonenumber-js/examples.mobile.json";
import {
  formatPhoneNumberForDisplay,
  getSupportedPhoneCountries,
} from "./phone.utils";

describe("phone display formatter", () => {
  it("formats valid numbers for every supported country using metadata-driven international grouping", () => {
    const countries = getSupportedPhoneCountries();

    expect(countries.length).toBeGreaterThan(0);

    for (const country of countries) {
      const exampleNumber = getExampleNumber(country, examples);
      expect(exampleNumber, `Missing example for ${country}`).toBeTruthy();

      if (!exampleNumber) {
        continue;
      }

      const expected = parsePhoneNumber(exampleNumber.number).formatInternational();
      const actual = formatPhoneNumberForDisplay(exampleNumber.number);

      expect(actual, `Unexpected display format for ${country}`).toBe(expected);
      expect(actual, `Expected grouped spacing for ${country}`).toMatch(/\s/);
    }
  });

  it("normalizes common saved and pasted variants before formatting", () => {
    const us = "+12025550123";
    const expected = parsePhoneNumber(us).formatInternational();

    expect(formatPhoneNumberForDisplay("12025550123")).toBe(expected);
    expect(formatPhoneNumberForDisplay("0012025550123")).toBe(expected);
    expect(formatPhoneNumberForDisplay("+1 (202) 555-0123")).toBe(expected);
    expect(formatPhoneNumberForDisplay("tel:+1 (202) 555-0123;ext=99")).toBe(
      expected
    );
  });

  it("fails gracefully for empty or invalid values", () => {
    expect(formatPhoneNumberForDisplay("")).toBe("—");
    expect(formatPhoneNumberForDisplay(null)).toBe("—");
    expect(formatPhoneNumberForDisplay("not a phone number")).toBe("—");
  });
});
