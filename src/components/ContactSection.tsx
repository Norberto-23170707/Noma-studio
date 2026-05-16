import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FadeInUp } from "@/components/FadeInUp";
import { contactFormSchema, type ContactFormValues } from "@/lib/contact-form";

const fieldClass =
  "bg-transparent w-full text-sm outline-none placeholder:text-muted-foreground/50 italic font-display border-0 border-b border-foreground/30 rounded-none px-0 pb-3 shadow-none focus-visible:ring-0 focus-visible:border-foreground transition-colors disabled:opacity-50";

const labelClass = "font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (_values: ContactFormValues) => {
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      form.reset();
    }, 800);
  };

  return (
    <FadeInUp id="contacto" className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-28 md:py-36">
        <div className="max-w-xl mx-auto text-center mb-14">
          <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
            Contacto
          </span>
          <h2 className="font-display text-4xl md:text-5xl italic mt-6 mb-6 text-balance leading-[1.05]">
            Escríbenos desde el taller.
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            Consultas sobre piezas, pedidos especiales o visitas al atelier en Roma Norte.
          </p>
        </div>

        {submitted ? (
          <p className="max-w-md mx-auto text-center text-xs text-muted-foreground italic font-display animate-fade-up">
            Gracias por escribir. Te responderemos pronto desde el taller.
          </p>
        ) : (
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="max-w-md mx-auto space-y-10"
              noValidate
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>Nombre</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="text"
                        autoComplete="name"
                        placeholder="Tu nombre"
                        disabled={isSubmitting}
                        className={fieldClass}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-muted-foreground italic font-display font-normal" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>Correo</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="email"
                        autoComplete="email"
                        placeholder="tu@correo.mx"
                        disabled={isSubmitting}
                        className={fieldClass}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-muted-foreground italic font-display font-normal" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>Mensaje</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={4}
                        placeholder="¿En qué podemos ayudarte?"
                        disabled={isSubmitting}
                        className={`${fieldClass} min-h-[100px] resize-none`}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-muted-foreground italic font-display font-normal" />
                  </FormItem>
                )}
              />
              <div className="text-center pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="text-[10px] uppercase tracking-[0.3em] font-semibold hover:opacity-50 transition-opacity disabled:opacity-30"
                >
                  {isSubmitting ? "Enviando…" : "Enviar mensaje"}
                </button>
              </div>
            </form>
          </Form>
        )}
      </div>
    </FadeInUp>
  );
}
