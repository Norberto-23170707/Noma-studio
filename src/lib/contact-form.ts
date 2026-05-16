import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre."),
  email: z.string().trim().email("Introduce un correo válido."),
  message: z.string().trim().min(10, "Cuéntanos un poco más (mínimo 10 caracteres)."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
