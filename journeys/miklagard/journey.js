// On the desktop journey home, steer a trading boat between rocks and haul it over a portage.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: "miklagard",
  name: "Naar Miklagard",
  number: "34",
  meta: {
    title: "Met een schip over land",
    description: "Vaar met de Vikingen van de Oostzee naar Constantinopel. Een leesreis voor Alex."
  },
  card: {
    title: "Op naar *Miklagard*",
    blurb: "Hoe krijgt een bemanning haar schip van de ene rivier naar de andere? Reis met de Vikingen mee naar de stad van de keizer."
  },
  home: {
    label: "LEESREIS 34 · DE DNJEPR",
    greeting: "Schuif aan bij de roeiers, Alex.",
    heading: [
      "Op naar",
      "*Miklagard.*"
    ],
    description: "Vanuit Zweden vaart een schip naar de stad van de keizer. Onderweg moeten de roeiers iets bijzonders doen: met boot en al het land op.",
    cta: "Ga aan boord",
    location: "OP WEG NAAR DE BOSPORUS",
    stamp: [
      "PER SCHIP",
      "Miklagard",
      "OVER LAND"
    ],
    caption: "Tussen de rotsen door, met de stad van de keizer in het verschiet.",
    routeHeading: "Van de Oostzee naar de Bosporus"
  },
  chapters: [
    {
      title: "Eén stad, twee namen",
      short: "De grote stad",
      label: "ZWEDEN · DE OOSTZEE",
      icon: "☼",
      aside: "Op weg naar Miklagard",
      caption: "Achter de bochten van de rivier wacht de verre stad.",
      note: "EEN VERRE MARKT"
    },
    {
      title: "Met de boot het land op",
      short: "Over de waterscheiding",
      label: "TUSSEN TWEE STROOMGEBIEDEN",
      icon: "≋",
      aside: "Van rivier naar rivier",
      caption: "De lading ligt op de oever. Samen slepen de reizigers de lichte boot naar het volgende water.",
      note: "EVEN NIET ROEIEN"
    },
    {
      title: "Boten voor de Roes",
      short: "Aan de kade van Kyiv",
      label: "KYIV · DE ROES",
      icon: "❧",
      aside: "Een boot uit één stam",
      caption: "Een botenbouwer holt een boomstam uit. Na de dooi kan de nieuwe boot naar Kyiv.",
      note: "WINTERWERK"
    },
    {
      title: "Op de tast door de stroom",
      short: "Langs de rotsen",
      label: "DE DNJEPR · DE STROOMVERSNELLINGEN",
      icon: "≈",
      aside: "Voeten op de rivierbodem",
      caption: "Met een lange stok duwt een man de boot langs de stenen.",
      note: "PAS VOOR PAS"
    },
    {
      title: "Aan de poort van de keizer",
      short: "De stadsmuren",
      label: "CONSTANTINOPEL · DE BOSPORUS",
      icon: "✦",
      aside: "Onder de muren",
      caption: "Achter de muren van Constantinopel woont de keizer voor wie later ook noorderlingen de wacht houden.",
      note: "BIJ DE KEIZER"
    }
  ],
  dictionary: {
    "Byzantijnse Rijk": "Het oostelijke deel van het oude Romeinse Rijk, dat vanuit Constantinopel werd bestuurd.",
    Oudnoords: "De taal die de mensen in Scandinavië in de Vikingtijd spraken.",
    Miklagard: "De naam die de Vikingen gebruikten voor Constantinopel.",
    "Slavische talen": "Een groep verwante talen in onder meer Oost-Europa, waartoe ook het Oekraïens behoort.",
    Tsargrad: "Een Slavische naam voor Constantinopel die verwijst naar de keizer.",
    pelzen: "Dierenvellen met de haren er nog aan.",
    zijde: "Een gladde stof gemaakt van draden uit de cocons van zijderupsen.",
    monding: "De plek waar een rivier uitkomt in zee, een meer of een andere rivier.",
    Neva: "De rivier die water van het Ladogameer naar de Oostzee voert.",
    Ladogameer: "Een groot meer in het noordwesten van het huidige Rusland.",
    Volchov: "Een rivier die langs Novgorod naar het Ladogameer stroomt.",
    Dnjepr: "De rivier die via Kyiv naar de Zwarte Zee stroomt.",
    stroomgebieden: "Gebieden waar het water naar dezelfde rivier en haar zijrivieren stroomt.",
    vestigden: "Gingen ergens wonen om er te blijven.",
    "rijk van de Roes": "Een middeleeuws rijk in Oost-Europa waarin verschillende volken leefden.",
    machtscentrum: "Een plaats waar leiders belangrijke besluiten nemen.",
    vorsten: "Heersers over een land of gebied.",
    tribuut: "Geld of goederen die mensen aan een heerser moeten afstaan.",
    bijenwas: "Het materiaal waarvan bijen hun raten maken en mensen bijvoorbeeld kaarsen maken.",
    stroomversnellingen: "Stukken van een rivier waar het water plotseling veel sneller stroomt.",
    woelige: "Onrustige, met veel beweging in het water.",
    loodsten: "Hielpen om veilig door een moeilijke doorgang te varen.",
    hindernissen: "Dingen die het moeilijk maken om verder te komen.",
    Bosporus: "De smalle doorgang tussen twee zeeën bij Istanbul.",
    zeestraat: "Een smalle strook water die twee grotere wateren verbindt.",
    vloot: "Een groep schepen die bij elkaar horen.",
    plunderden: "Roofden met geweld spullen uit huizen of dorpen.",
    nederzettingen: "Plaatsen waar mensen bij elkaar zijn gaan wonen.",
    buit: "Spullen die iemand bij een overval heeft meegenomen.",
    verdragen: "Officiële afspraken tussen landen of heersers.",
    "Varangiaanse Garde": "Een groep soldaten in dienst van de Byzantijnse keizer met veel krijgers uit het noorden.",
    lijfwacht: "Een persoon of groep met de taak iemand te beschermen."
  },
  questions: [
    {
      q: "Wat valt op aan de namen Miklagard en Tsargrad?",
      options: [
        "Ze noemen allebei een handelswaar uit de stad.",
        "Ze horen bij twee haltes op dezelfde rivier.",
        "Ze beschrijven dezelfde stad op twee manieren.",
        "Ze verwijzen naar twee keizers uit dezelfde familie."
      ],
      answer: 2,
      chapter: 0,
      explanation: "De ene naam zegt iets over de grootte van de stad, de andere over de keizer."
    },
    {
      q: "Waarom haalden de reizigers de lading uit hun boot?",
      options: [
        "Zo kregen ze de boot makkelijker over land.",
        "Zo konden ze hun pelzen aan de oever verkopen.",
        "Zo lag de boot dieper in het water.",
        "Zo hielden ze ruimte voor nieuwe roeiers."
      ],
      answer: 0,
      chapter: 1,
      explanation: "Zonder lading woog de boot minder en konden ze hem naar de volgende rivier slepen."
    },
    {
      q: "Waarom wachtten de botenbouwers tot het ijs was gesmolten?",
      options: [
        "Dan konden ze de vorst om bijenwas vragen.",
        "Dan konden ze in het bos boomstammen uithakken.",
        "Dan kwamen de kooplieden uit Zweden terug.",
        "Dan konden ze hun boten over de rivier naar Kyiv brengen."
      ],
      answer: 3,
      chapter: 2,
      explanation: "Ze maakten de boten in de winter en gebruikten daarna het open water om ze naar hun klanten te brengen."
    },
    {
      q: "Wat betekent ‘loodsten’ hier?",
      options: [
        "Ze tilden de boten op.",
        "Ze stuurden de boten veilig langs obstakels.",
        "Ze bonden de boten stevig aan elkaar vast.",
        "Ze maakten de boten aan de oever weer waterdicht."
      ],
      answer: 1,
      chapter: 3,
      explanation: "De mannen zochten met hun voeten een veilige doorgang en duwden de boot langs de rotsen."
    },
    {
      q: "Welk deel van de reis lag nog voor de boeg na de laatste stroomversnelling?",
      options: [
        "De oversteek van de Oostzee naar de Neva.",
        "De tocht langs de kust naar de Bosporus.",
        "De klim van de Dnjepr naar het Ladogameer.",
        "De vaart over de Volchov naar Novgorod."
      ],
      answer: 1,
      chapter: 3,
      explanation: "De Dnjepr kwam uit in de Zwarte Zee. De reizigers volgden de kust tot aan de zeestraat bij Constantinopel."
    },
    {
      q: "Welke taak kreeg een noorderling die bij de Varangiaanse Garde ging?",
      options: [
        "Hij bewaakte de keizer.",
        "Hij inde tribuut voor de Roes.",
        "Hij sloot verdragen namens Kyiv.",
        "Hij inspecteerde de vloot op de Dnjepr."
      ],
      answer: 0,
      chapter: 4,
      explanation: "De Garde was de persoonlijke lijfwacht van de Byzantijnse keizer."
    },
    {
      q: "Wat is de hoofdgedachte van de hele tekst?",
      options: [
        "De strijd om de Oostzee bepaalde wie er in Constantinopel over de handel mocht beslissen.",
        "De gevaren op de Dnjepr dwongen kooplieden uit Kyiv een route om de Zwarte Zee te zoeken.",
        "De keizers van Byzantium kregen via handel en verdragen de dorpen rond Kyiv in handen.",
        "De rivierroute naar Constantinopel verbond volken door handel, vestiging en strijd."
      ],
      answer: 3,
      chapter: 4,
      explanation: "Langs de route ontstond een rijk, bereikten goederen verre markten en kwamen krijgers tegenover én naast de keizer te staan."
    }
  ],
  written: [
    {
      q: "Waarom moesten de reizigers in de tweede alinea hun boot uit het water halen? Leg uit wat de stroomrichting van de rivieren daarmee te maken had.",
      label: "TEKSTBEGRIP & ANALYSE",
      chapter: 1,
      model: "De noordelijke rivieren voerden water terug naar de Oostzee. Om verder naar het zuiden te varen moesten de reizigers naar een ander stroomgebied, dat van de Dnjepr. Daarvoor moesten ze met hun boot een stuk land over."
    },
    {
      q: "Waar kwam een pels vandaan waarmee een vorst van de Roes kon handelen, en welke afspraak met de Byzantijnen was voor die handel van belang?",
      label: "TEKSTBEGRIP & ANALYSE",
      chapter: 2,
      model: "De vorst kreeg bont van dorpen die hem tribuut moesten betalen. De vorst kon het in Constantinopel laten verkopen. De Roes en de Byzantijnse keizers maakten in verdragen afspraken over die handel."
    }
  ],
  quiz: {
    mcEyebrow: "VAN OOSTZEE TOT BOSPORUS",
    mcHeading: "Wat weet jij nog van de reis, Alex?"
  },
  completion: {
    heading: [
      "Land in zicht,",
      "*Alex!*"
    ],
    text: "Ik had graag naast je aan de riemen gezeten, Alex. Waar zouden we samen aanleggen? Liefs, papa Jeremy.",
    tag: "VOOR ALEX · VAN PAPA JEREMY ♡"
  },
  art,
  animate,
};
