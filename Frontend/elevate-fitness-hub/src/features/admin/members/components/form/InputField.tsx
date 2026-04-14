import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface InputFieldProps {
  id: string;
  name: string;
  type?: "text" | "email" | "date";
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  required?: boolean;
}

export default function InputField({
  id,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  hasError = false,
  required = false,
}: InputFieldProps) {
  return (
    <Input
      id={id}
      name={name}
      type={type}
      value={value}
      placeholder={placeholder}
      required={required}
      aria-invalid={hasError}
      className={cn(
        "h-10 border-border/70 bg-background/80",
        hasError && "border-destructive focus-visible:ring-destructive/30"
      )}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
