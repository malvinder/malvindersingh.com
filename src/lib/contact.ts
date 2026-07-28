import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please enter a subject.").max(150),
  message: z.string().trim().min(10, "Please write a bit more — at least 10 characters."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof ContactFormValues, string[]>>;
}

export const initialContactFormState: ContactFormState = { status: "idle" };
