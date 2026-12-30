// Apollo 11, the evidence for the landing, and a three-stage lunar approach game.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: "maanlanding",
  name: "De maanlanding",
  number: "38",
  meta: {
    title: "De maanlanding",
    description: "Volg Apollo 11 en onderzoek wat foto’s, stralingsmeters en radiosignalen vertellen over de eerste maanlanding."
  },
  card: {
    title: "Sporen op de *maan*",
    blurb: "Een vlag zonder wind en een hemel zonder sterren. Wat vertellen de beelden van Apollo 11?"
  },
  home: {
    label: "LEESREIS 38 · APOLLO 11",
    greeting: "Hé Alex, wat zie jij als je een maanfoto onder de loep neemt?",
    heading: [
      "Sporen op",
      "de *maan.*"
    ],
    description: "Twee astronauten stappen uit in het maanstof. Op aarde kijkt de wereld mee. Volg hun reis en ontdek hoe je een opvallend detail op een foto kunt onderzoeken.",
    cta: "Reis mee met Apollo 11",
    location: "MAAN · ZEE VAN RUST",
    stamp: [
      "20",
      "Juli",
      "1969"
    ],
    caption: "Onder de poten van de maanlander komt de grijze vlakte steeds dichterbij.",
    routeHeading: "Van de landing naar de sporen"
  },
  chapters: [
    {
      title: "Drie mannen, één maan",
      short: "Op weg naar de maan",
      label: "APOLLO 11 · JULI 1969",
      icon: "☾",
      aside: "Boven de maan",
      caption: "De maanlander daalt af. In de verte hangt de aarde boven de horizon.",
      note: "DE AFDALING"
    },
    {
      title: "De prijs van de primeur",
      short: "De ruimtewedloop",
      label: "TWEE LANDEN · ÉÉN MAAN",
      icon: "◉",
      aside: "Nieuws in de huiskamer",
      caption: "De maanlanding komt de huiskamer binnen via een televisie met een bol scherm en twee draaiknoppen.",
      note: "DE UITZENDING"
    },
    {
      title: "Een vlag zonder wind",
      short: "Kijken naar een foto",
      label: "CAMERA · MAANBODEM",
      icon: "▧",
      aside: "Een ogenblik op film",
      caption: "De dwarsstang houdt de geplooide vlag omhoog. Achter het witte pak is de hemel zwart.",
      note: "HET FILMBEELD"
    },
    {
      title: "Ademen in een ruimtepak",
      short: "Het pak op de proef",
      label: "VACUÜMKAMER · 1968",
      icon: "◍",
      aside: "Een proef op aarde",
      caption: "Door het ronde raam van de vacuümkamer is een astronaut met een rugzak en een traptrede te zien.",
      note: "DE PROEF"
    },
    {
      title: "Wie luisterde er mee?",
      short: "Sporen van de reis",
      label: "JODRELL BANK · ENGELAND",
      icon: "◖",
      aside: "Een oor voor de ruimte",
      caption: "De grote schotel vangt zwakke radiosignalen uit de ruimte op.",
      note: "DE ONTVANGST"
    }
  ],
  dictionary: {
    maanlander: "Een voertuig waarmee astronauten op de maan kunnen landen.",
    "Apollo 11": "De Amerikaanse ruimtereis waarbij voor het eerst mensen op de maan landden.",
    maanoppervlak: "De grond aan de buitenkant van de maan.",
    "aan boord": "Binnen in een schip of voertuig.",
    "in een baan om de maan": "Op een route waarbij een ruimteschip rond de maan blijft bewegen.",
    bemande: "Met mensen aan boord.",
    verwikkeld: "Betrokken bij iets waar je moeilijk uit kunt stappen.",
    ruimtewedloop: "Een wedstrijd tussen landen om als eerste iets in de ruimte te bereiken.",
    prestige: "Aanzien dat iemand of een land krijgt door wat het bereikt.",
    Watergateschandaal: "Een schandaal rond een inbraak en pogingen van president Nixon en zijn medewerkers om die zaak in de doofpot te stoppen.",
    "aan het licht kwam": "Bekend werd nadat het verborgen was.",
    "in twijfel getrokken": "Iets werd niet langer als zeker of waar gezien.",
    "in scène had gezet": "Zo had nagespeeld dat het echt leek.",
    wapperen: "Heen en weer bewegen door de wind.",
    vlaggenstok: "De paal waaraan een vlag vastzit.",
    horizontale: "Liggend van links naar rechts, zoals de horizon.",
    uitgespreid: "Zo open dat je het hele doek kunt zien.",
    plooien: "Vouwen of golven in stof.",
    maanbodem: "De grond onder de voeten van astronauten op de maan.",
    belichtingstijd: "De tijd waarin de camera licht opvangt voor een foto.",
    "vacuümkamer": "Een afgesloten ruimte waaruit bijna alle lucht kan worden weggepompt.",
    zuurstof: "Het gas dat mensen nodig hebben om te ademen.",
    "op druk": "Met genoeg gas in het pak om te kunnen blijven ademen.",
    "Van Allen-gordels": "Gebieden rond de aarde waarin veel snelle, elektrisch geladen deeltjes zitten.",
    "elektrisch geladen deeltjes": "Piepkleine stukjes materie met een positieve of negatieve elektrische lading.",
    blootstelling: "Hier betekent het dat straling je lichaam bereikt.",
    dosis: "De hoeveelheid straling die iemand ontvangt.",
    stralingsmeters: "Apparaten die bijhouden hoeveel straling iemand ontvangt.",
    sterrenwacht: "Een plek met instrumenten om de ruimte te bestuderen.",
    radiosignalen: "Onzichtbare golven waarmee bijvoorbeeld stemmen of gegevens verstuurd worden.",
    "onbemande Sovjetsonde": "Een onderzoekstoestel van de Sovjet-Unie dat zonder mensen aan boord door de ruimte reist.",
    maanmateriaal: "Stenen, stof of ander materiaal van de maan.",
    laboratoria: "Plekken waar onderzoekers proeven doen en materiaal bestuderen.",
    ruimtesonde: "Een toestel dat zonder bemanning door de ruimte reist om onderzoek te doen.",
    landingsplek: "De plaats waar een voertuig is neergekomen."
  },
  questions: [
    {
      q: "Waarom bleef Michael Collins in een baan om de maan?",
      options: [
        "Hij zocht van bovenaf een plek om stenen te verzamelen.",
        "Hij wachtte met het schip voor de terugreis naar de aarde.",
        "Hij moest na de eerste landing terug naar de aarde vliegen.",
        "Hij hield de maanlander klaar om opnieuw te kunnen dalen."
      ],
      answer: 1,
      chapter: 0,
      explanation: "Collins bleef in een baan om de maan met het schip dat alle drie de astronauten naar de aarde zou terugbrengen."
    },
    {
      q: "Wat betekent ‘prestige’ in de tweede alinea?",
      options: [
        "Aanzien door een bijzondere prestatie.",
        "Kennis voor een volgende reis.",
        "Vertrouwen in een politieke belofte.",
        "Geld voor nieuwe ruimtetechniek."
      ],
      answer: 0,
      chapter: 1,
      explanation: "De Verenigde Staten lieten met de landing zien wat ze konden. Dat leverde hun aanzien op."
    },
    {
      q: "Wat zorgde ervoor dat de vlag uitgespreid bleef toen het doek stilhing?",
      options: [
        "De plooien in het doek hielden de vlag open.",
        "De stok stond schuin in de grond.",
        "De wind hield het doek nog even op zijn plek.",
        "Een stang aan de stok hield de vlag open."
      ],
      answer: 3,
      chapter: 2,
      explanation: "De horizontale stang hield het doek uitgespreid. De plooien waren ook te zien toen de vlag stilstond."
    },
    {
      q: "Waarom zijn op deze foto's geen sterren te zien?",
      options: [
        "De camera was ingesteld op de zwakke gloed van de sterren.",
        "De schaduw van de maan hield het sterrenlicht tegen.",
        "De camera ving te kort licht op voor de zwakke sterren.",
        "De sterren verdwenen tijdelijk achter de maanlander."
      ],
      answer: 2,
      chapter: 2,
      explanation: "De korte belichtingstijd paste bij de fel verlichte maanbodem en ruimtepakken. Het zwakke sterrenlicht was daardoor niet zichtbaar op deze foto's."
    },
    {
      q: "Waarom deed Mattingly oefeningen op een traptrede in de vacuümkamer?",
      options: [
        "Om het pak bij inspanning te testen.",
        "Om te meten hoe zwaar hij op de maan zou zijn.",
        "Om de luchtdruk in de kamer verder te verlagen.",
        "Om na te gaan hoeveel straling zijn pak tegenhield."
      ],
      answer: 0,
      chapter: 3,
      explanation: "Mattingly bewoog terwijl zijn rugzak hem van zuurstof voorzag. Zo kon hij testen hoe het pak werkte als hij zich inspande."
    },
    {
      q: "Welk spoor werd pas tientallen jaren na de maanlanding vastgelegd?",
      options: [
        "De stemmen die via radiosignalen bij Jodrell Bank aankwamen.",
        "De foto's waarop de vlag en de witte ruimtepakken te zien zijn.",
        "De radiosignalen van een onbemande sonde uit de Sovjet-Unie.",
        "Een foto van het achtergebleven deel van de maanlander."
      ],
      answer: 3,
      chapter: 4,
      explanation: "Een ruimtesonde maakte die foto tientallen jaren later vanuit een baan om de maan."
    },
    {
      q: "Wat is de belangrijkste boodschap van de hele tekst?",
      options: [
        "De ruimtewedloop verklaart vooral waarom landen foto's van de maan wilden hebben.",
        "Samen laten verschillende soorten bewijs zien dat de maanlanding echt plaatsvond.",
        "Het gedrag van de vlag laat zien hoe lastig het was om op de maan te werken.",
        "Maanstenen helpen vooral om te begrijpen hoe de astronauten naar de maan vlogen."
      ],
      answer: 1,
      chapter: 4,
      explanation: "De tekst bespreekt waar de twijfels vandaan komen en wat er is gemeten en waargenomen. De radiosignalen, de stenen en de sporen ondersteunen elkaar."
    }
  ],
  written: [
    {
      q: "In de tweede alinea staat dat sommige Amerikanen na het Watergateschandaal ook aan de maanlanding twijfelden. Leg uit hoe het schandaal die twijfel kon aanwakkeren.",
      label: "TEKSTBEGRIP & ANALYSE",
      chapter: 1,
      model: "Door het schandaal vertrouwden veel Amerikanen hun regering minder. Daardoor konden sommigen ook gaan twijfelen aan het verhaal van hun regering over de maanlanding."
    },
    {
      q: "Waardoor kregen de astronauten in de Van Allen-gordels een beperkte dosis straling? Noem de twee oorzaken uit de vierde alinea en leg uit hoe de bemanning de dosis controleerde.",
      label: "TEKSTBEGRIP & ANALYSE",
      chapter: 3,
      model: "Het schip vloog snel door de gordels, waardoor de astronauten maar kort aan de straling blootstonden. De wanden hielden ook een deel van de deeltjes tegen. De astronauten lazen ongeveer elke twaalf uur hun stralingsmeters af."
    }
  ],
  quiz: {
    mcEyebrow: "WAT VERTELLEN DE SPOREN?",
    mcHeading: "Klaar voor het onderzoek, Alex?"
  },
  completion: {
    heading: [
      "Goed gekeken,",
      "*Alex!*"
    ],
    text: "Het mooiste aan een goede vraag vind ik dat je ineens iets nieuws ziet. Zelfs een plooi in een vlag kan het begin zijn van een heel onderzoek. Welke vraag zou jij aan de astronauten willen stellen?",
    tag: "VOOR ALEX · VAN PAPA JEREMY ♡"
  },
  art,
  animate,
};
