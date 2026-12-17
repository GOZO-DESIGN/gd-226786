import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/links";

const navItems = [
  { label: "Für Familien", href: "/fuer-angehoerige" },
  { label: "Familienseminar", href: "/familienseminar" },
  { label: "Über mich", href: "/ueber-mich" },
  { label: "Kontakt", href: "/kontakt" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);
  const active = (href: string) => pathname === href;

  const links = (mobile: boolean) => (
    <>
      {navItems.map((item) => (
        <Link
          key={item.href}
          to={item.href}
          onClick={close}
          aria-current={active(item.href) ? "page" : undefined}
          className={cn(
            "font-semibold transition-colors hover:text-primary",
            mobile ? "text-lg py-3 min-h-[44px] flex items-center" : "text-[0.95rem] py-2",
            active(item.href) ? "text-primary" : "text-foreground",
          )}
        >
          {item.label}
        </Link>
      ))}
      <Link
        to="/fuer-agenturen"
        onClick={close}
        aria-current={active("/fuer-agenturen") ? "page" : undefined}
        className={cn(
          "font-semibold rounded-full border-2 border-border px-4 transition-colors hover:border-primary hover:text-primary",
          mobile ? "text-lg min-h-[48px] flex items-center justify-center mt-2" : "text-[0.95rem] py-2",
          active("/fuer-agenturen") && "border-primary text-primary",
        )}
      >
        Für Agenturen
      </Link>
      <Link
        to="/#leitfaden"
        onClick={close}
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-gold-light text-button-ink font-bold px-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5",
          mobile ? "min-h-[48px] text-lg mt-2" : "min-h-[44px] text-[0.95rem]",
        )}
      >
        Gratis-Leitfaden
      </Link>
    </>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/[0.94] backdrop-blur-sm border-b border-border">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-md">
        Zum Inhalt springen
      </a>
      <div className="px-5 md:px-8 flex items-center justify-between gap-5 py-2.5">
        <Link to="/" onClick={close} className="flex items-center gap-2.5 shrink-0" aria-label="FokusDemenz – Zur Startseite">
          <img src={asset("relaunch/logo.png")} alt="FokusDemenz Logo" width={48} height={48} className="h-12 w-12 object-contain" />
          <span>
            <b className="block text-xl font-display font-bold leading-none">FokusDemenz.at</b>
            <small className="block text-[0.8rem] text-muted-foreground mt-0.5">by Radka Eder</small>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5" aria-label="Hauptnavigation">
          {links(false)}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="lg:hidden bg-background border-t border-border px-5 pt-3 pb-6 flex flex-col animate-fade-in" aria-label="Mobile Navigation">
          {links(true)}
        </nav>
      )}
    </header>
  );
};
