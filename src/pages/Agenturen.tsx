import { Link } from "react-router-dom";
import { HeartPulse, Utensils, Droplet, Bandage, HeartHandshake, Puzzle, Brain, Sparkles, Laptop, MessagesSquare, Languages, FileCheck } from "lucide-react";
import { Page, Band, Split, Kicker, Tag, H1, H2, Lead, P, Btn, Btns, Chips, Photo, Card, IconTile, Ticks, FaqList, faqSchema, PhoneIcon, FaqItem } from "@/components/site";
import { CALENDLY_URL, COMPANY_SITE_URL } from "@/lib/links";

const themen = [
  { icon: HeartPulse, t: "Pflege-ABC", d: "Körperpflege, Lagerung, Mobilität und alle Aktivitäten des täglichen Lebens." },
  { icon: Utensils, t: "Ernährung und PEG-Sonde", d: "Essen und Trinken im Alter, Versorgung über die PEG-Sonde." },
  { icon: Droplet, t: "Diabetes", d: "Erkennen, begleiten, im Notfall richtig handeln." },
  { icon: Bandage, t: "Wundmanagement", d: "Wunden vorbeugen, beobachten, richtig versorgen." },
  { icon: HeartHandshake, t: "Palliativversorgung", d: "Begleitung in der letzten Lebensphase." },
  { icon: Puzzle, t: "Aktivierung", d: "Beschäftigung, die Freude macht und Fähigkeiten erhält." },
  { icon: Brain, t: "Demenz", d: "Verhalten verstehen, Krisen vermeiden, ruhig reagieren." },
  { icon: Sparkles, t: "Ihr Wunschthema", d: "Sie sagen mir, wo Ihre Kräfte unsicher sind. Ich baue die Fortbildung danach." },
];

const ablauf = [
  { icon: Laptop, t: "Online, ohne Anreise", d: "Ihre Kräfte nehmen von dort aus teil, wo sie gerade sind. Passt in jeden Dienstplan." },
  { icon: MessagesSquare, t: "Feste Fragerunden", d: "Fragen aus dem echten Einsatz sind fester Teil jeder Fortbildung. Ihre Kräfte gehen mit Antworten auf ihre eigenen Fälle hinaus." },
  { icon: Languages, t: "Material in ihrer Sprache", d: "Bei Bedarf stelle ich Unterlagen in der Sprache Ihrer Kräfte zur Verfügung." },
  { icon: FileCheck, t: "Mit Teilnahmebestätigung", d: "Mit Thema, Datum, Dauer und Inhalt. Für Pflegefachkräfte nach § 63 GuKG und Pflegeassistenz nach § 104c GuKG als Fortbildung dokumentierbar." },
];

const formate = [
  ["Laufende Begleitung", "Online-Akademie mit monatlichem Live-Call", "Ihre Kräfte lernen laufend, dort wo sie arbeiten. Unterlagen auf Deutsch, Slowakisch und Ungarisch."],
  ["Kompakttag", "4 Blöcke zu je 2 Stunden", "8 Stunden online, dienstplantauglich, mit Teilnahmebestätigung."],
  ["Nach Maß", "Ihr Themenpaket", "Sie nennen die Themen, ich stelle die Fortbildung zusammen. Umfang und Termine nach Vereinbarung."],
];

const schritte = [
  ["1. Erstgespräch", "30 Minuten. Sie erzählen, wo Ihre Kräfte unsicher sind."],
  ["2. Themenplan", "Ich schlage vor, was zu Ihrer Agentur passt."],
  ["3. Start", "Ihre Kräfte lernen online, Sie bekommen die Bestätigungen."],
];

const faqs: FaqItem[] = [
  { q: "Was ist der Unterschied zwischen FokusBetreuung und FokusPflege?", a: "FokusBetreuung ist für 24-Stunden- und Betreuungskräfte: das Pflege-ABC für den Alltag zuhause, mit klaren Grenzen bei delegierten Tätigkeiten. FokusPflege ist für Pflegepersonal: fachliche Vertiefung, dokumentierbar als Fortbildung nach GuKG. Demenz ist in beiden Programmen bei jedem Thema dabei." },
  { q: "Welche Themen decken Ihre Fortbildungen ab?", a: "Das ganze Pflege-ABC: Körperpflege, Mobilität, Ernährung und PEG-Sonde, Diabetes, Wundmanagement, Palliativversorgung, Aktivierung und Demenz. Die Themen stellen wir nach Ihrem Bedarf zusammen. Bei jedem Thema zeige ich auch, worauf bei Demenz zu achten ist." },
  { q: "Wie laufen die Fortbildungen ab?", a: "Online, sodass Ihre Kräfte ohne Anreise teilnehmen können. Feste Fragerunden sind Teil jeder Fortbildung. Material gibt es bei Bedarf in der Sprache Ihrer Kräfte." },
  { q: "Bekommen die Teilnehmenden eine Bestätigung?", a: "Ja. Die Teilnahmebestätigung enthält Thema, Datum, Dauer und Inhalt." },
  { q: "Wie starten wir?", a: "Mit einem kostenlosen Erstgespräch. Sie erzählen, wo es hakt, ich schlage einen passenden Themenplan vor." },
];

const Programm = ({ id, kicker, name, claim, text, items }: { id: string; kicker: string; name: string; claim: string; text: string; items: string[] }) => (
  <Card className="scroll-mt-28 md:p-9">
    <div id={id} />
    <Tag>{kicker}</Tag>
    <h3 className="text-3xl font-bold mb-2">{name}</h3>
    <p className="text-lg font-bold text-muted-foreground mb-3">{claim}</p>
    <p className="text-muted-foreground leading-relaxed">{text}</p>
    <Ticks items={items} />
  </Card>
);

const Agenturen = () => (
  <Page
    title="Online-Fortbildung für 24h-Betreuungskräfte und Pflegepersonal | FokusDemenz"
    description="Online-Fortbildungen für Betreuungs- und Pflegekräfte von 24-Stunden-Agenturen und Pflegepersonalagenturen: Pflege-ABC, Diabetes, Wundmanagement, Palliativ, Demenz. Themen nach Wunsch, mit Fragerunden."
    path="/fuer-agenturen"
    faqData={faqSchema(faqs)}
  >
    <Band tone="dark" className="pt-28 md:pt-36">
      <Split>
        <div>
          <Kicker dark>Für 24-Stunden-Agenturen, Betreuungsagenturen und Pflegepersonalagenturen</Kicker>
          <H1>Betreuungskräfte, die wissen, was sie tun. Familien, die bleiben.</H1>
          <Lead dark>Online-Fortbildungen für Ihre Betreuungs- und Pflegekräfte. Vom Pflege-ABC bis zur Palliativversorgung, mit Themen nach Ihrem Bedarf. Und bei jedem Thema der Blick einer Spezialistin für Demenz.</Lead>
          <Btns>
            <Btn to={CALENDLY_URL} icon={<PhoneIcon />}>Kostenloses Erstgespräch</Btn>
            <Btn to="/fuer-agenturen#programme" variant="ghost">Programme ansehen</Btn>
          </Btns>
          <Chips dark items={["Online, ohne Anreise", "Themen nach Wunsch", "Feste Fragerunden", "Material in der Sprache Ihrer Kräfte"]} />
        </div>
        <Photo src="radka-buehne.webp" alt="Radka Eder bei einem Vortrag vor Publikum" ratio="aspect-[4/3.3]" eager width={1280} height={853} />
      </Split>
    </Band>

    <Band>
      <Split>
        <div>
          <Kicker>Das Problem</Kicker>
          <H2>Wenn eine Kraft unsicher ist, wackelt der ganze Einsatz</H2>
        </div>
        <div>
          <P>Ihre Kräfte stehen täglich vor Situationen, für die nicht jede ausgebildet ist: eine PEG-Sonde, eine Wunde, ein Blutzucker, der entgleist, ein Klient mit Demenz, der sich nicht waschen lassen will.</P>
          <P>Fehlt das Wissen, folgen Fehler, Konflikte mit der Familie, Krisenanrufe in Ihrem Büro und im schlimmsten Fall der Abbruch. Für Sie heißt das Neuvermittlung und unzufriedene Kundinnen und Kunden.</P>
          <P><b>Gut geschulte Kräfte arbeiten sicherer, bleiben länger und machen Familien zufrieden.</b></P>
        </div>
      </Split>
    </Band>

    <Band tone="sand" id="themen">
      <Kicker>Die Themen</Kicker>
      <H2>Das ganze Pflege-ABC. Zusammengestellt nach Ihrem Bedarf.</H2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-8">
        {themen.map((t) => (
          <Card key={t.t}>
            <IconTile><t.icon /></IconTile>
            <h3 className="text-xl font-bold leading-tight mb-2">{t.t}</h3>
            <p className="text-muted-foreground leading-relaxed">{t.d}</p>
          </Card>
        ))}
      </div>
    </Band>

    <Band>
      <Split>
        <Photo src="radka-gehirn.webp" alt="Radka Eder, Spezialistin für Demenz" ratio="aspect-[4/4.6]" className="max-w-md w-full mx-auto" width={900} height={1350} />
        <div>
          <Kicker>Was mich unterscheidet</Kicker>
          <H2>Demenz zieht sich durch jedes Thema</H2>
          <P>Viele Ihrer Klientinnen und Klienten haben eine Demenz. Dann funktioniert auch das Pflege-ABC anders. Deshalb zeige ich bei jedem Thema, worauf Ihre Kräfte bei Demenz achten müssen.</P>
          <ul className="grid gap-3 my-6">
            {[
              ["Diabetes:", "Was tun, wenn jemand vergisst, dass er schon gegessen hat?"],
              ["Wundmanagement:", "Was tun, wenn der Verband immer wieder abgenommen wird?"],
              ["Körperpflege:", "Wie gelingt sie, wenn der Klient nicht versteht, was passiert?"],
            ].map(([b, t]) => (
              <li key={b} className="bg-sand rounded-2xl px-5 py-4 leading-relaxed"><b>{b}</b> {t}</li>
            ))}
          </ul>
          <P><b>Ihre Kräfte bekommen Pflegewissen und Demenzwissen in einer Fortbildung.</b></P>
        </div>
      </Split>
    </Band>

    <Band tone="sand">
      <Split reverse>
        <Photo src="radka-zeigt.webp" alt="Radka Eder, Pflegeexpertin und Trainerin" ratio="aspect-[4/4.6]" className="max-w-md w-full mx-auto" width={900} height={1350} />
        <div>
          <Kicker>Wer Ihre Kräfte schult</Kicker>
          <H2>Eine Pflegefachfrau, die auch Ihre Seite kennt</H2>
          <P>Ich bin Radka Eder. Seit über 15 Jahren arbeite ich in der Altenpflege, viele Jahre davon als Führungskraft, unter anderem in der Leitung des Betreuungs- und Pflegedienstes. Ich kenne Dienstpläne, Personalausfälle und Gespräche mit besorgten Angehörigen aus eigener Erfahrung. Deshalb schule ich so, dass das Wissen am nächsten Tag im Einsatz ankommt.</P>
          <Ticks items={[
            "Diplomierte Gesundheits- und Krankenpflegerin",
            "Akademische Gesundheits- und Pflegemanagerin",
            "MAS Demenztrainerin",
            "Diplomierte Seniorentrainerin",
            "Langjährige Führungskraft in der Pflege",
          ]} />
          <Link to="/ueber-mich" className="text-primary font-bold underline underline-offset-4">Alle Qualifikationen und Auszeichnungen</Link>
        </div>
      </Split>
    </Band>

    <Band>
      <Kicker>So läuft die Fortbildung</Kicker>
      <H2>Praxisnah, online, in einfacher Sprache</H2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-8">
        {ablauf.map((t) => (
          <Card key={t.t}>
            <IconTile><t.icon /></IconTile>
            <h3 className="text-xl font-bold leading-tight mb-2">{t.t}</h3>
            <p className="text-muted-foreground leading-relaxed">{t.d}</p>
          </Card>
        ))}
      </div>
    </Band>

    <Band tone="sand" id="programme">
      <Kicker>Zwei Programme</Kicker>
      <H2>Für Betreuungskräfte und für Pflegepersonal</H2>
      <div className="grid gap-5 md:grid-cols-2 mt-8">
        <Programm
          id="fokusbetreuung"
          kicker="Für 24-Stunden- und Betreuungsagenturen"
          name="FokusBetreuung"
          claim="Das Pflege-ABC für den Alltag zuhause."
          text="Ihre Betreuungskräfte lernen, was sie im Einsatz wirklich brauchen, und wo ihre Grenzen bei delegierten Tätigkeiten liegen."
          items={["Körperpflege, Mobilität, Essen und Trinken", "Zusammenarbeit mit Familie und Hausarzt", "Material in der Sprache Ihrer Kräfte", "Demenz in jedem Thema"]}
        />
        <Programm
          id="fokuspflege"
          kicker="Für Pflegepersonalagenturen"
          name="FokusPflege"
          claim="Fachliche Vertiefung für Pflegepersonal."
          text="Ihre Pflegekräfte frischen Wissen auf und erfüllen dabei ihre Fortbildungspflicht nach GuKG."
          items={["Wundmanagement, Diabetes, PEG-Sonde", "Palliativversorgung", "Mit Teilnahmebestätigung zur Dokumentation", "Demenz in jedem Thema"]}
        />
      </div>
      <p className="mt-6 font-semibold text-muted-foreground">In beiden Programmen: feste Fragerunden und Themen nach Ihrem Bedarf.</p>

      <h3 className="text-2xl font-bold mt-12 mb-5">Drei Formate, für beide Programme</h3>
      <div className="grid gap-5 md:grid-cols-3">
        {formate.map(([k, t, d]) => (
          <Card key={t}>
            <Tag>{k}</Tag>
            <h3 className="text-xl font-bold leading-tight mb-2">{t}</h3>
            <p className="text-muted-foreground leading-relaxed">{d}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-3 mt-12">
        {schritte.map(([t, d]) => (
          <div key={t} className="border-l-4 border-gold-light pl-5">
            <h3 className="text-xl font-bold mb-1">{t}</h3>
            <p className="text-muted-foreground leading-relaxed">{d}</p>
          </div>
        ))}
      </div>
      <Btns>
        <Btn to={CALENDLY_URL} icon={<PhoneIcon />}>Kostenloses Erstgespräch buchen</Btn>
        <Btn to="/kontakt" variant="ghost">Nachricht schreiben</Btn>
      </Btns>
    </Band>

    <Band>
      <Kicker>Häufige Fragen</Kicker>
      <H2>Fragen von Agenturen</H2>
      <FaqList items={faqs} />
    </Band>

    <Band tone="sand">
      <div className="max-w-3xl mx-auto text-center">
        <H2>Sie führen ein größeres Unternehmen ohne Pflegebezug?</H2>
        <P className="mx-auto">Für Unternehmen gibt es eine eigene Website mit Angeboten, die auf Ihre Situation zugeschnitten sind.</P>
        <Btns className="mt-2 justify-center"><Btn to={COMPANY_SITE_URL} variant="ghost">Zu den Angeboten für Unternehmen</Btn></Btns>
        <p className="text-muted-foreground mt-8">
          Sie suchen Unterstützung für Ihre eigene Familie?{" "}
          <Link to="/fuer-angehoerige" className="text-primary font-semibold underline underline-offset-2">Zum Bereich für Familien</Link>
        </p>
      </div>
    </Band>
  </Page>
);

export default Agenturen;
