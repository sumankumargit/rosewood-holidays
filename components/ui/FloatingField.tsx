"use client";

import { useId } from "react";

type FloatingInputProps = {
  label: string;
  name?: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  min?: string;
  max?: string;
  disabled?: boolean;
  className?: string;
};

export function FloatingInput({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  required,
  autoComplete,
  placeholder = " ",
  inputMode,
  min,
  max,
  disabled,
  className = "",
}: FloatingInputProps) {
  const id = useId();
  const errorId = `${id}-err`;
  const floated = Boolean(value) || type === "date" || type === "time";

  return (
    <div className={`rw-field ${className}`}>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        min={min}
        max={max}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`rw-field-input ${error ? "!border-danger" : ""} ${disabled ? "opacity-60 cursor-not-allowed bg-sand/60" : ""}`}
      />
      <label
        htmlFor={id}
        className="rw-field-label"
        data-floated={floated ? "true" : "false"}
      >
        {label}
        {required ? " *" : ""}
      </label>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

type FloatingSelectProps = {
  label: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  error?: string;
  required?: boolean;
  className?: string;
};

export function FloatingSelect({
  label,
  name,
  value,
  onChange,
  options,
  error,
  required,
  className = "",
}: FloatingSelectProps) {
  const id = useId();
  const errorId = `${id}-err`;

  return (
    <div className={`rw-field ${className}`}>
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`rw-field-input appearance-none pr-9 ${error ? "!border-danger" : ""}`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <label htmlFor={id} className="rw-field-label" data-floated="true">
        {label}
        {required ? " *" : ""}
      </label>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-text-muted text-xs"
      >
        ▾
      </span>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

type FloatingTextareaProps = {
  label: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  error?: string;
  required?: boolean;
  className?: string;
};

export function FloatingTextarea({
  label,
  name,
  value,
  onChange,
  rows = 3,
  error,
  required,
  className = "",
}: FloatingTextareaProps) {
  const id = useId();
  const errorId = `${id}-err`;

  return (
    <div className={`rw-field ${className}`}>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`rw-field-input min-h-[104px] resize-y pt-6 ${error ? "!border-danger" : ""}`}
      />
      <label
        htmlFor={id}
        className="rw-field-label"
        data-floated={value ? "true" : "false"}
      >
        {label}
        {required ? " *" : ""}
      </label>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
