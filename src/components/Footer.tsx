import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { asset, SOCIAL_LINKS, WHATSAPP_CHANNEL_URL } from "@/lib/links";

const linkCls = "block py-1.5 text-aubergine-foreground hover:underline underline-offset-4";

const Col = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <h3 className="font-bold text-lg mb-3 text-aubergine-foreground">{title}</h3>
    {children}
  </div>
);

export const Footer = () => (
  <footer className="bg-footer text-aubergine-foreground/80 px-5 md:px-8 py-14 md:py-20" role="contentinfo">
    <div className="max-w-6xl mx-auto">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <img src={asset("relaunch/logo.png")} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 rounded-xl bg-background p-1 object-contain" />
            <span>
              <b className="block text-xl font-display font-bold leading-none text-aubergine-foreground">FokusDemenz.at</b>
              <small className="block text-[0.8rem] mt-0.5">by Radka Eder</small>
            </span>
          </Link>
          <p className="mt-4 leading-relaxed">Pflegewissen für Familien mit 24-Stunden-Betreuung. Mit dem Blick einer Spezialistin für Demenz.</p>
        </div>

        <Col title="Für Familien">
          <Link to="/fuer-angehoerige" className={linkCls}>Hilfe bei 24-Stunden-Betreuung</Link>
          <Link to="/familienseminar" className={linkCls}>Familienseminar</Link>
          <Link to="/#leitfaden" className={linkCls}>Gratis-Leitfaden</Link>
          <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>WhatsApp-Kanal</a>
        </Col>

        <Col title="Für Agenturen">
          <Link to="/fuer-agenturen" className={linkCls}>Demenzschulungen</Link>
          <Link to="/fuer-agenturen#programme" className={linkCls}>Angebote</Link>
          <Link to="/kontakt" className={linkCls}>Erstgespräch</Link>
        </Col>

        <Col title="Folge mir">
          {SOCIAL_LINKS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.label}</a>
          ))}
        </Col>
      </div>

      <div className="mt-10 pt-5 border-t border-aubergine-foreground/15 text-sm flex flex-wrap gap-x-2 gap-y-1">
        <span>© {new Date().getFullYear()} Radka Eder ·</span>
        <Link to="/impressum" className="text-aubergine-foreground hover:underline">Impressum</Link>
        <span>·</span>
        <Link to="/datenschutz" className="text-aubergine-foreground hover:underline">Datenschutz</Link>
        <span>·</span>
        <Link to="/kontakt" className="text-aubergine-foreground hover:underline">Kontakt</Link>
      </div>
    </div>
  </footer>
);
