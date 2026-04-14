import type { ReactNode } from "react";
import FormFieldLabel from "./FormFieldLabel";

interface FormFieldProps {
  id?: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}

export default function FormField({
  id,
  label,
  required = false,
  error,
  children,
}: FormFieldProps) {
  return (
    <div>
      <FormFieldLabel htmlFor={id} label={label} required={required} />
      {children}
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
