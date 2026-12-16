import { Link } from "react-router-dom";
import { Compass, GraduationCap, MapPin } from "lucide-react";
import { Page, Band, Split, Kicker, H1, H2, Lead, P, Btn, Btns, Photo, Card, IconTile, FaqList, faqSchema, LeitfadenSection, KanalSection, GespraechSection, PhoneIcon, FaqItem } from "@/components/site";
import { CALENDLY_URL } from "@/lib/links";

const gruende = [
  { icon: Compass, t: "Niemand erklärt euch das System", d: "Pflegegeld, Hilfsmittel, Zuständigkeiten: Familien müssen sich alles selbst zusammensuchen. Meist dann, wenn ohnehin alles brennt." },
  { icon: GraduationCap, t: "Nicht jede Betreuungskraft hat eine Pflegeausbildung", d: "Viele geben ihr Bestes. Bei Körperpflege, Mobilität, PEG-Sonde oder Demenz stoßen sie aber an Grenzen. Dazu kommen manchmal Sprachbarrieren." },
  { icon: MapPin, t: "Du bist weit weg und sollst alles lösen", d: "Du organisierst die Betreuung neben Beruf und eigener Familie. Und bekommst nur die Krisen mit, nicht den Alltag." },
];

const faqs: FaqItem[] = [
  { q: "Ist das nur etwas für Familien, wenn Demenz im Spiel ist?", a: "Nein. Ich begleite Familien mit 24-Stunden-Betreuung bei allen Pflegethemen. Weil ich auf Demenz spezialisiert bin, zeige ich bei jedem Thema auch, was gilt, wenn Demenz dazukommt." },
  { q: "Wer hilft mir beim Pflegegeld?", a: "Pflegegeld ist eines meiner Kernthemen. Ich bin Expertin für Pflegegeldbegleitung und erkläre dir, worauf es bei Antrag und Begutachtung ankommt. Im kostenlosen Gespräch schauen wir, wo ihr gerade steht." },
  { q: "Was kann ich tun, wenn meine Mutter die Betreuerin ablehnt?", a: "Ablehnung hat fast immer einen Grund: Angst, Scham oder das Gefühl, entmündigt zu werden. Hilfreich sind feste Abläufe, eine ruhige Einführung der Betreuerin über vertraute Dinge und keine Diskussionen darüber, ob Hilfe nötig ist." },
  { q: "Wie unterstütze ich die Betreuungskraft, wenn ich nicht vor Ort bin?", a: "Gib ihr Wissen über deinen Elternteil: Lebensgeschichte, Vorlieben, Abneigungen, Rituale und Lieblingsmusik. Je mehr sie weiß, desto besser kann sie reagieren. Feste Telefonzeiten entlasten euch beide." },
  { q: "Was hilft bei Unruhe in der Nacht?", a: "Ruhige Nächte beginnen am Tag. Bewegung, Tageslicht und Aufgaben, die Freude machen, stabilisieren die innere Uhr. Am Abend hilft ein Ritual, das jeden Tag gleich ist, und in der Nacht ein leises „Ich bin da“ statt langer Erklärungen. Alles Schritt für Schritt im Gratis-Leitfaden." },
  {
    q: "Für wen ist das Familienseminar gedacht?",
    a: "Für Töchter, Söhne und alle in der Familie, deren Mutter oder Vater zuhause mit einer 24-Stunden-Betreuung lebt. Es findet online statt, bis zu 20 Personen können dabei sein, und es kostet 600 €. Mehr zum Familienseminar",
    node: <>Für Töchter, Söhne und alle in der Familie, deren Mutter oder Vater zuhause mit einer 24-Stunden-Betreuung lebt. Es findet online statt, bis zu 20 Personen können dabei sein, und es kostet 600 €. <Link to="/familienseminar" className="text-primary font-semibold underline underline-offset-2">Mehr zum Familienseminar</Link></>,
  },
];

const Angehoerige = () => (
  <Page
    title="Hilfe für Angehörige bei 24-Stunden-Betreuung | FokusDemenz"
    description="Deine Mutter oder dein Vater wird zuhause von einer 24-Stunden-Kraft betreut? Hilfe bei Pflegegeld, Hilfsmitteln, Körperpflege, Mobilität, Unruhe und Demenz von Pflegeexpertin Radka Eder."
    path="/fuer-angehoerige"
    faqData={faqSchema(faqs)}
  >
    <Band tone="hero">
      <Split>
        <div>
          <Kicker>Für Familien</Kicker>
          <H1>24-Stunden-Betreuung zuhause: Hilfe für Angehörige</H1>
          <Lead>Du hast für deine Mutter oder deinen Vater eine 24-Stunden-Betreuung organisiert. Und trotzdem tauchen jeden Tag neue Fragen auf. Zum Pflegegeld, zu Hilfsmitteln, zur Körperpflege, zu Stürzen oder unruhigen Nächten. Und du fühlst dich für alles verantwortlich, obwohl du nicht vor Ort bist.</Lead>
          <Btns>
            <Btn to={CALENDLY_URL} icon={<PhoneIcon />}>Kostenloses Gespräch buchen</Btn>
            <Btn to="/fuer-angehoerige#leitfaden" variant="ghost">Gratis-Leitfaden holen</Btn>
          </Btns>
        </div>
        <Photo src="spaziergang.webp" alt="Spaziergang an der frischen Luft mit einer älteren Dame im Rollstuhl" ratio="aspect-[4/3.3]" eager width={1400} height={933} />
      </Split>
    </Band>

    <Band>
      <Kicker>Warum es so schwierig ist</Kicker>
      <H2>Drei Gründe, die ich immer wieder sehe</H2>
      <div className="grid gap-5 md:grid-cols-3 mt-8">
        {gruende.map((g) => (
          <Card key={g.t}>
            <IconTile><g.icon /></IconTile>
            <h3 className="text-xl font-bold leading-tight mb-2">{g.t}</h3>
            <p className="text-muted-foreground leading-relaxed">{g.d}</p>
          </Card>
        ))}
      </div>
    </Band>

    <Band tone="sand">
      <Split>
        <div>
          <Kicker>Mein Spezialgebiet</Kicker>
          <H2>Und wenn Demenz dazukommt, weiß ich, was anders ist</H2>
        </div>
        <div>
          <P>Bei Demenz funktioniert vieles anders: die Körperpflege, das Essen, der Schlaf, sogar die Begutachtung für das Pflegegeld. Weil Demenz mein Spezialgebiet ist, zeige ich dir bei jedem Thema auch, worauf ihr dann achten müsst.</P>
          <P>So bekommst du Pflegewissen und Demenzwissen aus einer Hand. Von einer diplomierten Pflegefachkraft, die beides aus der Praxis kennt.</P>
          <Btns>
            <Btn to="/familienseminar" variant="ghost">Zum Familienseminar</Btn>
            <Btn to={CALENDLY_URL} variant="ghost">Kostenloses Gespräch</Btn>
          </Btns>
        </div>
      </Split>
    </Band>

    <LeitfadenSection />

    <Band>
      <Kicker>Häufige Fragen</Kicker>
      <H2>Was Angehörige mich am häufigsten fragen</H2>
      <FaqList items={faqs} />
    </Band>

    <KanalSection />
    <GespraechSection />
  </Page>
);

export default Angehoerige;
