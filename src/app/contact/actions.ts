"use server";

import { z } from "zod";
import { Resend } from "resend";
import { siteConfig } from "@/content/site";
import { contactFormSchema, type ContactFormState } from "@/lib/contact";

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const parsed = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the errors below and try again.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    return {
      status: "error",
      message: `The contact form isn't wired up to an email provider yet. Reach me directly at ${siteConfig.author.email} in the meantime.`,
    };
  }

  const { name, email, subject, message } = parsed.data;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `[${siteConfig.shortName} site] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    if (error) {
      return {
        status: "error",
        message: "Something went wrong sending your message. Please try again shortly.",
      };
    }

    return {
      status: "success",
      message: "Thanks — your message is on its way. I'll get back to you soon.",
    };
  } catch {
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try again shortly.",
    };
  }
}
