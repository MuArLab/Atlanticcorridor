"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { serviceSelectOptions } from "@/content/services";
import { site } from "@/content/site";
import {
  contactFormSchema,
  type ContactFormInput,
} from "@/lib/validation";
import {
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type ContactFormProps = {
  defaultService?: string;
};

type SubmitState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; code?: string };

export function ContactForm({ defaultService }: ContactFormProps) {
  const initialService = useMemo(() => {
    const match = serviceSelectOptions.find(
      (option) => option.value === defaultService,
    );
    return match?.value ?? "";
  }, [defaultService]);

  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      organisation: "",
      email: "",
      phone: "",
      service: initialService as ContactFormInput["service"],
      period: "",
      participants: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  const serviceValue = useWatch({ control, name: "service" });
  const selectedLabel =
    serviceSelectOptions.find((option) => option.value === serviceValue)
      ?.label ?? undefined;
  const whatsappHref = buildWhatsAppUrl(
    buildQuoteWhatsAppMessage(selectedLabel),
  );

  const onSubmit = handleSubmit(async (values) => {
    setSubmitState({ status: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        code?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setSubmitState({
          status: "error",
          code: payload?.code,
          message:
            payload?.message ||
            (payload?.code === "email_not_configured"
              ? site.contactPage.form.errorConfigMessage
              : site.contactPage.form.errorMessage),
        });
        return;
      }

      setSubmitState({ status: "success" });
      reset({
        fullName: "",
        organisation: "",
        email: "",
        phone: "",
        service: initialService as ContactFormInput["service"],
        period: "",
        participants: "",
        message: "",
        consent: false,
        website: "",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: site.contactPage.form.errorMessage,
      });
    }
  });

  if (submitState.status === "success") {
    return (
      <div
        className="rounded-2xl border border-lagoon-500/30 bg-white p-6 shadow-sm"
        role="status"
      >
        <h3 className="font-serif text-2xl text-ocean-900">
          {site.contactPage.form.successTitle}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {site.contactPage.form.successMessage}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setSubmitState({ status: "idle" })}
          >
            {site.contactPage.form.successAnother}
          </Button>
          <Button href={whatsappHref} variant="whatsapp" external>
            {site.contactPage.whatsappCta.label}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="fullName"
          label={`${site.contactPage.form.fullName}*`}
          error={errors.fullName?.message}
        >
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            className={inputClassName}
            aria-invalid={Boolean(errors.fullName)}
            {...register("fullName")}
          />
        </Field>
        <Field
          id="organisation"
          label={site.contactPage.form.organisation}
          error={errors.organisation?.message}
        >
          <input
            id="organisation"
            type="text"
            autoComplete="organization"
            className={inputClassName}
            {...register("organisation")}
          />
        </Field>
        <Field
          id="email"
          label={`${site.contactPage.form.email}*`}
          error={errors.email?.message}
        >
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClassName}
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
        </Field>
        <Field
          id="phone"
          label={site.contactPage.form.phone}
          error={errors.phone?.message}
        >
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={inputClassName}
            {...register("phone")}
          />
        </Field>
      </div>

      <Field
        id="service"
        label={`${site.contactPage.form.service}*`}
        error={errors.service?.message}
      >
        <select
          id="service"
          className={inputClassName}
          aria-invalid={Boolean(errors.service)}
          {...register("service")}
        >
          <option value="" disabled>
            {site.ui.selectService}
          </option>
          {serviceSelectOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="period"
          label={site.contactPage.form.period}
          error={errors.period?.message}
        >
          <input
            id="period"
            type="text"
            className={inputClassName}
            {...register("period")}
          />
        </Field>
        <Field
          id="participants"
          label={site.contactPage.form.participants}
          error={errors.participants?.message}
        >
          <input
            id="participants"
            type="text"
            inputMode="numeric"
            className={inputClassName}
            {...register("participants")}
          />
        </Field>
      </div>

      <Field
        id="message"
        label={`${site.contactPage.form.message}*`}
        error={errors.message?.message}
      >
        <textarea
          id="message"
          rows={6}
          className={cn(inputClassName, "resize-y")}
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm text-ink">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-sand-200 text-ocean-900 focus:ring-lagoon-500"
            aria-invalid={Boolean(errors.consent)}
            {...register("consent")}
          />
          <span>{site.contactPage.form.consent}</span>
        </label>
        {errors.consent?.message ? (
          <p className="mt-2 text-sm text-red-700" role="alert">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Site web</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <p className="text-xs text-muted">{site.contactPage.form.requiredNote}</p>

      {submitState.status === "error" ? (
        <div
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          <p className="font-medium">{site.contactPage.form.errorTitle}</p>
          <p className="mt-1">{submitState.message}</p>
          <div className="mt-3">
            <Button href={whatsappHref} variant="whatsapp" external>
              {site.contactPage.whatsappCta.label}
            </Button>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="submit"
          className="sm:min-w-48"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? site.contactPage.form.submitting
            : site.contactPage.form.submit}
        </Button>
        <Button href={whatsappHref} variant="whatsapp" external>
          {site.contactPage.whatsappCta.label}
        </Button>
      </div>
    </form>
  );
}

const inputClassName =
  "w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none transition focus:border-lagoon-500 focus:ring-2 focus:ring-lagoon-500/20";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-ocean-900">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
