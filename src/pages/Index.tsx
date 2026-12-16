import { Link } from "react-router-dom";
import { Wallet, Accessibility, Bath, Footprints, Utensils, Puzzle, Handshake, Brain, PhoneCall, Users, MessageCircle } from "lucide-react";
import { Page, Band, Split, Kicker, H1, H2, Lead, P, Btn, Btns, Chips, Photo, Card, IconTile, Quote, FaqList, faqSchema, LeitfadenSection, KanalSection, GespraechSection, PhoneIcon, WaIcon, FaqItem } from "@/components/site";
import { CALENDLY_URL, WHATSAPP_CHANNEL_URL } from "@/lib/links";

const calls = [
  { text: "„Die Mama will sich nicht waschen lassen.“", from: "Die Betreuerin, 8:15 Uhr" },
  { text: "„Brauchen wir ein Pflegebett? Wer bezahlt das?“", from: "Die Betreuerin, 14:30 Uhr" },
  { text: "„Der Papa steht wieder auf und will nach Hause.“", from: "Die Betreuerin, 2:40 Uhr" },
  { text: "„Ich weiß nicht mehr, was ich ihr raten soll.“", from: "Du, am nächsten Morgen" },
];

const themen = [
  { icon: Wallet, t: "Pflegegeld", d: "Antrag und Begutachtung: worauf es ankommt, damit eure Situation richtig eingeschätzt wird." },
  { icon: Accessibility, t: "Hilfsmittel", d: "Was es gibt, was euch den Alltag erleichtert und wie ihr dazu kommt." },
  { icon: Bath, t: "Körperpflege und Alltag", d: "Waschen, Anziehen, Essen, Schlafen: alle Aktivitäten des täglichen Lebens, Schritt für Schritt." },
  { icon: Footprints, t: "Mobilität", d: "Sicher bewegen, aufstehen, gehen. Damit Kräfte erhalten bleiben." },
  { icon: Utensils, t: "Ernährung und PEG-Sonde", d: "Essen und Trinken im Alter und die Versorgung über eine PEG-Sonde." },
  { icon: Puzzle, t: "Aktivierung", d: "Beschäftigung, die Freude macht und Fähigkeiten erhält." },
  { icon: Handshake, t: "Zusammenarbeit mit der Betreuungskraft", d: "Klare Absprachen, weniger Missverständnisse, ein gutes Miteinander." },
  { icon: Brain, t: "Demenz", d: "Verstehen, was passiert, und richtig reagieren. Mein Spezialgebiet." },
];

const faqs: FaqItem[] = [
  { q: "Was macht Radka Eder bei FokusDemenz?", a: "Radka Eder ist diplomierte Gesundheits- und Krankenpflegerin und langjährige Führungskraft in der Pflege aus Österreich. Mit FokusDemenz begleitet sie Familien, deren Mutter oder Vater zuhause von einer 24-Stunden-Betreuung versorgt wird, bei allen Pflegethemen. Sie ist auf Demenz spezialisiert und zeigt bei jedem Thema, was gilt, wenn Demenz dazukommt. Außerdem schult sie Betreuungs- und Pflegekräfte von Agenturen." },
  { q: "Bei welchen Themen hilfst du?", a: "Bei allem, was eine Pflege zuhause ausmacht: Pflegegeld, Hilfsmittel, Körperpflege, Mobilität, Ernährung und PEG-Sonde, Aktivierung, Zusammenarbeit mit der Betreuungskraft und Demenz. Auf Wunsch auch Fachvorträge zu Diabetes, Wundmanagement oder Palliativversorgung." },
  { q: "Was kostet die Begleitung?", a: "Der Leitfaden, der WhatsApp-Kanal und das erste Gespräch sind kostenlos. Das Familienseminar kostet 600 € für 3 Stunden, mit bis zu 20 Personen aus eurer Familie. Bei Bedarf gibt es ein individuelles Angebot." },
  { q: "Findet alles online statt?", a: "Ja. Für Familien läuft alles online, per Telefon oder Videocall. So kann die ganze Familie dabei sein, auch wenn sie an verschiedenen Orten wohnt." },
];

const Index = () => (
  <Page
    title="24-Stunden-Betreuung zuhause: Pflegewissen für Angehörige | FokusDemenz"
    description="Deine Mutter oder dein Vater wird zuhause von einer 24-Stunden-Kraft betreut? Pflegeexpertin Radka Eder hilft bei Pflegegeld, Hilfsmitteln, Körperpflege, Mobilität und Demenz. Gratis-Leitfaden und Familienseminar online."
    path="/"
    faqData={faqSchema(faqs)}
  >
    <Band tone="hero">
      <Split>
        <div>
          <Kicker>Für Familien mit 24-Stunden-Betreuung</Kicker>
          <H1>Mama oder Papa wird zuhause betreut. Und du weißt endlich, was zu tun ist.</H1>
          <Lead>Pflegegeld, Hilfsmittel, Körperpflege, unruhige Nächte, Ärger mit der Betreuerin: Wenn ein Elternteil zuhause betreut wird, landen alle Fragen bei dir. Ich bin Radka Eder, diplomierte Pflegefachkraft mit über 15 Jahren Erfahrung und Spezialistin für Demenz. Ich gebe dir und eurer Betreuungskraft das Wissen, das ihr im Alltag wirklich braucht.</Lead>
          <Btns>
            <Btn to={CALENDLY_URL} icon={<PhoneIcon />}>Kostenloses Gespräch buchen</Btn>
            <Btn to={WHATSAPP_CHANNEL_URL} variant="wa" icon={<WaIcon />}>WhatsApp-Kanal abonnieren</Btn>
          </Btns>
          <p className="text-[0.95rem] mt-4">Alles online, egal wo ihr wohnt. Das erste Gespräch ist kostenlos.</p>
          <Chips items={["Dipl. Gesundheits- und Krankenpflegerin", "Langjährige Führungskraft in der Pflege", "15+ Jahre Altenpflege", "MAS Demenztrainerin"]} />
          <p className="text-[0.95rem] text-muted-foreground mt-5">
            Sie führen eine Betreuungs- oder Pflegepersonalagentur?{" "}
            <Link to="/fuer-agenturen" className="text-primary font-semibold underline underline-offset-2">Zum Bereich für Agenturen</Link>
          </p>
        </div>
        <Photo src="hero-begleitung.webp" alt="Radka Eder im Gespräch mit einem älteren Herrn im Garten" ratio="aspect-[4/3.3]" eager width={1400} height={933} />
      </Split>
    </Band>

    <Band>
      <Split>
        <div>
          <Kicker>Kennst du das?</Kicker>
          <H2>Die Betreuung ist organisiert. Trotzdem landet alles bei dir.</H2>
          <P>Du hast eine 24-Stunden-Kraft gefunden. Du bezahlst sie. Und dachtest, jetzt wird es leichter.</P>
          <P>Stattdessen klingelt dein Handy. In der Arbeit, am Abend, mitten in der Nacht. Die Betreuerin fragt dich Dinge, die du selbst nicht weißt. Und du sitzt viele Kilometer entfernt und sollst entscheiden.</P>
          <P><b>Dir fehlt nicht der gute Wille. Dir fehlt jemand, der dir erklärt, was zu tun ist.</b> Genau das mache ich.</P>
        </div>
        <div className="grid gap-3.5">
          {calls.map((c, i) => (
            <div key={c.from} className={`bg-card border border-border px-5 py-4 max-w-[420px] w-full text-lg font-semibold leading-snug ${i % 2 === 1 ? "ml-auto rounded-[22px_22px_6px_22px] bg-sand" : "rounded-[22px_22px_22px_6px]"}`}>
              {c.text}
              <small className="block text-sm font-normal text-muted-foreground mt-1.5">{c.from}</small>
            </div>
          ))}
        </div>
      </Split>
    </Band>

    <Band tone="sand">
      <Kicker>Bei diesen Themen begleite ich euch</Kicker>
      <H2>Alles, was eine Pflege zuhause ausmacht</H2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-8">
        {themen.map((t) => (
          <Card key={t.t}>
            <IconTile><t.icon /></IconTile>
            <h3 className="text-xl font-bold leading-tight mb-2">{t.t}</h3>
            <p className="text-muted-foreground leading-relaxed">{t.d}</p>
          </Card>
        ))}
      </div>
      <p className="text-muted-foreground mt-6">Auf Wunsch Fachvorträge zu Diabetes, Wundmanagement und Palliativversorgung.</p>
    </Band>

    <Band>
      <Split>
        <Photo src="radka-gehirn.webp" alt="Radka Eder, Pflegeexpertin mit Spezialisierung auf Demenz" ratio="aspect-[4/4.6]" className="max-w-md w-full mx-auto" width={900} height={1350} />
        <div>
          <Kicker>Was mich unterscheidet</Kicker>
          <H2>Bei jedem Thema denke ich Demenz mit</H2>
          <P>Viele Menschen, die zuhause betreut werden, haben eine Demenz oder bekommen sie im Lauf der Zeit. Dann funktioniert vieles anders, als es im Ratgeber steht.</P>
          <ul className="grid gap-3 my-6">
            {[
              ["Körperpflege:", "Wer nicht mehr versteht, warum eine fremde Frau ihn ausziehen will, wehrt sich. Mit dem richtigen Ablauf geht es ruhiger."],
              ["Essen und Trinken:", "Wer vergisst, dass er Durst hat, trinkt zu wenig. Es gibt Wege, die im Alltag funktionieren."],
              ["Pflegegeld:", "Bei Demenz gibt es Besonderheiten, die viele Familien nicht kennen."],
            ].map(([b, t]) => (
              <li key={b} className="bg-sand rounded-2xl px-5 py-4 leading-relaxed"><b>{b}</b> {t}</li>
            ))}
          </ul>
          <P>Du bekommst also beides: Pflegewissen für den Alltag und den Blick einer Spezialistin für Demenz. Mit oder ohne Diagnose.</P>
        </div>
      </Split>
    </Band>

    <Band tone="sand">
      <Kicker>So begleite ich euch</Kicker>
      <H2>Der erste Schritt ist kostenlos</H2>
      <div className="grid gap-5 md:grid-cols-3 mt-8">
        <Card>
          <IconTile><PhoneCall /></IconTile>
          <h3 className="text-xl font-bold mb-2">Kostenloses Gespräch</h3>
          <p className="text-muted-foreground leading-relaxed mb-3">Erzähl mir von eurer Situation. Wir schauen gemeinsam, was euch jetzt am meisten hilft.</p>
          <p className="font-semibold text-[0.95rem] mb-5">30 Minuten · ich rufe dich an</p>
          <Btn to={CALENDLY_URL} className="mt-auto self-start">Termin aussuchen</Btn>
        </Card>
        <Card>
          <IconTile><Users /></IconTile>
          <h3 className="text-xl font-bold mb-2">Familienseminar</h3>
          <p className="text-muted-foreground leading-relaxed mb-3">Alle in der Familie bekommen denselben Wissensstand. Eure Fragen bestimmen das Programm, vom Pflegegeld bis zur Demenz.</p>
          <p className="font-semibold text-[0.95rem] mb-5">Online · 3 Stunden · bis 20 Personen · 600 €</p>
          <Btn to="/familienseminar" variant="ghost" className="mt-auto self-start">Zum Familienseminar</Btn>
        </Card>
        <Card>
          <IconTile><MessageCircle /></IconTile>
          <h3 className="text-xl font-bold mb-2">WhatsApp-Kanal</h3>
          <p className="text-muted-foreground leading-relaxed mb-3">Kurze Impulse für die Pflege zuhause, Einladungen zu Webinaren und offene Seminare zu besonderen Konditionen.</p>
          <p className="font-semibold text-[0.95rem] mb-5">Kostenlos · jederzeit abbestellbar</p>
          <Btn to={WHATSAPP_CHANNEL_URL} variant="ghost" className="mt-auto self-start">Kanal abonnieren</Btn>
        </Card>
      </div>
    </Band>

    <div className="border-t border-border"><LeitfadenSection /></div>

    <Band>
      <Split>
        <Photo src="radka-fenster.webp" alt="Radka Eder" ratio="aspect-[4/4.6]" className="max-w-md w-full mx-auto" width={900} height={1350} />
        <div>
          <Kicker>Über mich</Kicker>
          <H2>Ich bin Radka Eder. Ich weiß, wie Pflege zuhause gelingt.</H2>
          <P>Seit über 15 Jahren arbeite ich in der Altenpflege, viele Jahre davon als Führungskraft, unter anderem in der Leitung des Betreuungs- und Pflegedienstes. Vieles, was für dich gerade neu ist, habe ich schon oft erlebt.</P>
          <P>Angefangen hat alles mit meiner Urgroßmutter. Sie galt als „verrückt“, niemand erkannte ihre Demenz. Ihr Leben hätte anders verlaufen können, wenn die Menschen um sie herum mehr gewusst hätten. Deshalb gebe ich mein Wissen heute weiter.</P>
          <Quote>Menschen mit Demenz brauchen nicht nur Pflege. Sie brauchen Menschen, die sie verstehen.</Quote>
          <Btn to="/ueber-mich" variant="ghost">Mehr über mich</Btn>
        </div>
      </Split>
    </Band>

    <KanalSection />

    <Band tone="sand">
      <Split reverse>
        <Photo src="radka-buehne.webp" alt="Radka Eder bei einem Vortrag" ratio="aspect-[16/10]" width={1280} height={853} />
        <div>
          <Kicker>Für Agenturen</Kicker>
          <H2>Fortbildungen für Betreuungs- und Pflegekräfte</H2>
          <P>Für 24-Stunden-Agenturen und Pflegepersonalagenturen: Online-Fortbildungen vom Pflege-ABC bis zur Palliativversorgung, mit Themen nach Ihrem Bedarf und festen Fragerunden. Material bei Bedarf in der Sprache Ihrer Kräfte.</P>
          <Btns><Btn to="/fuer-agenturen" variant="lila">Zum Bereich für Agenturen</Btn></Btns>
        </div>
      </Split>
    </Band>

    <Band>
      <Kicker>Kurz erklärt</Kicker>
      <H2>Häufige Fragen</H2>
      <FaqList items={faqs} />
    </Band>

    <div className="border-t border-border"><GespraechSection /></div>
  </Page>
);

export default Index;
