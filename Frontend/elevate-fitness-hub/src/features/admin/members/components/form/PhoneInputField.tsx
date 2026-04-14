import { useEffect, useMemo, useRef, useState } from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import {
  type Country,
  getCountryCallingCode,
} from "react-phone-number-input";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ScrollArea,
} from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  formatNational,
  getInitialPhoneState,
  getPhoneValidationState,
  getSupportedPhoneCountries,
  normalizeNationalInput,
  toE164,
  trimToCountryMaxDigits,
} from "../../utils/phone.utils";

interface PhoneInputFieldProps {
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  defaultCountry?: Country;
}

type CountryOption = {
  code: Country;
  label: string;
  dialCode: string;
};

function getCountryLabel(countryCode: Country): string {
  try {
    const displayNames = new Intl.DisplayNames(["en"], { type: "region" });
    return displayNames.of(countryCode) ?? countryCode;
  } catch {
    return countryCode;
  }
}

export default function PhoneInputField({
  value,
  onChange,
  hasError = false,
  defaultCountry = "US",
}: PhoneInputFieldProps) {
  const [countryPickerOpen, setCountryPickerOpen] = useState(false);
  const [phoneFieldTouched, setPhoneFieldTouched] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const lastEmittedValueRef = useRef<string>("");
  const [country, setCountry] = useState<Country>(defaultCountry);
  const [nationalDigits, setNationalDigits] = useState("");

  const countryOptions = useMemo<CountryOption[]>(
    () =>
      getSupportedPhoneCountries().map((code) => ({
        code,
        label: getCountryLabel(code),
        dialCode: `+${getCountryCallingCode(code)}`,
      })),
    []
  );

  const selectedCountry = countryOptions.find((option) => option.code === country);

  const filteredCountryOptions = useMemo(() => {
    const normalizedSearch = countrySearch.trim().toLowerCase();

    if (!normalizedSearch) {
      return countryOptions;
    }

    return countryOptions.filter((option) => {
      return (
        option.label.toLowerCase().includes(normalizedSearch) ||
        option.code.toLowerCase().includes(normalizedSearch) ||
        option.dialCode.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [countryOptions, countrySearch]);

  useEffect(() => {
    if (!countryPickerOpen) {
      setCountrySearch("");
      return;
    }

    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, [countryPickerOpen]);

  useEffect(() => {
    if (value === lastEmittedValueRef.current) {
      return;
    }

    const initialState = getInitialPhoneState(value, country);
    const normalizedDigits = trimToCountryMaxDigits(
      initialState.country,
      initialState.nationalDigits
    );

    setCountry((previousCountry) =>
      previousCountry === initialState.country ? previousCountry : initialState.country
    );
    setNationalDigits((previousDigits) =>
      previousDigits === normalizedDigits ? previousDigits : normalizedDigits
    );
  }, [value, country]);

  const displayedNationalNumber = useMemo(
    () => formatNational(country, nationalDigits),
    [country, nationalDigits]
  );

  const validationState = useMemo(
    () => getPhoneValidationState(country, nationalDigits),
    [country, nationalDigits]
  );

  const showInlinePhoneError =
    phoneFieldTouched &&
    validationState !== "empty" &&
    validationState !== "valid" &&
    !hasError;

  const inlinePhoneMessage =
    validationState === "incomplete"
      ? "Phone number is incomplete."
      : validationState === "too_long"
      ? "Phone number exceeds allowed length."
      : validationState === "invalid_prefix"
      ? "Phone number prefix is invalid for selected country."
      : validationState === "invalid"
      ? "Phone number is not valid for selected country."
      : "";

  const emitPhoneValue = (nextCountry: Country, nextNationalDigits: string) => {
    const strictDigits = trimToCountryMaxDigits(nextCountry, nextNationalDigits);
    setNationalDigits(strictDigits);
    const nextE164 = toE164(nextCountry, strictDigits);
    lastEmittedValueRef.current = nextE164;
    onChange(nextE164);
  };

  return (
    <div className="space-y-1.5">
      <div
        className={cn(
          "flex h-10 w-full items-center overflow-hidden rounded-md border border-border/70 bg-background/80",
          "focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/25",
          (hasError || showInlinePhoneError) &&
            "border-destructive focus-within:border-destructive focus-within:ring-destructive/25"
        )}
      >
        <PopoverPrimitive.Root
          open={countryPickerOpen}
          onOpenChange={setCountryPickerOpen}
        >
          <PopoverPrimitive.Trigger asChild>
            <Button
              type="button"
              variant="ghost"
              role="combobox"
              aria-label="Select country code"
              aria-expanded={countryPickerOpen}
              className={cn(
                "h-full w-[210px] justify-between rounded-none border-0 border-r border-border/70 px-3",
                "bg-transparent text-foreground hover:bg-secondary/30 focus-visible:ring-0 focus-visible:ring-offset-0"
              )}
            >
              <span className="truncate text-sm font-normal">
                {selectedCountry
                  ? `${selectedCountry.label} (${selectedCountry.dialCode})`
                  : "Select country"}
              </span>
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-60" />
            </Button>
          </PopoverPrimitive.Trigger>

          <PopoverPrimitive.Content
            align="start"
            sideOffset={6}
            className="z-[90] w-[320px] rounded-md border border-border/70 bg-background/95 p-0 shadow-xl backdrop-blur outline-none"
          >
            <div className="border-b border-border/60 px-3 py-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  ref={searchInputRef}
                  value={countrySearch}
                  onChange={(event) => setCountrySearch(event.target.value)}
                  placeholder="Search country or code..."
                  className="h-9 border-border/60 bg-background/70 pl-8 text-sm"
                />
              </div>
            </div>

            <ScrollArea className="h-72">
              {filteredCountryOptions.length === 0 ? (
                <p className="px-3 py-4 text-sm text-muted-foreground">
                  No country found.
                </p>
              ) : (
                <div className="p-1">
                  {filteredCountryOptions.map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => {
                        setCountry(option.code);
                        emitPhoneValue(option.code, nationalDigits);
                        setCountryPickerOpen(false);
                      }}
                      className="flex w-full items-center rounded-sm px-2 py-2 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          option.code === country ? "opacity-100" : "opacity-0"
                        )}
                      />
                      <span className="truncate">{option.label}</span>
                      <span className="ml-auto text-muted-foreground">
                        {option.dialCode}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </ScrollArea>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Root>

        <input
          value={displayedNationalNumber}
          onChange={(event) => {
            const normalizedDigits = normalizeNationalInput(event.target.value);
            emitPhoneValue(country, normalizedDigits);
          }}
          onBlur={() => {
            setPhoneFieldTouched(true);
          }}
          onPaste={(event) => {
            event.preventDefault();
            const pastedText = event.clipboardData.getData("text") ?? "";
            const initialState = getInitialPhoneState(pastedText, country);
            setCountry(initialState.country);
            emitPhoneValue(initialState.country, initialState.nationalDigits);
          }}
          inputMode="tel"
          autoComplete="tel-national"
          className="h-10 w-full border-0 bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
          placeholder="Enter phone number"
        />
      </div>

      {showInlinePhoneError && (
        <p className="text-xs text-destructive">{inlinePhoneMessage}</p>
      )}
    </div>
  );
}
