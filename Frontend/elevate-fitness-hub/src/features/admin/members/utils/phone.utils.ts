import {
  AsYouType,
  isValidPhoneNumber,
  parsePhoneNumber,
  type CountryCode,
  getCountryCallingCode,
  validatePhoneNumberLength,
} from "libphonenumber-js/max";
import type { Country } from "react-phone-number-input";
import { getCountries } from "react-phone-number-input";
import {
  getCountryPossibleLengths,
  matchesCountryNationalPattern,
} from "./phoneMetadata.adapter";

export type PhoneValidationState =
  | "empty"
  | "incomplete"
  | "too_long"
  | "invalid_prefix"
  | "invalid"
  | "valid";

export interface StrictPhoneState {
  country: CountryCode;
  nationalDigits: string;
}

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function normalizeParseCandidate(rawValue: string): string {
  const trimmedValue = rawValue
    .trim()
    .replace(/^tel:/i, "")
    .replace(/\(0\)/g, "")
    .replace(/(?:;ext=|ext\.?|x|#)\s*\d+$/i, "")
    .trim();

  if (!trimmedValue) {
    return "";
  }

  if (trimmedValue.startsWith("+")) {
    const digits = digitsOnly(trimmedValue.slice(1));
    return digits ? `+${digits}` : "";
  }

  if (trimmedValue.startsWith("00")) {
    const digits = digitsOnly(trimmedValue.slice(2));
    return digits ? `+${digits}` : "";
  }

  const digits = digitsOnly(trimmedValue);
  return digits ? `+${digits}` : "";
}

function hasSeparator(value: string): boolean {
  return /[\s()-]/.test(value);
}

function stripInternationalPrefix(
  country: CountryCode,
  internationalFormatted: string
): string {
  const callingCode = getCountryCallingCode(country);
  const prefixPattern = new RegExp(`^\\+${callingCode}[\\s()-]*`);
  return internationalFormatted.replace(prefixPattern, "").trimStart();
}

export function getInitialPhoneState(
  e164Value: string,
  fallbackCountry: CountryCode
): StrictPhoneState {
  const trimmedValue = e164Value.trim();
  const parseCandidate = trimmedValue.startsWith("00")
    ? `+${trimmedValue.slice(2)}`
    : trimmedValue;

  if (!trimmedValue) {
    return {
      country: fallbackCountry,
      nationalDigits: "",
    };
  }

  let parsed: ReturnType<typeof parsePhoneNumber> | undefined;

  try {
    parsed = parsePhoneNumber(parseCandidate);
  } catch {
    parsed = undefined;
  }

  if (!parsed) {
    const fallbackCallingCode = getCountryCallingCode(fallbackCountry);
    const asInternational = trimmedValue.startsWith("+")
      ? digitsOnly(trimmedValue.slice(1))
      : trimmedValue.startsWith("00")
      ? digitsOnly(trimmedValue.slice(2))
      : null;

    if (
      asInternational &&
      asInternational.startsWith(fallbackCallingCode) &&
      asInternational.length > fallbackCallingCode.length
    ) {
      return {
        country: fallbackCountry,
        nationalDigits: asInternational.slice(fallbackCallingCode.length),
      };
    }

    return {
      country: fallbackCountry,
      nationalDigits: digitsOnly(trimmedValue),
    };
  }

  return {
    country: parsed.country ?? fallbackCountry,
    nationalDigits: digitsOnly(parsed.nationalNumber),
  };
}

export function trimToCountryMaxDigits(
  country: CountryCode,
  nationalDigits: string
): string {
  let acceptedDigits = "";

  for (const digit of digitsOnly(nationalDigits)) {
    const nextDigits = acceptedDigits + digit;
    const lengthResult = validatePhoneNumberLength(nextDigits, country);

    if (lengthResult === "TOO_LONG") {
      break;
    }

    acceptedDigits = nextDigits;
  }

  return acceptedDigits;
}

export function toE164(country: CountryCode, nationalDigits: string): string {
  const trimmedDigits = digitsOnly(nationalDigits);

  if (!trimmedDigits) {
    return "";
  }

  return `+${getCountryCallingCode(country)}${trimmedDigits}`;
}

export function formatNational(
  country: CountryCode,
  nationalDigits: string
): string {
  const digits = digitsOnly(nationalDigits);

  if (!digits) {
    return "";
  }

  const nationalFormatter = new AsYouType(country);
  const nationalFormatted = nationalFormatter.input(digits);

  if (digits.length < 4 || hasSeparator(nationalFormatted)) {
    return nationalFormatted;
  }

  const internationalFormatter = new AsYouType();
  const internationalFormatted = internationalFormatter.input(
    `+${getCountryCallingCode(country)}${digits}`
  );
  const strippedNational = stripInternationalPrefix(country, internationalFormatted);

  if (strippedNational && hasSeparator(strippedNational)) {
    return strippedNational;
  }

  return nationalFormatted;
}

export function normalizeNationalInput(rawValue: string): string {
  return digitsOnly(rawValue);
}

export function getSupportedPhoneCountries(): Country[] {
  return getCountries();
}

export function getPhoneValidationState(
  country: CountryCode,
  nationalDigits: string
): PhoneValidationState {
  const digits = digitsOnly(nationalDigits);

  if (!digits) {
    return "empty";
  }

  const lengthResult = validatePhoneNumberLength(digits, country);

  if (lengthResult === "TOO_LONG") {
    return "too_long";
  }

  if (lengthResult === "TOO_SHORT" || lengthResult === "INVALID_LENGTH") {
    return "incomplete";
  }

  const possibleLengths = getCountryPossibleLengths(country);
  const hasExactSupportedLength = possibleLengths.includes(digits.length);

  if (hasExactSupportedLength && !matchesCountryNationalPattern(country, digits)) {
    return "invalid_prefix";
  }

  const e164 = toE164(country, digits);
  return isValidPhoneNumber(e164) ? "valid" : "invalid";
}

export function formatPhoneNumberForDisplay(
  value: string | null | undefined
): string {
  if (!value || value.trim().length === 0) {
    return "—";
  }

  const parseCandidate = normalizeParseCandidate(value);

  if (!parseCandidate) {
    return "—";
  }

  try {
    const parsed = parsePhoneNumber(parseCandidate);
    return parsed.formatInternational();
  } catch {
    const fallbackFormatter = new AsYouType();
    const fallbackValue = fallbackFormatter.input(parseCandidate);
    if (fallbackValue && fallbackValue !== parseCandidate) {
      return fallbackValue;
    }

    return parseCandidate || "—";
  }
}
