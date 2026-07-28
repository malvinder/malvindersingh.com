"use client";

import { useActionState } from "react";
import { submitContactForm } from "@/app/contact/actions";
import { initialContactFormState } from "@/lib/contact";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContactForm,
    initialContactFormState,
  );

  return (
    <form action={formAction} className="max-w-xl space-y-5" noValidate>
      <div>
        <label
          htmlFor="name"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          aria-invalid={Boolean(state.fieldErrors?.name)}
          aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
          className={cn(inputClass, "mt-1.5")}
        />
        {state.fieldErrors?.name && (
          <p id="name-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
            {state.fieldErrors.name[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          aria-invalid={Boolean(state.fieldErrors?.email)}
          aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
          className={cn(inputClass, "mt-1.5")}
        />
        {state.fieldErrors?.email && (
          <p id="email-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
            {state.fieldErrors.email[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="subject"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          aria-invalid={Boolean(state.fieldErrors?.subject)}
          aria-describedby={state.fieldErrors?.subject ? "subject-error" : undefined}
          className={cn(inputClass, "mt-1.5")}
        />
        {state.fieldErrors?.subject && (
          <p id="subject-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
            {state.fieldErrors.subject[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={state.fieldErrors?.message ? "message-error" : undefined}
          className={cn(inputClass, "mt-1.5")}
        />
        {state.fieldErrors?.message && (
          <p id="message-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
            {state.fieldErrors.message[0]}
          </p>
        )}
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>

      {state.status !== "idle" && (
        <p
          role="status"
          aria-live="polite"
          className={cn(
            "text-sm font-medium",
            state.status === "success"
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-red-600 dark:text-red-400",
          )}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
