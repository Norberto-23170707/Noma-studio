/** Site URLs — override via VITE_* env at build time. */
export const site = {
  instagram: import.meta.env.VITE_INSTAGRAM_URL ?? "https://instagram.com/nomastudio",
  journal: import.meta.env.VITE_JOURNAL_URL ?? "https://instagram.com/nomastudio",
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL ?? "hola@nomastudio.mx",
} as const;

export const contactMailto = `mailto:${site.contactEmail}`;

export const navLinks = [
  { href: "#coleccion", label: "Colección" },
  { href: "#proceso", label: "Proceso" },
  { href: "#proximo", label: "Próximo" },
  { href: "#contacto", label: "Contacto" },
] as const;
