import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type SelectOption = {
  value: string;
  label: string;
};

interface SelectFieldProps {
  value: string;
  placeholder: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
  hasError?: boolean;
}

export default function SelectField({
  value,
  placeholder,
  options,
  onChange,
  hasError = false,
}: SelectFieldProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        className={cn(
          "h-10 border-border/70 bg-background/80",
          hasError && "border-destructive focus:ring-destructive/30"
        )}
        aria-invalid={hasError}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="border-border/70 bg-background/95 shadow-xl backdrop-blur">
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
