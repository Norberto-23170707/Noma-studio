import type { Config } from "@netlify/functions";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
});

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Correo no válido." }, { status: 400 });
  }

  const webhookUrl = Netlify.env.get("NEWSLETTER_WEBHOOK_URL");
  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: parsed.data.email, source: "noma-studio-landing" }),
    });
    if (!res.ok) {
      return Response.json({ error: "Newsletter webhook failed" }, { status: 502 });
    }
  }

  return Response.json({ ok: true });
};

export const config: Config = {
  path: "/api/subscribe-newsletter",
  method: "POST",
};
