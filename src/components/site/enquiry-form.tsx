"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition, type ReactNode } from "react";
import { sendEnquiry } from "@/app/(site)/contact/actions";
import { enquiryForm as copy } from "@/copy/contact-cta";
import {
  ENQUIRY_FIELDS,
  readEnquiry,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button-link";

/**
 * Figma "Input field" (Type Text / Select / Textarea; State Default, Focus =
 * 2 px Ink border, Error = Laterite border + Laterite message). 52 px fields,
 * 14/16 padding, Geist/Small text, 8 px label gap, 16 px between fields.
 */
const fieldBox =
  "w-full border bg-paper px-4 text-small text-ink outline-none placeholder:text-stone focus:border-ink focus:shadow-[inset_0_0_0_1px_var(--color-ink)]";

function Field({
  name,
  label,
  error,
  children,
}: {
  name: EnquiryField;
  label: string;
  error?: string;
  children: (props: {
    id: string;
    name: EnquiryField;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
    className: string;
  }) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-small">
        {label}
      </label>
      {children({
        id,
        name,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        // An invalid field stays Laterite while focused (2 px, like Focus),
        // so the error still reads when the form moves focus to it.
        className: cn(
          fieldBox,
          error
            ? "border-laterite focus:border-laterite focus:shadow-[inset_0_0_0_1px_var(--color-laterite)]"
            : "border-ink",
        ),
      })}
      {error ? (
        <p id={errorId} className="text-small text-laterite">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * The enquiry form (homepage CTA, site-page contact blocks and /contact).
 * Checks the fields in the browser, then sends them to the `sendEnquiry`
 * server action, which checks them again with the same rules
 * (src/lib/enquiry.ts). Invalid fields get the Figma error state and the
 * first one takes focus; a sent note goes to Contact · Sent, as in the
 * Figma prototype (every Send enquiry → Contact · Sent).
 */
export function EnquiryForm({ className }: { className?: string }) {
  const router = useRouter();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [pending, startTransition] = useTransition();

  const showErrors = (form: HTMLFormElement, next: EnquiryErrors) => {
    setErrors(next);
    const first = ENQUIRY_FIELDS.find((k) => next[k]);
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const result = validateEnquiry(readEnquiry(data));
    showErrors(form, result.errors);
    if (!result.ok) return;
    startTransition(async () => {
      const sent = await sendEnquiry(data);
      if (sent.ok) router.push(copy.sentHref);
      else showErrors(form, sent.errors);
    });
  };

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className={cn("flex flex-col gap-4", className)}
    >
      <Field name="name" label={copy.name.label} error={errors.name}>
        {(p) => (
          <input
            {...p}
            type="text"
            autoComplete="name"
            placeholder={copy.name.placeholder}
            className={cn(p.className, "h-[52px]")}
          />
        )}
      </Field>
      <Field name="email" label={copy.email.label} error={errors.email}>
        {(p) => (
          <input
            {...p}
            type="email"
            autoComplete="email"
            placeholder={copy.email.placeholder}
            className={cn(p.className, "h-[52px]")}
          />
        )}
      </Field>
      <Field name="phone" label={copy.phone.label} error={errors.phone}>
        {(p) => (
          <input
            {...p}
            type="tel"
            autoComplete="tel"
            placeholder={copy.phone.placeholder}
            className={cn(p.className, "h-[52px]")}
          />
        )}
      </Field>
      <Field name="service" label={copy.service.label}>
        {(p) => (
          <div className="relative">
            <select
              {...p}
              defaultValue=""
              className={cn(
                p.className,
                "h-[52px] cursor-pointer appearance-none pr-10 has-[option[value='']:checked]:text-stone",
              )}
            >
              <option value="" disabled>
                {copy.service.placeholder}
              </option>
              {copy.service.options.map((o) => (
                <option key={o} value={o} className="text-ink">
                  {o}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              width="10"
              height="5"
              viewBox="0 0 10 5"
              className="pointer-events-none absolute top-1/2 right-[17px] -translate-y-1/2 overflow-visible"
            >
              <path
                d="M0 0L5 5L10 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
              />
            </svg>
          </div>
        )}
      </Field>
      <Field name="message" label={copy.message.label} error={errors.message}>
        {(p) => (
          <textarea
            {...p}
            placeholder={copy.message.placeholder}
            className={cn(p.className, "h-[120px] resize-y py-[14px]")}
          />
        )}
      </Field>
      <button
        type="submit"
        aria-disabled={pending}
        className={cn(
          buttonStyles.base,
          buttonStyles.primary,
          "mt-6 w-full cursor-pointer lg:w-auto lg:self-start",
        )}
      >
        {pending ? copy.sending : copy.submit}
      </button>
    </form>
  );
}
