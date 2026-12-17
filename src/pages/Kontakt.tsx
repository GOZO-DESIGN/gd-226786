import { useState, FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Mail } from "lucide-react";
import { Page, Band, Kicker, H1, Lead, Btn, Btns, PhoneIcon, WaIcon } from "@/components/site";
import { CALENDLY_URL, WHATSAPP_CHAT_URL, CONTACT_EMAIL } from "@/lib/links";
import { ROLES, INTERESTS, contactSchema, ContactFormData } from "@/lib/contactForm";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const fieldCls = "w-full min-h-[48px] rounded-xl border-2 border-border bg-background px-3.5 py-3 text-base focus-visible:outline-none focus-visible:border-primary";
const LEITFADEN_TEXT = "Ich möchte den kostenlosen Leitfaden „Endlich ruhigere Nächte trotz Demenz“ erhalten.";

const Kontakt = () => {
  const { toast } = useToast();
  const [params] = useSearchParams();
  const wantsLeitfaden = params.get("anliegen") === "leitfaden";
  const [form, setForm] = useState<ContactFormData>({
    role: ROLES[0],
    interest: wantsLeitfaden ? INTERESTS[3] : INTERESTS[0],
    name: "",
    contact: "",
    message: wantsLeitfaden ? LEITFADEN_TEXT : "",
  });
  const [website, setWebsite] = useState(""); // Honeypot
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (k: keyof ContactFormData) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const next: typeof errors = {};
      parsed.error.issues.forEach((i) => { next[i.path[0] as keyof ContactFormData] ??= i.message; });
      setErrors(next);
      return;
    }
    if (website) { setSent(true); return; }
    setSending(true);
    const { data, error } = await supabase.functions.invoke("send-contact-email", { body: parsed.data });
    setSending(false);
    if (error || data?.error) {
      toast({
        title: "Die Nachricht konnte nicht gesendet werden",
        description: `Bitte versuch es noch einmal oder schreib direkt an ${CONTACT_EMAIL}.`,
        variant: "destructive",
      });
      return;
    }
    setSent(true);
  };

  const err = (k: keyof ContactFormData) =>
    errors[k] ? <span id={`${k}-error`} role="alert" className="text-sm font-semibold text-destructive">{errors[k]}</span> : null;

  return (
    <Page
      title="Kontakt und kostenloses Erstgespräch | FokusDemenz"
      description="Kontakt zu Radka Eder: kostenloses Erstgespräch am Telefon, WhatsApp oder Nachricht. Für Familien mit 24-Stunden-Betreuung und für 24h-Agenturen."
      path="/kontakt"
    >
      <Band tone="hero" className="min-h-[80vh]">
        <div className="grid gap-10 md:gap-16 md:grid-cols-2 items-start">
          <div>
            <Kicker>Kontakt</Kicker>
            <H1>Der erste Schritt ist ein Gespräch</H1>
            <Lead>Such dir einen Termin aus, ich rufe dich an. Oder schreib mir, wie es dir am liebsten ist. Ich melde mich persönlich bei dir.</Lead>
            <Btns>
              <Btn to={CALENDLY_URL} variant="lila" icon={<PhoneIcon />}>Termin aussuchen, ich rufe dich an</Btn>
              <Btn to={WHATSAPP_CHAT_URL} variant="wa" icon={<WaIcon />}>WhatsApp schreiben</Btn>
            </Btns>
            <p className="mt-6 flex items-center gap-2 text-lg">
              <Mail className="h-5 w-5 text-accent shrink-0" aria-hidden="true" />
              <span>E-Mail: <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary font-semibold underline underline-offset-2">{CONTACT_EMAIL}</a></span>
            </p>
          </div>

          {sent ? (
            <div className="bg-card border border-border rounded-3xl p-8 text-center" role="status">
              <CheckCircle2 className="h-12 w-12 text-accent mx-auto mb-4" aria-hidden="true" />
              <h2 className="text-2xl font-bold mb-2">Danke für deine Nachricht!</h2>
              <p className="text-muted-foreground">Sie ist bei mir angekommen. Ich melde mich persönlich bei dir.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-4 bg-card border border-border rounded-3xl p-6 md:p-7">
              <label className="grid gap-1.5 font-bold text-[0.95rem]">
                Ich bin
                <select value={form.role} onChange={set("role")} className={fieldCls}>
                  {ROLES.map((r) => <option key={r}>{r}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5 font-bold text-[0.95rem]">
                Interesse an
                <select value={form.interest} onChange={set("interest")} className={fieldCls}>
                  {INTERESTS.map((r) => <option key={r}>{r}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5 font-bold text-[0.95rem]">
                Name
                <input type="text" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className={fieldCls} />
                {err("name")}
              </label>
              <label className="grid gap-1.5 font-bold text-[0.95rem]">
                E-Mail oder Telefon
                <input type="text" value={form.contact} onChange={set("contact")} aria-invalid={!!errors.contact} aria-describedby={errors.contact ? "contact-error" : undefined} className={fieldCls} />
                {err("contact")}
              </label>
              <label className="grid gap-1.5 font-bold text-[0.95rem]">
                Deine Nachricht
                <textarea value={form.message} onChange={set("message")} placeholder="Erzähl mir kurz von eurer Situation." aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} className={`${fieldCls} min-h-[130px]`} />
                {err("message")}
              </label>
              <div className="hidden" aria-hidden="true">
                <label>Website<input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
              </div>
              <button type="submit" disabled={sending} className="inline-flex items-center justify-center min-h-[50px] px-6 rounded-full bg-gold-light text-button-ink font-display font-bold transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none">
                {sending ? "Wird gesendet …" : "Nachricht senden"}
              </button>
            </form>
          )}
        </div>
      </Band>
    </Page>
  );
};

export default Kontakt;
