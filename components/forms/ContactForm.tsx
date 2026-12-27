"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { serviceSelectOptions } from "@/content/services";
import { site } from "@/content/site";
import type { UiText } from "@/content/translations-ui";
import { useLocale, useT } from "@/lib/i18n-client";
import { contactFormSchema, type ContactFormInput } from "@/lib/validation";
import { buildQuoteWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

type RequestType = ContactFormInput["requestType"];

type ContactFormProps = {
  defaultType?: RequestType;
  defaultService?: string;
};

type SubmitState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: UiText; code?: string };

export function ContactForm({
  defaultType = "message",
  defaultService,
}: ContactFormProps) {
  const t = useT();
  const locale = useLocale();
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
      requestType: defaultType,
      fullName: "",
      organisation: "",
      email: "",
      emailConfirm: "",
      phone: "",
      service: initialService as ContactFormInput["service"],
      period: "",
      participants: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  const isQuote = useWatch({ control, name: "requestType" }) === "devis";
  const serviceValue = useWatch({ control, name: "service" });
  const selected = serviceSelectOptions.find(
    (option) => option.value === serviceValue,
  );
  const whatsappHref = buildWhatsAppUrl(
    isQuote
      ? buildQuoteWhatsAppMessage(t, selected && t(selected.label))
      : undefined,
  );

  // Les messages de validation sont rédigés en français dans lib/validation.ts.
  const errorText = (message?: string) => message && t(message as UiText);

  const onSubmit = handleSubmit(async (values) => {
    setSubmitState({ status: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: UiText;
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
        requestType: values.requestType,
        fullName: "",
        organisation: "",
        email: "",
        emailConfirm: "",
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
      <div className="quote-form" role="status">
        <h2 className="wide">{t(site.contactPage.form.successTitle)}</h2>
        <p className="wide">{t(site.contactPage.form.successMessage)}</p>
        <div className="wide flex flex-wrap gap-3">
          <button
            type="button"
            className="form-button"
            onClick={() => setSubmitState({ status: "idle" })}
          >
            {t(site.contactPage.form.successAnother)}
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="form-button dark"
          >
            {t(site.contactPage.whatsappCta.label)}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form id="formulaire" className="quote-form" onSubmit={onSubmit} noValidate>
      <fieldset className="wide">
        <legend>{t(site.contactPage.form.typeLegend)}</legend>
        <div className="choices">
          {site.contactPage.form.types.map((type) => (
            <label key={type.value} className="choice">
              <input
                type="radio"
                value={type.value}
                {...register("requestType")}
              />
              {t(type.label)}
            </label>
          ))}
        </div>
      </fieldset>
      <p className="wide" style={{ color: "#4A5A6A" }}>
        {t(site.contactPage.form.requiredNote)}
      </p>
      <Field
        id="fullName"
        label={`${t(site.contactPage.form.fullName)} *`}
        error={errorText(errors.fullName?.message)}
      >
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          {...register("fullName")}
        />
      </Field>
      <Field
        id="organisation"
        label={t(site.contactPage.form.organisation)}
        error={errorText(errors.organisation?.message)}
      >
        <input
          id="organisation"
          type="text"
          autoComplete="organization"
          aria-invalid={Boolean(errors.organisation)}
          aria-describedby={
            errors.organisation ? "organisation-error" : undefined
          }
          {...register("organisation")}
        />
      </Field>
      <Field
        id="email"
        label={`${t(site.contactPage.form.email)} *`}
        error={errorText(errors.email?.message)}
      >
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
      </Field>
      <Field
        id="emailConfirm"
        label={`${t(site.contactPage.form.emailConfirm)} *`}
        error={errorText(errors.emailConfirm?.message)}
      >
        <input
          id="emailConfirm"
          type="email"
          autoComplete="off"
          aria-invalid={Boolean(errors.emailConfirm)}
          aria-describedby={
            errors.emailConfirm ? "emailConfirm-error" : undefined
          }
          {...register("emailConfirm")}
        />
      </Field>
      <Field
        id="phone"
        label={t(site.contactPage.form.phone)}
        error={errorText(errors.phone?.message)}
      >
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          {...register("phone")}
        />
      </Field>
      {isQuote ? (
        <>
          <Field
            id="service"
            label={`${t(site.contactPage.form.service)} *`}
            error={errorText(errors.service?.message)}
          >
            <select
              id="service"
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "service-error" : undefined}
              {...register("service")}
            >
              <option value="" disabled>
                {t(site.ui.selectService)}
              </option>
              {serviceSelectOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.label)}
                </option>
              ))}
            </select>
          </Field>
          <Field
            id="period"
            label={t(site.contactPage.form.period)}
            error={errorText(errors.period?.message)}
          >
            <input
              id="period"
              type="text"
              aria-invalid={Boolean(errors.period)}
              aria-describedby={errors.period ? "period-error" : undefined}
              {...register("period")}
            />
          </Field>
          <Field
            id="participants"
            label={t(site.contactPage.form.participants)}
            error={errorText(errors.participants?.message)}
            wide
          >
            <input
              id="participants"
              type="text"
              inputMode="numeric"
              aria-invalid={Boolean(errors.participants)}
              aria-describedby={
                errors.participants ? "participants-error" : undefined
              }
              {...register("participants")}
            />
          </Field>
        </>
      ) : null}
      <Field
        id="message"
        label={`${
          isQuote
            ? t(site.contactPage.form.messageQuote)
            : site.contactPage.form.message
        } *`}
        error={errorText(errors.message?.message)}
        wide
      >
        <textarea
          id="message"
          rows={5}
          style={{ resize: "vertical" }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
      </Field>

      <div className="wide">
        <label className="flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            className="h-5.5 w-5.5 flex-none"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            {...register("consent")}
          />
          <span>{t(site.contactPage.form.consent)}</span>
        </label>
        {errors.consent?.message ? (
          <p id="consent-error" className="error" role="alert">
            {errorText(errors.consent.message)}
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

      {submitState.status === "error" ? (
        <div className="error wide" role="alert">
          <p style={{ fontWeight: 600 }}>
            {t(site.contactPage.form.errorTitle)}
          </p>
          <p>{t(submitState.message)}</p>
        </div>
      ) : null}

      <div className="wide flex flex-wrap gap-3">
        <button type="submit" className="form-button" disabled={isSubmitting}>
          {isSubmitting
            ? t(site.contactPage.form.submitting)
            : isQuote
              ? t(site.contactPage.form.submitQuote)
              : t(site.contactPage.form.submit)}
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="form-button dark"
        >
          {t(site.contactPage.whatsappCta.label)}
        </a>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  wide,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? "field wide" : "field"}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
