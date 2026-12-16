import { Page, Band, Split, Kicker, H1, H2, Lead, P, Btn, Btns, Chips, Photo, Card, Ticks, FaqList, faqSchema, KanalSection, KanalLink, PhoneIcon, WaIcon, FaqItem } from "@/components/site";
import { CALENDLY_URL, WHATSAPP_CHAT_URL } from "@/lib/links";

// Eckdaten des Familienseminars an einer Stelle.
const SEMINAR = { preis: "600 €", dauer: "3 Stunden", personen: "bis zu 20 Personen" };

const facts = [
  ["Format", "Online, von überall"],
  ["Dauer", SEMINAR.dauer],
  ["Gruppe", SEMINAR.personen],
  ["Preis", `${SEMINAR.preis} Endpreis`],
  ["Vorbereitung", "Vorgespräch mit eurer Koordination"],
  ["Termin", "nach Vereinbarung"],
];

const schritte = [
  ["1. Vorgespräch mit eurer Koordination", "Eine Person aus der Familie koordiniert. Mit ihr spreche ich 30 Minuten kostenlos über eure Situation."],
  ["2. Themen und Termin", "Sie sammelt die Fragen der Familie. Wir legen fest, was am wichtigsten ist, und finden einen Termin für alle."],
  ["3. Euer Seminar", "Online per Videocall, bis zu 20 Personen. Alle sind von zuhause aus dabei und können mitreden."],
];

const faqs: FaqItem[] = [
  { q: "Wie läuft das Familienseminar online ab?", a: "Per Videocall. Ihr braucht nur ein Handy, Tablet oder einen Computer mit Internet. Jedes Familienmitglied kann von zuhause aus dabei sein." },
  { q: "Wer kann teilnehmen?", a: "Töchter, Söhne, Enkel und alle, die euren Elternteil begleiten, bis zu 20 Personen. Das Seminar passt für jede Familie mit 24-Stunden-Betreuung. Ist Demenz im Spiel, nehmen wir das bei jedem Thema mit." },
  { q: "Was kostet das Familienseminar?", a: "600 € für 3 Stunden. Das ist der Endpreis für eure ganze Familie, egal ob 4 oder 20 Personen dabei sind. Braucht ihr mehr Zeit oder besondere Themen, mache ich euch ein individuelles Angebot." },
  { q: "Wie viele Personen können dabei sein?", a: "Bis zu 20. Ich halte die Gruppe bewusst so groß, dass alle mitreden können. So bleibt Zeit für eure Fragen, und niemand ist nur Zuschauer." },
  {
    q: "Sind andere Familien dabei?",
    a: "Nein. Das Familienseminar ist nur für eure Familie und ganz auf eure Situation zugeschnitten. Daneben gibt es offene Seminare, bei denen Angehörige aus verschiedenen Familien dabei sind. Die Termine kündige ich zuerst im WhatsApp-Kanal an, und wer ihn abonniert, ist zu besonderen Konditionen dabei.",
    node: <>Nein. Das Familienseminar ist nur für eure Familie und ganz auf eure Situation zugeschnitten. Daneben gibt es offene Seminare, bei denen Angehörige aus verschiedenen Familien dabei sind. Die Termine kündige ich zuerst im <KanalLink /> an, und wer ihn abonniert, ist zu besonderen Konditionen dabei.</>,
  },
  { q: "Hilfst du auch beim Pflegegeld?", a: "Ja. Pflegegeld ist eines der Themen im Seminar. Ich bin Expertin für Pflegegeldbegleitung und erkläre euch, worauf es bei Antrag und Begutachtung ankommt." },
  { q: "Wer organisiert das Seminar in unserer Familie?", a: "Eine Person aus eurer Familie übernimmt die Koordination. Mit ihr führe ich vorab ein kostenloses Vorgespräch. Sie sammelt die Fragen der anderen, stimmt den Termin ab und gibt den Link zum Videocall weiter. Den Rest übernehme ich." },
  { q: "Wie bekommen wir einen Termin?", a: "Die Person, die bei euch koordiniert, bucht ein kostenloses Vorgespräch. Darin klären wir eure Fragen, eure Themen und einen Termin, der für alle passt." },
];

const Familienseminar = () => (
  <Page
    title="Familienseminar online: Pflege und Demenz zuhause | FokusDemenz"
    description="Familienseminar online für Angehörige mit 24-Stunden-Betreuung: Pflegegeld, Hilfsmittel, Körperpflege, Mobilität und Demenz. 3 Stunden, bis zu 20 Personen, 600 €. Mit Pflegeexpertin Radka Eder."
    path="/familienseminar"
    faqData={faqSchema(faqs)}
  >
    <Band tone="hero">
      <Split>
        <div>
          <Kicker>Familienseminar online</Kicker>
          <H1>Gut versorgt zuhause. Gemeinsam als Familie.</H1>
          <Lead>Mutter oder Vater wird zuhause von einer 24-Stunden-Kraft betreut, und ihr habt mehr Fragen als Antworten? Im Familienseminar klären wir alles, was euch gerade beschäftigt. Vom Pflegegeld bis zur Demenz. Mit der ganzen Familie an einem Tisch, auch wenn ihr an verschiedenen Orten wohnt.</Lead>
          <Btns>
            <Btn to={CALENDLY_URL} icon={<PhoneIcon />}>Kostenloses Vorgespräch buchen</Btn>
            <Btn to={WHATSAPP_CHAT_URL} variant="ghost" icon={<WaIcon />}>Per WhatsApp fragen</Btn>
          </Btns>
          <Chips items={["Online per Videocall", SEMINAR.dauer, SEMINAR.personen, SEMINAR.preis, "Termin nach Vereinbarung"]} />
        </div>
        <Photo src="haende.webp" alt="Hände halten gemeinsam einen Blumenstrauß" ratio="aspect-[4/3.3]" eager width={1400} height={788} />
      </Split>
    </Band>

    <Band>
      <Split>
        <div>
          <Kicker>Kennt ihr das?</Kicker>
          <H2>Jeder in der Familie weiß etwas anderes. Und keiner das Ganze.</H2>
        </div>
        <div>
          <P>Deine Schwester telefoniert mit der Betreuerin, dein Bruder kümmert sich um das Geld, und du liest nachts im Internet über Pflegegeld. Jeder gibt sein Bestes. Trotzdem fühlt es sich an, als würdet ihr nebeneinander her arbeiten.</P>
          <P>Die Betreuungskraft bekommt drei verschiedene Anweisungen. Wichtige Fragen bleiben liegen. Und die Sorge um Mutter oder Vater wird nicht kleiner.</P>
          <P><b>Im Familienseminar bekommt ihr alle denselben Stand.</b> Von einer Pflegefachkraft, die eure Situation aus über 15 Jahren Praxis kennt.</P>
        </div>
      </Split>
    </Band>

    <Band tone="sand">
      <div className="grid gap-10 md:gap-16 md:grid-cols-2">
        <div>
          <Kicker>Was im Seminar Platz hat</Kicker>
          <H2>Eure Fragen bestimmen das Programm</H2>
          <Ticks items={[
            <><b>Pflegegeld:</b> Antrag, Begutachtung und worauf ihr achten solltet</>,
            <><b>Hilfsmittel:</b> was es gibt und wie ihr dazu kommt</>,
            <><b>Pflege im Alltag:</b> Körperpflege, Mobilität, Essen und Trinken, Schlaf und alle anderen Aktivitäten des täglichen Lebens</>,
            <><b>Ernährung über eine PEG-Sonde</b></>,
            <><b>Aktivierung:</b> Beschäftigung, die Freude macht und Fähigkeiten erhält</>,
            <><b>Demenz:</b> verstehen, was passiert, und richtig reagieren</>,
            <><b>Und bei jedem Thema:</b> was gilt, wenn Demenz dazukommt</>,
            <><b>Zusammenarbeit mit der Betreuungskraft:</b> klare Absprachen, weniger Missverständnisse</>,
          ]} />
          <h3 className="text-xl font-bold mt-8">Fachvorträge auf Wunsch</h3>
          <Chips items={["Diabetes", "Wundmanagement", "Demenz", "Palliativversorgung"]} />
        </div>
        <div>
          <Kicker>Danach</Kicker>
          <H2>Was sich für euch ändert</H2>
          <Ticks items={[
            "Ihr wisst, welche Unterstützung euch zusteht und wie ihr dazu kommt.",
            "Ihr versteht, was bei Mutter oder Vater gerade passiert, und reagiert ruhiger.",
            "Ihr entscheidet gemeinsam, mit einem Plan, den alle kennen.",
            "Die Betreuungskraft bekommt klare Absprachen statt widersprüchlicher Anweisungen.",
          ]} />
          <dl className="grid gap-3 sm:grid-cols-2 mt-8">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-card border border-border rounded-2xl p-4">
                <dt className="text-sm font-bold text-muted-foreground mb-1">{k}</dt>
                <dd className="text-lg font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <P className="mt-8 text-[0.95rem] text-muted-foreground">Das Familienseminar gehört ganz euch: zugeschnitten auf eure Familie, nur ihr seid dabei. Ihr braucht mehr Zeit oder habt besondere Themen? Ich mache euch gern ein individuelles Angebot.</P>
          <P className="text-[0.95rem] text-muted-foreground">Lieber erst in einer offenen Runde mit anderen Angehörigen dabei sein? Die Termine für offene Seminare kündige ich im <KanalLink /> an. Wer ihn abonniert, ist zu besonderen Konditionen dabei.</P>
        </div>
      </div>
    </Band>

    <Band>
      <Kicker>So einfach geht es</Kicker>
      <H2>In drei Schritten zu eurem Familienseminar</H2>
      <div className="grid gap-5 md:grid-cols-3 mt-8">
        {schritte.map(([t, d]) => (
          <Card key={t} className="bg-sand border-transparent">
            <h3 className="text-xl font-bold leading-tight mb-2">{t}</h3>
            <p className="text-muted-foreground leading-relaxed">{d}</p>
          </Card>
        ))}
      </div>
      <Btns><Btn to={CALENDLY_URL} icon={<PhoneIcon />}>Kostenloses Vorgespräch buchen</Btn></Btns>
    </Band>

    <Band tone="sand">
      <Split reverse>
        <Photo src="radka-fenster.webp" alt="Radka Eder, Pflegeexpertin und Leiterin des Familienseminars" ratio="aspect-[4/4.6]" className="max-w-md w-full mx-auto" width={900} height={1350} />
        <div>
          <Kicker>Wer das Seminar leitet</Kicker>
          <H2>Pflegewissen in einer Sprache, die jede und jeder versteht</H2>
          <P>Ich bin Radka Eder, diplomierte Gesundheits- und Krankenpflegerin, langjährige Führungskraft in der Pflege und Expertin für Pflegegeldbegleitung. Seit über 15 Jahren arbeite ich mit älteren Menschen und ihren Familien. Demenz ist mein Spezialgebiet.</P>
          <P>Ich erkläre ohne Fachchinesisch. So, dass am Ende alle in der Familie dasselbe verstanden haben.</P>
          <Chips items={["Dipl. Gesundheits- und Krankenpflegerin", "Akad. Pflegemanagerin", "MAS Demenztrainerin", "Expertin für Pflegegeldbegleitung"]} />
        </div>
      </Split>
    </Band>

    <Band>
      <Kicker>Häufige Fragen</Kicker>
      <H2>Fragen zum Familienseminar</H2>
      <FaqList items={faqs} />
      <Btns>
        <Btn to={CALENDLY_URL} icon={<PhoneIcon />}>Kostenloses Vorgespräch buchen</Btn>
        <Btn to={WHATSAPP_CHAT_URL} variant="ghost" icon={<WaIcon />}>Per WhatsApp fragen</Btn>
      </Btns>
    </Band>

    <KanalSection />
  </Page>
);

export default Familienseminar;
