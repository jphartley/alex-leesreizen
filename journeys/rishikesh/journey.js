// De Beatles in Rishikesh: why the Beatles went to an ashram in India in 1968, and how it changed the West.
// The hero scene is a "who's who" game on the desktop journey home, made for someone who knows little
// about the band: the four Beatles introduce themselves, swap places, and you press the space bar when the
// monkey on the wall sits above the Beatle the hint asks for (see motion.js).
// Question order is fixed once published: saved answers are stored by index.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: 'rishikesh',
  name: 'De Beatles in Rishikesh',
  number: '27',
  meta: { title: 'De Beatles in Rishikesh', description: 'Hoe The Beatles in 1968 naar een ashram in India gingen en daarmee de westerse cultuur veranderden. Een interactief Nederlands leesavontuur voor Alex.' },
  card: { title: 'De Beatles in *Rishikesh*', blurb: 'De beroemdste band ter wereld gaat mediteren in India. Leer John, Paul, George en Ringo kennen.' },
  home: {
    label: 'LEESREIS 27 · RISHIKESH, INDIA', greeting: 'Hé Alex, ken jij The Beatles?', heading: ['De Beatles', 'in *Rishikesh.*'],
    description: 'De beroemdste band ter wereld ruilde Londen in voor een ashram aan de Ganges. Ontdek wat die ene reis veranderde.',
    cta: 'Begin met lezen', location: 'RISHIKESH, INDIA', stamp: ['SINDS', '1968', 'YOGA'],
    caption: 'Vier muzikanten aan de voet van de Himalaya.', routeHeading: 'Jouw route naar Rishikesh',
  },
  chapters: [
    { title: 'Weg uit Londen', short: 'Op weg naar India', label: 'LONDEN → RISHIKESH · FEBRUARI 1968', icon: '♫', aside: 'Op het terras van de ashram', caption: 'John, Paul, George en Ringo, ver weg van alle fans. Herken jij ze aan hun instrumenten?', note: 'DE REIS BEGINT' },
    { title: 'Een andere wereld', short: 'Rishikesh', label: 'RISHIKESH · AAN DE GANGES', icon: '❀', aside: 'Waar de Ganges uit de bergen komt', caption: 'Bergen, een brug over de heilige rivier, een tempel en een ashram in de groene jungle.', note: 'KIJK EENS GOED' },
    { title: 'Sterren en zoekers', short: 'Meer bezoekers', label: 'DE ASHRAM · JAREN ZESTIG EN ZEVENTIG', icon: '✦', aside: 'Les onder de grote boom', caption: 'Beroemd of niet: iedereen zit naast elkaar op een matje en luistert.', note: 'ZIJ AAN ZIJ' },
    { title: 'Liedjes in de jungle', short: 'Nieuwe nummers', label: 'DE JUNGLE · HET WHITE ALBUM', icon: '♪', aside: 'Een schrift vol nieuwe liedjes', caption: 'Een gitaar, een schrift vol noten en een witte plaat. Maar wie loopt daar weg met zijn koffer?', note: 'LUISTER EENS' },
    { title: 'De yogahoofdstad', short: 'Yoga voor iedereen', label: 'RISHIKESH · DE YOGAHOOFDSTAD VAN DE WERELD', icon: '☼', aside: 'Yoga bij zonsopgang', caption: 'Yoga aan de oever van de Ganges, naast de oude ashram vol klimplanten.', note: 'ADEM RUSTIG IN' },
  ],
  dictionary: {
    uitgeput: 'Zo moe dat je bijna geen energie meer hebt.',
    zingeving: 'Het gevoel dat je leven een doel heeft en ergens over gaat.',
    goeroe: 'Een wijze leraar die anderen helpt met geloof, meditatie of levenslessen.',
    ashram: 'Een plek in India waar mensen samen leven, mediteren en leren, een beetje zoals een klooster.',
    vegetarisch: 'Zonder vlees of vis.',
    beroemdheden: 'Mensen die heel bekend zijn, zoals filmsterren en zangers.',
    magneet: 'Hier: een plek die mensen als vanzelf naar zich toe trekt.',
    zweverig: 'Vaag en een beetje vreemd, alsof het niet echt met de werkelijkheid te maken heeft.',
    monument: 'Een bijzonder gebouw of plek die bewaard blijft omdat het belangrijk is voor de geschiedenis.',
  },
  questions: [
    { q: 'Wie raadde de band aan om zich te verdiepen in meditatie?', options: ['Hun manager Brian Epstein.', 'Drummer Ringo Starr.', 'Gitarist George Harrison.', 'Actrice Mia Farrow.'], answer: 2, chapter: 0, explanation: 'De tekst zegt: op aanraden van gitarist George Harrison besloten ze zich te verdiepen in Transcendente Meditatie.' },
    { q: 'Waar ligt Rishikesh?', options: ['Aan de kust bij de stad Goa.', 'Aan de voet van de Himalaya.', 'Midden in de woestijn van Pakistan.', 'In een buitenwijk van Delhi.'], answer: 1, chapter: 1, explanation: 'Rishikesh ligt aan de voet van het Himalayagebergte, precies waar de Ganges uit de bergen stroomt.' },
    { q: 'Wie was er tegelijk met The Beatles te gast in de ashram?', options: ['De Schotse folkzanger Donovan.', 'Hun manager Brian Epstein.', 'De Indiase premier uit de stad Delhi.', 'De koningin van Engeland.'], answer: 0, chapter: 2, explanation: 'Ook Mia Farrow, de Schotse folkzanger Donovan en Mike Love van The Beach Boys logeerden in dezelfde ashram.' },
    { q: 'Waarom vertrok Ringo Starr al na tien dagen?', options: ['Hij had ruzie met George Harrison.', 'Hij miste zijn fans in Londen.', 'Hij moest optreden in Hollywood.', 'Hij kon niet tegen het pittige eten.'], answer: 3, chapter: 3, explanation: 'Dit is oorzaak en gevolg: Ringo kon niet tegen het pittige eten, en daarom ging hij al na tien dagen naar huis.' },
    { q: 'Het verblijf verliep niet voor iedereen even *soepel*. Wat betekent dat hier?', options: ['Met veel lekker eten.', 'Zonder problemen.', 'In een rustig tempo.', 'Met veel zon en warmte.'], answer: 1, chapter: 3, explanation: 'Soepel betekent hier: zonder problemen. Het ging niet altijd goed, want Ringo vertrok vroeg en er kwam ruzie met de Maharishi.' },
    { q: 'Waardoor werden yoga en meditatie in het Westen ineens populair?', options: ['Popsterren deden het openlijk zelf.', 'Scholen gaven er verplicht les in.', 'Er kwamen goedkope vluchten naar India.', 'Dokters raadden het iedereen aan.'], answer: 0, chapter: 4, explanation: 'Doordat de grootste popsterren ter wereld openlijk mediteerden, veranderde het beeld van India en werden yoga en meditatie razend populair.' },
    { q: 'Wat is de belangrijkste boodschap van de hele tekst?', options: ['The Beatles schreven al hun nummers in India.', 'Rishikesh werd in 1968 de hoofdstad van India.', 'De Maharishi werd de nieuwe manager van The Beatles.', 'Door The Beatles raakte het Westen dol op yoga.'], answer: 3, chapter: 4, explanation: 'De tekst laat zien dat één bezoek van The Beatles aan Rishikesh het beeld van India veranderde, waardoor yoga en meditatie in het Westen populair werden.' },
  ],
  written: [
    { q: 'Waarom besloten The Beatles in 1968 om Londen achter zich te laten en naar Rishikesh te reizen? Noem twee verschillende redenen uit de eerste alinea.', label: 'TEKSTBEGRIP & ANALYSE', chapter: 0, model: 'Ze waren uitgeput door de extreme roem en de constante druk van fans en pers. Daarnaast zochten ze naar nieuwe rust en zingeving, vooral na de plotselinge dood van hun manager Brian Epstein. Op aanraden van George Harrison wilden ze Transcendente Meditatie leren bij de Maharishi.' },
    { q: 'In de tweede alinea wordt het verblijf in de ashram afgezet tegen het leven dat The Beatles normaal gewend waren. Waarin verschilde hun dagelijks leven in Rishikesh van hun leven in het Westen?', label: 'TEKSTBEGRIP & ANALYSE', chapter: 1, model: 'In Rishikesh was er geen televisie, waren er geen schreeuwende fans en hadden ze geen drukke schema’s. Hun dagen bestonden uit urenlang mediteren, vegetarisch eten en wandelen tussen de apen en pauwen. In het Westen leefden ze juist in drukke hoofdsteden, met overal fans en pers en een volle agenda.' },
  ],
  quiz: { mcEyebrow: 'JOUW BEATLES-KENNIS', mcHeading: 'Tijd voor de quiz, Alex.' },
  completion: {
    heading: ['Goed gedaan,', '*Beatles-kenner Alex.*'],
    text: 'Van Londen naar de jungle aan de Ganges: jij weet nu waarom The Beatles naar Rishikesh gingen, en hoe yoga daarna de wereld veroverde. Deze pauw laat zijn mooiste veren zien, speciaal voor jou!',
    tag: 'VOOR ALEX · VAN PAPA JEREMY ♡',
  },
  art,
  animate,
};
