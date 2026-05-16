import { createServerFn } from "@tanstack/react-start";
import { newsletterInputSchema } from "@/lib/newsletter";

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => newsletterInputSchema.parse(data))
  .handler(async ({ data }) => {
    const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, source: "noma-studio-landing" }),
      });
      if (!res.ok) {
        throw new Error("Newsletter webhook failed");
      }
    }
    return { ok: true as const };
  });
