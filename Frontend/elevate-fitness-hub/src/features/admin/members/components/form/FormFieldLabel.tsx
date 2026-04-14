interface FormFieldLabelProps {
  htmlFor?: string;
  label: string;
  required?: boolean;
}

export default function FormFieldLabel({
  htmlFor,
  label,
  required = false,
}: FormFieldLabelProps) {
  return (
    <div className="mb-1.5 flex items-center justify-between gap-3">
      <label
        htmlFor={htmlFor}
        className="text-sm font-medium text-foreground"
      >
        {label}
      </label>
      <span className="text-2xs font-medium uppercase tracking-wide text-muted-foreground/90">
        {required ? "Required" : "Optional"}
      </span>
    </div>
  );
}
