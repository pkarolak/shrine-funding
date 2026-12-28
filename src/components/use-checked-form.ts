"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";

import type { FormState } from "@/lib/talent";

type Errors<Field extends string> = Partial<Record<Field, string>>;

/* checks the form in the browser first, focuses the first wrong field, then sends it.
   Submitting through onSubmit keeps what the person typed when the server refuses. */
export function useCheckedForm<Field extends string>(
  submit: (prev: FormState<Field>, form: FormData) => Promise<FormState<Field>>,
  parse: (form: FormData) => { data: unknown } | { errors: Errors<Field> },
  prepare?: (form: FormData) => void,
) {
  const [state, action, pending] = useActionState<FormState<Field>, FormData>(submit as never, { status: "idle" } as never);
  const [clientErrors, setClientErrors] = useState<Errors<Field> | null>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const errors: Errors<Field> = clientErrors ?? (state.status === "error" ? state.fields : undefined) ?? {};

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const element = e.currentTarget;
    const form = new FormData(element);
    const parsed = parse(form);
    if ("errors" in parsed) {
      setClientErrors(parsed.errors);
      element.querySelector<HTMLElement>(`[data-field="${Object.keys(parsed.errors)[0]}"]`)?.focus();
      return;
    }
    setClientErrors(null);
    prepare?.(form);
    form.set("startedAt", String(startedAt.current));
    startTransition(() => action(form));
  };

  const clear = (field: Field) =>
    setClientErrors((current) => {
      const all = current ?? (state.status === "error" ? state.fields : undefined);
      if (!all?.[field]) return current;
      const rest = { ...all };
      delete rest[field];
      return rest;
    });

  const message = Object.keys(errors).length ? "Popraw zaznaczone pola." : state.status === "error" && !state.fields ? state.message : null;

  /* props shared by every text input */
  const input = (field: Field) => ({
    id: field,
    name: field,
    "data-field": field,
    "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onChange: () => clear(field),
  });

  return { state, action, pending, errors, message, onSubmit, clear, input };
}
