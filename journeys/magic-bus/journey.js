// Met de Magic Bus naar India: the overland bus from the Dam in Amsterdam to Delhi on the Hippie Trail.
// The hero scene is a topography game on the desktop journey home: drive the Magic Bus across an
// unlabelled map and press the space bar to stop it in the country on the sign (see motion.js).
// Question order is fixed once published: saved answers are stored by index.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: 'magic-bus',
  name: 'Met de Magic Bus',
  number: '26',
  meta: { title: 'Met de Magic Bus naar India', description: 'Hoe jongeren in de jaren zestig en zeventig met de bus van Amsterdam naar India reisden. Een interactief Nederlands leesavontuur voor Alex.' },
  card: { title: 'Met de *Magic Bus* naar India', blurb: 'Een lijnbus van de Dam naar Delhi. Rijd mee over de Hippie Trail, dwars door tien landen.' },
  home: {
    label: 'LEESREIS 26 · DE HIPPIE TRAIL', greeting: 'Hé Alex, stap je in?', heading: ['Met de Magic Bus', 'naar *India.*'],
    description: 'Van de Dam in Amsterdam helemaal over land naar Delhi. Ontdek waarom zoveel jongeren wekenlang in een krappe bus zaten.',
    cta: 'Stap in de bus', location: 'AMSTERDAM → DELHI', stamp: ['RIJD', 'Magic Bus', 'LEES & REIS'],
    caption: 'Tienduizend kilometer over land.', routeHeading: 'Jouw route over land',
  },
  chapters: [
    { title: 'Van de Dam naar India', short: 'De Magic Bus', label: 'AMSTERDAM · DE JAREN ZESTIG EN ZEVENTIG', icon: '✿', aside: 'Instappen op de Dam', caption: 'Een echte lijnbus met als eindbestemming India. Volg de stippellijn over de kaart.', note: 'DE REIS BEGINT' },
    { title: 'Op zoek naar vrijheid', short: 'Waarom zo ver?', label: 'INDIA EN NEPAL · RUST EN AVONTUUR', icon: '☮', aside: 'Gebedsvlaggen in de wind', caption: 'Bergen, een rustige plek om te mediteren en een glaasje thee voor een paar centen.', note: 'WAAROM ZO VER?' },
    { title: 'Tienduizend kilometer', short: 'De route', label: 'DE HIPPIE TRAIL · DRIE TOT ZES WEKEN', icon: '⚑', aside: 'Pech onderweg', caption: 'Een dampende motor, hobbelige wegen en een rij wachtenden bij de grens. Geduld hoorde erbij.', note: 'HOU VOL' },
    { title: 'Een enkeltje Delhi', short: 'Het kaartje', label: 'DE PRIJS · 300 TOT 400 GULDEN', icon: '✦', aside: 'Slapen onder de sterren', caption: 'Geen luxe, wel een kampvuur en een hemel vol sterren. Het kaartje bewaar je goed.', note: 'WELTERUSTEN' },
    { title: 'De weg naar huis', short: 'Terug', label: 'TERUG NAAR NEDERLAND · BUS, DUIM OF VLIEGTUIG', icon: '⇄', aside: 'Welke kant kies jij?', caption: 'Met de bus terug, je duim omhoog langs de weg, of een vliegtuig naar Schiphol.', note: 'KIES JE ROUTE' },
    { title: 'Het einde van de rit', short: '1979', label: '1979 · DE ROUTE GAAT DICHT', icon: '☾', aside: 'De slagboom gaat dicht', caption: 'De oude bus staat stil in het gras. De weg over land naar India is voorbij.', note: 'EEN UNIEK HOOFDSTUK' },
  ],
  dictionary: {
    lijndienstbus: 'Een bus die volgens een vaste route en dienstregeling rijdt, waar iedereen met een kaartje in mag.',
    eindbestemming: 'De plek waar een reis ophoudt: het laatste doel.',
    uitputtende: 'Zo zwaar en lang dat je er heel moe van wordt.',
    spiritualiteit: 'Aandacht voor je binnenkant: rust, geloof en nadenken over de zin van het leven.',
    goeroes: 'Wijze leraren die anderen helpen met geloof, meditatie of levenslessen.',
    aantrekkingskracht: 'De kracht waarmee iets je naar zich toe trekt, omdat je het heel graag wilt.',
    toenmalige: 'Zoals het toen was. Joegoslavië bestaat nu niet meer.',
    inflatie: 'Het langzaam duurder worden van dingen, waardoor geld steeds minder waard wordt.',
    liften: 'Langs de weg je duim opsteken, zodat een auto je gratis een stukje meeneemt.',
    inval: 'Een leger dat zomaar een ander land binnenvalt.',
  },
  questions: [
    { q: 'Waar vertrok de Magic Bus in Amsterdam?', options: ['Vanaf het Centraal Station.', 'Vanaf de Dam en het Damrak.', 'Vanaf het vliegveld Schiphol.', 'Vanaf de haven bij het IJ.'], answer: 1, chapter: 0, explanation: 'De tekst begint ermee: vanaf de Dam en het Damrak vertrok regelmatig een echte lijndienstbus naar India.' },
    { q: 'Wat bedoelt de tekst met een *materialistische* samenleving?', options: ['Een samenleving waarin iedereen van kunst houdt.', 'Een samenleving waarin je alles zelf moet maken.', 'Een samenleving waarin niemand eigen spullen heeft.', 'Een samenleving waarin alles om geld en spullen draait.'], answer: 3, chapter: 1, explanation: 'Direct na het woord legt de tekst het uit: een samenleving waarin alles draaide om hard werken en geld verdienen.' },
    { q: 'Waar stak de bus de grens naar Azië over?', options: ['Bij de stad Istanbul.', 'Bij de stad Wenen in Oostenrijk.', 'Bij Kathmandu in Nepal.', 'Bij de hoofdstad Delhi in India.'], answer: 0, chapter: 2, explanation: 'De tekst zegt: bij Istanbul stak men de grens naar Azië over. Daarna ging het dwars door Turkije verder.' },
    { q: 'Een *enkeltje* naar Delhi kostte 300 tot 400 gulden. Wat is een enkeltje?', options: ['Een kaartje voor heen en terug.', 'Een reis zonder vrienden of familie.', 'Een kaartje voor alleen de heenreis.', 'Een stoel bij het raam voor één persoon.'], answer: 2, chapter: 3, explanation: 'Een enkeltje is een kaartje voor één kant op. Daarom moesten de reizigers later zelf bedenken hoe ze weer thuiskwamen.' },
    { q: 'Wanneer kochten sommige hippies een vliegticket terug naar Schiphol?', options: ['Als ze een paspoort uit India hadden.', 'Als ze nog geld over hadden.', 'Als de Magic Bus kapot was gegaan.', 'Als ze eerst naar Kathmandu waren gereden.'], answer: 1, chapter: 4, explanation: 'Een goedkoop vliegticket kochten ze als ze nog geld over hadden, of als ze onderweg wat hadden bijverdiend.' },
    { q: 'Waardoor kwam er in 1979 een einde aan de buslijn naar India?', options: ['De route over land werd te gevaarlijk.', 'Vliegen naar Delhi werd ineens goedkoop.', 'De bussen waren te oud geworden.', 'Er reden opeens treinen naar India.'], answer: 0, chapter: 5, explanation: 'Dit is oorzaak en gevolg: door de Islamitische Revolutie in Iran en de Russische inval in Afghanistan werd de route te gevaarlijk.' },
    { q: 'Wat is de belangrijkste boodschap van de hele tekst?', options: ['De Magic Bus rijdt nog altijd elke week naar Delhi.', 'Vliegen naar India was vroeger goedkoper dan de bus.', 'Ooit reisden tienduizenden jongeren met de bus naar India.', 'Hippies bleven na hun reis voorgoed in India wonen.'], answer: 2, chapter: 5, explanation: 'De tekst vertelt over een bijzondere tijd: tienduizenden jongeren reisden met de Magic Bus over land naar India, tot de route in 1979 dichtging.' },
  ],
  written: [
    { q: 'Noem twee verschillende redenen uit de tekst waarom hippies in de jaren zestig en zeventig zo graag naar India wilden reizen, en leg uit waarom zij dat met de bus deden in plaats van met het vliegtuig.', label: 'TEKSTBEGRIP & ANALYSE', chapter: 1, model: 'Ze zochten vrijheid, avontuur en spiritualiteit, en India trok hen door oosterse religies, meditatie, yoga en wijze goeroes. Ook was het leven er spotgoedkoop: met een paar gulden per dag kon je maandenlang rondkomen. Ze gingen met de bus, omdat vliegen voor gewone jongeren peperduur was. Een enkeltje met de Magic Bus kostte maar 300 tot 400 gulden.' },
    { q: 'De reis met de Magic Bus duurde gemiddeld drie tot zes weken. Welke drie concrete oorzaken noemt de tekst waardoor de reistijd zo kon verschillen?', label: 'TEKSTBEGRIP & ANALYSE', chapter: 2, model: 'De tekst noemt autopech, slechte wegen en lange wachttijden bij de grenzen.' },
  ],
  quiz: { mcEyebrow: 'JOUW REISKENNIS', mcHeading: 'Tijd voor de busquiz, Alex.' },
  completion: {
    heading: ['Goed gereden,', '*reiziger Alex.*'],
    text: 'Van de Dam tot Delhi: jij weet nu hoe de Magic Bus over land naar India reed, en waarom zoveel jongeren instapten. Deze bus rijdt voor jou!',
    tag: 'VOOR ALEX · VAN PAPA JEREMY ♡',
  },
  art,
  animate,
};
