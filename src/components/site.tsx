import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck, MessageCircle, PhoneCall, Sun, Sunset, Moon, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CALENDLY_URL, WHATSAPP_CHANNEL_URL, WHATSAPP_CHAT_URL, LEITFADEN_SIGNUP_URL, asset } from "@/lib/links";

/* ---------- Seite ---------- */
interface PageProps {
  title: string;
  description: string;
  path: string;
  faqData?: Array<{ question: string; answer: string }>;
  children: ReactNode;
}

export const Page = ({ title, description, path, faqData, children }: PageProps) => (
  <div className="min-h-screen bg-background">
    <SEO title={title} description={description} canonical={`https://fokusdemenz.at${path}`} faqData={faqData} />
    <Header />
    <main id="main-content">{children}</main>
    <Footer />
  </div>
);

/* ---------- Abschnitt ---------- */
type Tone = "plain" | "sand" | "dark" | "hero";
const toneClass: Record<Tone, string> = {
  plain: "bg-background",
  sand: "bg-sand",
  dark: "bg-aubergine text-aubergine-foreground",
  hero: "bg-gradient-to-b from-sand to-background pt-28 md:pt-36",
};

export const Band = ({ tone = "plain", id, className, children }: { tone?: Tone; id?: string; className?: string; children: ReactNode }) => (
  <section id={id} className={cn("px-5 md:px-8 py-14 md:py-24 scroll-mt-24", toneClass[tone], className)}>
    <div className="max-w-6xl mx-auto">{children}</div>
  </section>
);

export const Split = ({ reverse, className, children }: { reverse?: boolean; className?: string; children: ReactNode }) => (
  <div className={cn("grid gap-10 md:gap-16 md:grid-cols-2 items-center", reverse && "md:[&>*:first-child]:order-2", className)}>
    {children}
  </div>
);

export const Kicker = ({ dark, children }: { dark?: boolean; children: ReactNode }) => (
  <span className={cn("block font-bold mb-3", dark ? "text-gold-light" : "text-accent")}>{children}</span>
);

export const H1 = ({ children }: { children: ReactNode }) => (
  <h1 className="text-[2.1rem] leading-[1.12] md:text-5xl md:leading-[1.1] font-bold tracking-tight mb-5 text-balance">{children}</h1>
);
export const H2 = ({ className, children }: { className?: string; children: ReactNode }) => (
  <h2 className={cn("text-[1.75rem] leading-tight md:text-4xl md:leading-[1.15] font-bold mb-5 text-balance", className)}>{children}</h2>
);
export const Lead = ({ dark, children }: { dark?: boolean; children: ReactNode }) => (
  <p className={cn("text-lg md:text-xl leading-relaxed max-w-[60ch]", dark ? "text-aubergine-muted" : "text-muted-foreground")}>{children}</p>
);
export const P = ({ className, children }: { className?: string; children: ReactNode }) => (
  <p className={cn("text-[1.05rem] leading-relaxed max-w-[62ch] mb-4", className)}>{children}</p>
);

/* ---------- Buttons ---------- */
type BtnVariant = "gold" | "wa" | "ghost" | "lila";
const btnVariant: Record<BtnVariant, string> = {
  gold: "bg-gold-light text-foreground hover:shadow-lg",
  wa: "bg-whatsapp text-whatsapp-foreground hover:shadow-lg",
  ghost: "border-current",
  lila: "bg-primary text-primary-foreground hover:shadow-lg",
};

export const Btn = ({ to, variant = "gold", icon, className, children }: { to: string; variant?: BtnVariant; icon?: ReactNode; className?: string; children: ReactNode }) => {
  const cls = cn(
    "inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3 rounded-full font-display font-bold text-base text-center border-2 border-transparent transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0",
    btnVariant[variant],
    className,
  );
  const external = /^(https?:|mailto:)/.test(to);
  return external ? (
    <a href={to} target="_blank" rel="noopener noreferrer" className={cls}>{icon}{children}</a>
  ) : (
    <Link to={to} className={cls}>{icon}{children}</Link>
  );
};

export const Btns = ({ className, children }: { className?: string; children: ReactNode }) => (
  <div className={cn("flex flex-col sm:flex-row flex-wrap gap-3 mt-7", className)}>{children}</div>
);

export const PhoneIcon = () => <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />;
export const WaIcon = () => <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />;

/* ---------- Kleinteile ---------- */
export const Chips = ({ items, dark }: { items: string[]; dark?: boolean }) => (
  <ul className="flex flex-wrap gap-2 mt-6">
    {items.map((c) => (
      <li key={c} className={cn("rounded-full px-4 py-1.5 text-sm font-semibold border", dark ? "bg-white/[0.08] border-white/[0.22] text-aubergine-credential" : "bg-card border-border")}>{c}</li>
    ))}
  </ul>
);

export const Photo = ({ src, alt, ratio = "aspect-[4/3]", eager, className, width, height }: { src: string; alt: string; ratio?: string; eager?: boolean; className?: string; width: number; height: number }) => (
  <div className={cn("rounded-[1.75rem] overflow-hidden shadow-photo", ratio, className)}>
    <img src={asset(`relaunch/${src}`)} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchpriority: "high" } : {})} className="w-full h-full object-cover" />
  </div>
);

export const Ticks = ({ items, dark, cols = 1 }: { items: ReactNode[]; dark?: boolean; cols?: 1 | 2 }) => (
  <ul className={cn("grid gap-x-8 gap-y-3 my-6", cols === 2 && "sm:grid-cols-2")}>
    {items.map((it, i) => (
      <li key={i} className="flex gap-3 text-[1.05rem] leading-relaxed">
        <Check className="h-5 w-5 mt-1 shrink-0 text-gold-light" strokeWidth={3} aria-hidden="true" />
        <span>{it}</span>
      </li>
    ))}
  </ul>
);

export const Card = ({ dark, className, children }: { dark?: boolean; className?: string; children: ReactNode }) => (
  <div className={cn("rounded-3xl border p-6 md:p-7 flex flex-col", dark ? "bg-aubergine-soft border-aubergine-border" : "bg-card border-border", className)}>{children}</div>
);

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="inline-block bg-sand text-primary font-bold text-[13px] rounded-full px-3 py-1 mb-2.5">{children}</span>
);

export const IconTile = ({ children }: { children: ReactNode }) => (
  <div className="w-12 h-12 rounded-2xl grid place-items-center bg-sand text-primary mb-4 [&>svg]:h-6 [&>svg]:w-6" aria-hidden="true">{children}</div>
);

export const Quote = ({ dark, children }: { dark?: boolean; children: ReactNode }) => (
  <blockquote className={cn("my-7 pl-5 border-l-4 border-gold-light text-xl md:text-2xl font-bold leading-snug", dark ? "text-aubergine-quote" : "text-primary")}>{children}</blockquote>
);

/* ---------- FAQ ---------- */
export interface FaqItem { q: string; a: string; node?: ReactNode }
export const faqSchema = (items: FaqItem[]) => items.map((f) => ({ question: f.q, answer: f.a }));

export const FaqList = ({ items }: { items: FaqItem[] }) => (
  <Accordion type="single" collapsible className="max-w-3xl">
    {items.map((f, i) => (
      <AccordionItem key={f.q} value={`f${i}`} className="bg-card border border-border rounded-2xl px-5 md:px-6 mb-3">
        <AccordionTrigger className="text-left text-lg font-bold py-5 hover:no-underline [&>svg]:text-primary">{f.q}</AccordionTrigger>
        <AccordionContent className="text-base leading-relaxed text-muted-foreground pb-5">{f.node ?? f.a}</AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
);

export const KanalLink = ({ children = "WhatsApp-Kanal" }: { children?: ReactNode }) => (
  <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline underline-offset-2">{children}</a>
);

/* ---------- Wiederkehrende Abschnitte ---------- */
export const LeitfadenSection = () => (
  <Band tone="sand" id="leitfaden">
    <Split>
      <img src={asset("relaunch/leitfaden-mockup.webp")} alt="Leitfaden Endlich ruhigere Nächte trotz Demenz auf Tablet, Handy und als Ausdruck" width={1600} height={1000} loading="lazy" decoding="async" className="w-full h-auto rounded-[1.75rem]" />
      <div>
        <Kicker>Kostenloser Leitfaden bei Demenz</Kicker>
        <H2>Endlich ruhigere Nächte trotz Demenz</H2>
        <P>Wenn das Telefon nachts klingelt und die Betreuerin sagt „Dein Vater will nach Hause“, schläft niemand mehr. Weder dein Elternteil noch die Betreuungskraft noch du.</P>
        <P>Ruhige Nächte beginnen am Tag. Mein Leitfaden führt dich und eure Betreuungskraft in drei Schritten durch Tag, Abend und Nacht.</P>
        <div className="grid sm:grid-cols-3 gap-3 my-6">
          {[
            { icon: Sun, t: "Am Tag", d: "Ursachen erkennen, Bewegung und Tageslicht" },
            { icon: Sunset, t: "Am Abend", d: "Ein Abendplan, den ihr gemeinsam abstimmt" },
            { icon: Moon, t: "In der Nacht", d: "Die richtigen Sätze und ein ruhiger Ablauf" },
          ].map((s) => (
            <div key={s.t} className="bg-card border border-border rounded-2xl p-4">
              <s.icon className="h-7 w-7 text-accent" aria-hidden="true" />
              <h3 className="font-bold text-lg mt-2 mb-1">{s.t}</h3>
              <p className="text-[0.95rem] text-muted-foreground leading-snug">{s.d}</p>
            </div>
          ))}
        </div>
        <Btns className="mt-2"><Btn to={LEITFADEN_SIGNUP_URL}>Leitfaden kostenlos holen</Btn></Btns>
        <p className="text-[0.95rem] text-muted-foreground mt-4">27 Seiten als PDF, mit Tag-Nacht-Kompass und Abendplan zum Ausdrucken.</p>
      </div>
    </Split>
  </Band>
);

export const KanalSection = () => (
  <Band tone="dark">
    <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_auto] items-center">
      <div>
        <Kicker dark>WhatsApp-Kanal Fokus Demenz</Kicker>
        <H2>Pflegewissen direkt auf dein Handy</H2>
        <P className="text-aubergine-muted">Abonniere meinen kostenlosen Kanal. Hier erfährst du als Erste oder Erster, wann das nächste offene Seminar stattfindet, und bist als Abonnentin oder Abonnent zu besonderen Konditionen dabei.</P>
        <Ticks dark cols={2} items={[
          "Kurze Impulse für die Pflege zuhause, auch bei Demenz",
          "Einladungen zu kostenlosen Webinaren",
          "Offene Seminare: Als Abonnentin oder Abonnent bist du zu besonderen Konditionen dabei",
          "Neue Angebote, bevor sie anderswo stehen",
        ]} />
        <Btns className="mt-2"><Btn to={WHATSAPP_CHANNEL_URL} variant="wa" icon={<WaIcon />}>Kanal kostenlos abonnieren</Btn></Btns>
        <p className="text-[0.95rem] text-aubergine-muted mt-4">Kostenlos, jederzeit abbestellbar. Deine Telefonnummer bleibt für andere unsichtbar.</p>
      </div>
      <div className="hidden md:block bg-card text-card-foreground p-4 rounded-3xl w-48 text-center text-sm">
        <img src={asset("relaunch/qr-kanal.svg")} alt="QR-Code zum WhatsApp-Kanal" width={160} height={160} loading="lazy" className="w-full h-auto" />
        <div className="mt-2">Mit dem Handy scannen</div>
      </div>
    </div>
  </Band>
);

export const GespraechSection = () => (
  <Band>
    <Split>
      <Photo src="radka-zeigt.webp" alt="Radka Eder lädt zum Gespräch ein" ratio="aspect-[4/4.6]" className="max-w-md w-full mx-auto" width={900} height={1350} />
      <div>
        <Kicker>Kostenloses Gespräch</Kicker>
        <H2>Such dir einen Termin aus. Ich rufe dich an.</H2>
        <P>Du wünschst dir Unterstützung, die über den Leitfaden hinausgeht? Erzähl mir von euch. In einem kostenlosen Gespräch schauen wir, was zu eurer Familie passt.</P>
        <div className="grid sm:grid-cols-3 gap-3 my-6">
          {[
            { icon: CalendarCheck, t: "Termin wählen", d: "Im Kalender, dauert eine Minute" },
            { icon: PhoneCall, t: "Ich rufe dich an", d: "Du musst nichts vorbereiten" },
            { icon: Check, t: "Wir klären, ob es passt", d: "Kostenlos und unverbindlich" },
          ].map((s) => (
            <div key={s.t} className="bg-card border border-border rounded-2xl p-4">
              <s.icon className="h-7 w-7 text-accent" aria-hidden="true" />
              <h3 className="font-bold text-lg mt-2 mb-1 leading-tight">{s.t}</h3>
              <p className="text-[0.95rem] text-muted-foreground leading-snug">{s.d}</p>
            </div>
          ))}
        </div>
        <Btns className="mt-2">
          <Btn to={CALENDLY_URL} variant="lila" icon={<PhoneIcon />}>Termin aussuchen, ich rufe dich an</Btn>
          <Btn to={WHATSAPP_CHAT_URL} variant="ghost" icon={<WaIcon />}>Lieber per WhatsApp schreiben</Btn>
        </Btns>
      </div>
    </Split>
  </Band>
);
