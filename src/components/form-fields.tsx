"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export const fieldClass = "h-12 rounded-none bg-paper px-4 text-base md:text-base";
export const textareaClass = "min-h-28 rounded-none bg-paper px-4 py-3 text-base md:text-base";

/* hidden from people; bots fill it in (isBot in lib/sheet.ts) */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Strona internetowa
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-base">
        {label}
        {optional && <span className="font-normal text-muted-ink">(opcjonalnie)</span>}
      </Label>
      {children}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

export function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="text-sm text-destructive">
      {children}
    </p>
  );
}

export function Consent({ name, checked, onChange, error, children }: { name: string; checked: boolean; onChange: (v: boolean) => void; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-[0.9375rem] leading-snug text-ink-soft">
        <Checkbox
          name={name}
          data-field={name}
          checked={checked}
          onCheckedChange={(v) => onChange(v === true)}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className="mt-0.5 size-5"
        />
        <span>
          {children} <span className="text-destructive">*</span>
        </span>
      </label>
      {error && (
        <div className="mt-1.5 pl-8">
          <FieldError id={`${name}-error`}>{error}</FieldError>
        </div>
      )}
    </div>
  );
}
