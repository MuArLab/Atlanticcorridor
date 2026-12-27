import { NextResponse } from "next/server";
import { Resend } from "resend";
import type { UiText } from "@/content/translations-ui";
import { buildContactEmail } from "@/lib/contact-email";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactFormSchema } from "@/lib/validation";

export const runtime = "nodejs";

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`contact:${ip}`);

  if (!rate.ok) {
    return NextResponse.json(
      {
        ok: false,
        code: "rate_limited",
        message:
          "Trop de demandes ont été envoyées. Merci de réessayer dans quelques minutes, ou contactez-nous sur WhatsApp." satisfies UiText,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil(rate.retryAfterMs / 1000)),
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "invalid_json",
        message: "Requête invalide." satisfies UiText,
      },
      { status: 400 },
    );
  }

  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "validation_error",
        message: "Veuillez vérifier les champs du formulaire." satisfies UiText,
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  // Honeypot filled → pretend success (do not tip off bots).
  if (parsed.data.website?.trim()) {
    console.warn("[contact] Honeypot triggered — submission ignored.", { ip });
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    console.error(
      "[contact] Missing email configuration. Set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.",
      {
        hasApiKey: Boolean(apiKey),
        hasToEmail: Boolean(toEmail),
        hasFromEmail: Boolean(fromEmail),
      },
    );

    return NextResponse.json(
      {
        ok: false,
        code: "email_not_configured",
        message:
          "L'envoi par email n'est pas encore configuré. Merci de nous écrire sur WhatsApp." satisfies UiText,
      },
      { status: 503 },
    );
  }

  const email = buildContactEmail(parsed.data);
  const resend = new Resend(apiKey);

  try {
    const result = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: parsed.data.email,
      subject: email.subject,
      text: email.text,
      html: email.html,
    });

    if (result.error) {
      console.error("[contact] Resend error:", result.error);
      return NextResponse.json(
        {
          ok: false,
          code: "email_failed",
          message:
            "Nous n'avons pas pu envoyer votre demande. Réessayez ou contactez-nous sur WhatsApp." satisfies UiText,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, id: result.data?.id ?? null });
  } catch (error) {
    console.error("[contact] Unexpected email failure:", error);
    return NextResponse.json(
      {
        ok: false,
        code: "email_failed",
        message:
          "Nous n'avons pas pu envoyer votre demande. Réessayez ou contactez-nous sur WhatsApp." satisfies UiText,
      },
      { status: 502 },
    );
  }
}
