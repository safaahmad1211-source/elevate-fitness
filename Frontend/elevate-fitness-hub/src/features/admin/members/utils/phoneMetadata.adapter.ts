import type { CountryCode } from "libphonenumber-js/max";
import metadata from "libphonenumber-js/metadata.max.json";

type CountryMetadataEntry = [
  string,
  string,
  string,
  number[],
  unknown?,
  string?,
  unknown?,
  unknown?,
  unknown?,
  unknown?,
  unknown?,
  unknown?
];

type MetadataCountries = Record<string, unknown>;

type MetadataLike = {
  countries?: MetadataCountries;
};

function isCountryMetadataEntry(value: unknown): value is CountryMetadataEntry {
  return (
    Array.isArray(value) &&
    typeof value[0] === "string" &&
    typeof value[1] === "string" &&
    typeof value[2] === "string" &&
    Array.isArray(value[3])
  );
}

const metadataLike = metadata as MetadataLike;
const metadataByCountry = metadataLike.countries ?? {};

function getCountryEntry(country: CountryCode): CountryMetadataEntry | null {
  const entry = metadataByCountry[country];

  if (!isCountryMetadataEntry(entry)) {
    return null;
  }

  return entry;
}

export function getCountryPossibleLengths(country: CountryCode): number[] {
  const entry = getCountryEntry(country);

  if (!entry) {
    return [];
  }

  const lengths = entry[3] ?? [];
  return Array.from(new Set(lengths)).sort((a, b) => a - b);
}

export function getCountryNationalPattern(country: CountryCode): RegExp | null {
  const entry = getCountryEntry(country);

  if (!entry) {
    return null;
  }

  const source = entry[2];

  try {
    return new RegExp(`^(?:${source})$`);
  } catch {
    return null;
  }
}

export function matchesCountryNationalPattern(
  country: CountryCode,
  nationalDigits: string
): boolean {
  const pattern = getCountryNationalPattern(country);

  if (!pattern) {
    return true;
  }

  return pattern.test(nationalDigits);
}