import { z } from "zod";

export const ROLES = ["Angehörige oder Angehöriger", "Von einer Agentur", "Von einem Unternehmen", "Pflege- oder Betreuungskraft"] as const;
export const INTERESTS = ["Familienseminar", "Kostenloses Gespräch", "Schulung oder Vortrag", "Etwas anderem"] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Telefonnummer: mindestens 6 Ziffern, sonst nur + / ( ) - und Leerzeichen.
const PHONE = /^\+?[\d\s()/-]{6,30}$/;

export const isEmail = (v: string) => EMAIL.test(v.trim());
export const isEmailOrPhone = (v: string) => {
  const t = v.trim();
  return EMAIL.test(t) || (PHONE.test(t) && t.replace(/\D/g, "").length >= 6);
};

export const contactSchema = z.object({
  role: z.enum(ROLES),
  interest: z.enum(INTERESTS),
  name: z.string().trim().min(1, "Bitte gib deinen Namen ein.").max(100, "Der Name darf höchstens 100 Zeichen haben."),
  contact: z.string().trim().max(255).refine(isEmailOrPhone, "Bitte gib eine gültige E-Mail-Adresse oder Telefonnummer ein."),
  message: z.string().trim().min(10, "Deine Nachricht sollte mindestens 10 Zeichen haben.").max(2000, "Die Nachricht darf höchstens 2000 Zeichen haben."),
});

export type ContactFormData = z.infer<typeof contactSchema>;
