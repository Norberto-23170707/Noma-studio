import { z } from "zod";

export const newsletterEmailSchema = z
  .string()
  .trim()
  .min(1, "Introduce tu correo.")
  .email("Introduce un correo válido.");

export const newsletterInputSchema = z.object({
  email: newsletterEmailSchema,
});

export type NewsletterInput = z.infer<typeof newsletterInputSchema>;

export const NEWSLETTER_STORAGE_KEY = "noma-newsletter-subscribed";

export function hasSubscribedLocally() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(NEWSLETTER_STORAGE_KEY) === "1";
}

export function markSubscribedLocally() {
  localStorage.setItem(NEWSLETTER_STORAGE_KEY, "1");
}
