import { Page, Band, Split, Kicker, H1, H2, Lead, P, Btn, Chips, Photo, Card, Ticks, Quote } from "@/components/site";

const prinzip = [
  ["Verhalten ist die Sprache", "Was ein Mensch mit Demenz tut, ist eine Mitteilung."],
  ["Gefühle sind der Schlüssel", "Hinter Unruhe oder Ablehnung steht fast immer ein Gefühl."],
  ["Bedürfnisse sind die Botschaft", "Wer das Bedürfnis erkennt, kann darauf antworten."],
  ["Menschlichkeit ist die Antwort", "Am Ende zählt, wie wir einander begegnen."],
];

const UeberMich = () => (
  <Page
    title="Radka Eder: Pflegeexpertin mit Schwerpunkt Demenz | FokusDemenz"
    description="Radka Eder ist diplomierte Gesundheits- und Krankenpflegerin, akademische Pflegemanagerin, MAS Demenztrainerin und langjährige Führungskraft in der Pflege aus Österreich. Schwerpunkt Demenz und 24-Stunden-Betreuung."
    path="/ueber-mich"
  >
    <Band tone="hero">
      <Split>
        <div>
          <Kicker>Über mich</Kicker>
          <H1>Ich bin Radka Eder. Ich übersetze Demenz.</H1>
          <Lead>Diplomierte Gesundheits- und Krankenpflegerin, akademische Gesundheits- und Pflegemanagerin, MAS Demenztrainerin, Keynote-Speakerin und Buchautorin.</Lead>
          <Chips items={["15+ Jahre Altenpflege", "Langjährige Führungskraft in der Pflege", "Speakerin und Buchautorin"]} />
        </div>
        <Photo src="radka-gehirn.webp" alt="Radka Eder mit einem Gehirnmodell" ratio="aspect-[4/4.6]" className="max-w-md w-full mx-auto" eager width={900} height={1350} />
      </Split>
    </Band>

    <Band>
      <div className="max-w-3xl">
        <Kicker>Warum mir das so wichtig ist</Kicker>
        <H2>Angefangen hat alles mit meiner Urgroßmutter</H2>
        <P>Ihr Verhalten wurde damals nicht verstanden, sie galt einfach als „verrückt“. Auch die Ärzte erkannten ihre Erkrankung nicht. Erst in meiner Pflegeausbildung wurde mir klar: Sie hatte Demenz. Ihr Leben hätte anders verlaufen können, wenn die Menschen um sie herum mehr gewusst hätten.</P>
        <P>Seitdem habe ich als Pflegefachkraft und Führungskraft immer wieder erlebt, wie viel Wissen, Geduld und der richtige Umgang verändern können. Und wie verzweifelt Familien und Betreuungskräfte oft sind, weil ihnen genau dieses Wissen fehlt.</P>
        <Quote>Menschen mit Demenz brauchen nicht nur Pflege. Sie brauchen Menschen, die sie verstehen.</Quote>
      </div>
    </Band>

    <Band tone="sand">
      <Split className="items-start">
        <div>
          <Kicker>Qualifikationen</Kicker>
          <H2>Was ich mitbringe</H2>
          <Ticks items={[
            "Diplomierte Gesundheits- und Krankenpflegerin",
            "Akademische Gesundheits- und Pflegemanagerin",
            "MAS Demenztrainerin",
            "Expertin für Pflegegeldbegleitung im Gesundheits- und Sozialbereich",
            "Diplomierte Seniorentrainerin",
            "Zertifizierte Keynote-Speakerin (TheKEY bei Greator)",
            "Langjährige Führungskraft in der Pflege, unter anderem Leitung des Betreuungs- und Pflegedienstes",
          ]} />
        </div>
        <div>
          <Kicker>Auszeichnungen</Kicker>
          <H2>Auf der Bühne</H2>
          <Ticks items={[
            "Excellence Award, International Speaker Slam Wiesbaden 2025",
            "Inspiration Stage Award, Founder Summit Wiesbaden 2025",
          ]} />
          <Photo src="radka-buehne.webp" alt="Radka Eder auf der Bühne" ratio="aspect-[16/10]" width={1280} height={853} />
        </div>
      </Split>
    </Band>

    <Band>
      <Kicker>Wie ich arbeite</Kicker>
      <H2>Das Dolmetscher-Prinzip</H2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-8">
        {prinzip.map(([t, d], i) => (
          <Card key={t} className="bg-sand border-transparent">
            <span className="text-3xl font-bold text-accent mb-3" aria-hidden="true">{i + 1}</span>
            <h3 className="text-xl font-bold leading-tight mb-2">{t}</h3>
            <p className="text-muted-foreground leading-relaxed">{d}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 mt-12">
        <Card className="md:p-9">
          <Kicker>Für Familien</Kicker>
          <h3 className="text-2xl font-bold leading-tight mb-2">Pflegewissen, Leitfaden und Familienseminar</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">Für Töchter und Söhne, deren Eltern mit 24-Stunden-Betreuung zuhause leben.</p>
          <Btn to="/fuer-angehoerige" className="mt-auto self-start">Zum Bereich für Familien</Btn>
        </Card>
        <Card dark className="md:p-9 text-aubergine-foreground bg-aubergine">
          <Kicker dark>Für Agenturen</Kicker>
          <h3 className="text-2xl font-bold leading-tight mb-2">Fortbildungen für Betreuungs- und Pflegekräfte</h3>
          <p className="text-aubergine-foreground/85 leading-relaxed mb-6">Das ganze Pflege-ABC online, Themen nach Wunsch, mit festen Fragerunden.</p>
          <Btn to="/fuer-agenturen" variant="ghost" className="mt-auto self-start">Zum Bereich für Agenturen</Btn>
        </Card>
      </div>
    </Band>
  </Page>
);

export default UeberMich;
