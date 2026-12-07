// Uit Afrika: how Homo sapiens left Africa and, over tens of thousands of years, reached Patagonia.
// The hero scene is a game on the desktop journey home: a little group of early humans walks from Africa
// across a world map to the Bering Strait, where you press the space bar when the ice-age sea has dropped
// and the land bridge lies dry, three times; then they walk on to Patagonia (see motion.js).
// Question order is fixed once published: saved answers are stored by index.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: 'uit-afrika',
  name: 'Uit Afrika',
  number: '30',
  meta: { title: 'Uit Afrika: de grote trek', description: 'Hoe de mens uit Afrika de hele wereld veroverde, helemaal tot Patagonië. Een interactief Nederlands leesavontuur voor Alex.' },
  card: { title: '*Uit Afrika*, de wereld rond', blurb: 'Van de eerste mensen in Afrika over een landbrug naar Amerika. Loop mee tot de zuidpunt van de wereld.' },
  home: {
    label: 'LEESREIS 30 · DE GROTE TREK', greeting: 'Hé Alex, loop je mee?', heading: ['Uit Afrika,', 'de wereld *rond.*'],
    description: 'Van de eerste mensen in Afrika tot de koude zuidpunt van Zuid-Amerika: een reis van tienduizenden jaren, stap voor stap.',
    cta: 'Begin de wandeling', location: 'AFRIKA → PATAGONIË', stamp: ['LOOP', 'Uit Afrika', 'LEES & WANDEL'],
    caption: 'Tienduizenden jaren, stap voor stap.', routeHeading: 'Jouw route over de wereld',
  },
  chapters: [
    { title: 'De eerste mensen', short: 'Eerste mensen', label: 'OOST-AFRIKA · RUIM 2 MILJOEN JAAR GELEDEN', icon: '☼', aside: 'De eerste stappen', caption: 'Een groepje loopt over de kaart, van Afrika helemaal naar de zuidpunt van Amerika.', note: 'DE REIS BEGINT' },
    { title: 'Onze eigen soort', short: 'Homo sapiens', label: 'MAROKKO · 300.000 JAAR GELEDEN', icon: '✦', aside: 'Een schedel in het zand', caption: 'Een onderzoeker borstelt de oudste botten van onze soort schoon, in een grot in Marokko.', note: 'OUDE BOTTEN' },
    { title: 'Onderweg andere mensen', short: 'Ontmoetingen', label: 'AZIË EN AUSTRALIË · ONGEVEER 50.000 JAAR GELEDEN', icon: '❧', aside: 'Samen bij het vuur', caption: 'Bij het kampvuur ontmoeten twee soorten mensen elkaar. Rechts vaart een bootje de zee op.', note: 'NIEUWE BUREN' },
    { title: 'De landbrug naar Amerika', short: 'De landbrug', label: 'BERINGIA · TIJDENS DE IJSTIJD', icon: '❖', aside: 'Achter de mammoeten aan', caption: 'De zee staat laag en de landbrug ligt droog. Jagers volgen de grote kudden.', note: 'EEN NIEUW WERELDDEEL' },
    { title: 'Tot aan de zuidpunt', short: 'Patagonië', label: 'PATAGONIË · HET EINDE VAN DE WEG', icon: '✺', aside: 'Een vuur tussen de bergen', caption: 'Helemaal in het zuiden brandt een kampvuur tussen de bergen. De reis is af.', note: 'FAMILIE VAN ELKAAR' },
  ],
  dictionary: {
    werktuigen: 'Gereedschap dat mensen maken en gebruiken, zoals een stenen mes.',
    neanderthalers: 'Een soort mensen die lang geleden in Europa woonde en op ons leek.',
    mengeling: 'Een mix van verschillende dingen.',
    verzamelaars: 'Mensen die eten zoeken in de natuur, zoals noten, vruchten en wortels.',
    denisovamensen: 'Een oude mensensoort die we vooral kennen van dna, omdat er weinig botten van zijn gevonden.',
    landbrug: 'Een strook land waarover je van het ene land naar het andere kunt lopen.',
    ijstijd: 'Een lange tijd waarin het veel kouder was en grote stukken van de aarde onder het ijs lagen.',
    archeologen: 'Onderzoekers die oude resten opgraven om te leren over vroeger.',
    nazaten: 'De kinderen, kleinkinderen en alle mensen die daarna van hen afstammen.',
    voorouders: 'De mensen van heel lang geleden waar je van afstamt.',
  },
  questions: [
    { q: "Wat was bijzonder aan *Homo erectus*?", options: ["Hij maakte als eerste stenen werktuigen om dieren te slachten.", "Hij was de eerste die Afrika verliet.", "Hij woonde als eerste in het koude Europa van de ijstijd.", "Hij was de eerste soort die dieren kon temmen en houden."], answer: 1, chapter: 0, explanation: "In de eerste alinea staat dat hij als eerste Afrika verliet; de oudste botten buiten Afrika, in Dmanisi, zijn ongeveer 1,8 miljoen jaar oud." },
    { q: "Wat dachten sommige onderzoekers vroeger over het ontstaan van de mens?", options: ["Dat alle mensen uit Georgië kwamen en later naar Afrika trokken.", "Dat de neanderthalers de eerste Homo sapiens waren geweest.", "Dat de mens pas ongeveer 15.000 jaar geleden ontstond.", "Dat mensen op meerdere plekken tegelijk waren ontstaan."], answer: 3, chapter: 1, explanation: "De tweede alinea noemt dit als het oudere idee, dat door dna-onderzoek en de Out-of-Africa-theorie is verdrongen." },
    { q: "In de tweede alinea staat dat de botten uit Marokko 'een mengeling van moderne en oudere kenmerken' hebben. Wat bedoelt de tekst daarmee?", options: ["Ze lijken deels op onze botten en deels op oudere soorten.", "Ze lijken sterk op de botten van de neanderthalers uit Europa.", "Ze zijn nog nooit met botten van andere soorten vergeleken.", "Ze komen van een soort die in Afrika en Europa tegelijk leefde."], answer: 0, chapter: 1, explanation: "Een mengeling betekent dat er kenmerken van twee soorten bij elkaar zitten: moderne en oudere." },
    { q: "Waarom hebben mensen buiten Afrika nu nog een beetje neanderthaler-dna?", options: ["Sapiens namen de werktuigen van de neanderthalers over.", "Sapiens en neanderthalers leefden in dezelfde grotten.", "Sapiens en neanderthalers kregen onderweg samen kinderen.", "De denisovamensen gaven het dna door aan de neanderthalers."], answer: 2, chapter: 2, explanation: "De derde alinea zegt dat de reizigers soms samen kinderen kregen met andere mensensoorten, waardoor wij nog een paar procent neanderthaler-dna hebben." },
    { q: "Wat vonden archeologen in Monte Verde in Chili?", options: ["Botten van een mammoet die ongeveer 20.000 jaar oud waren.", "Sporen van een kamp van ongeveer 14.500 jaar oud.", "Een landbrug die 15.000 jaar geleden onder water verdween.", "Het oudste skelet van een mens in heel Amerika."], answer: 1, chapter: 3, explanation: "De vierde alinea noemt de sporen van een kamp van ongeveer 14.500 jaar oud, met 'zou zijn' omdat de datum niet helemaal zeker is." },
    { q: "Wat zegt de tekst over de reis naar Patagonië?", options: ["Die ging stap voor stap en duurde tienduizenden jaren.", "De afstand werd door de eerste groep in een paar eeuwen afgelegd.", "De reizigers gingen vooral met boten langs de kust.", "Elke generatie reisde zo ver mogelijk naar het zuiden."], answer: 0, chapter: 4, explanation: "Volgens de vijfde alinea trok elke generatie misschien maar een paar kilometer verder, zodat de reis tienduizenden jaren duurde." },
    { q: "Wat is de belangrijkste boodschap van de tekst?", options: ["Neanderthalers verloren van onze soort omdat ze minder ver konden reizen.", "Mensen kwamen al ruim een miljoen jaar geleden in Amerika aan.", "De mens ontstond in Georgië en trok vanaf daar de wereld rond.", "Onze soort ontstond in Afrika en bereikte in tienduizenden jaren de hele wereld."], answer: 3, chapter: 4, explanation: "De tekst volgt onze soort van Afrika via Azië en Australië naar Amerika en Patagonië, en eindigt met de conclusie dat wij allemaal dezelfde Afrikaanse voorouders hebben." },
  ],
  written: [
    { q: "Hoe kwamen de eerste mensen volgens de vierde alinea in Amerika, en waarom weten we niet precies wanneer dat gebeurde?", label: "TEKSTBEGRIP & ANALYSE", chapter: 3, model: "Tijdens de ijstijd lag de zeespiegel zo laag dat er tussen Siberië en Alaska een landbrug lag. Jagers volgden de kudden mammoeten en kwamen zo in Amerika. Onderzoekers weten de datum niet zeker: de meesten denken tussen 15.000 en 20.000 jaar geleden, en het kamp in Monte Verde zou ongeveer 14.500 jaar oud zijn." },
    { q: "Leg uit wat de Out-of-Africa-theorie zegt, en leg daarna uit waarom alle mensen volgens de tekst familie van elkaar zijn.", label: "TEKSTBEGRIP & ANALYSE", chapter: 1, model: "Volgens de Out-of-Africa-theorie stammen alle mensen buiten Afrika af van een groep Homo sapiens die Afrika ongeveer 70.000 tot 50.000 jaar geleden verliet. Die groep verspreidde zich stap voor stap over de wereld, tot Patagonië. Daarom stammen wij allemaal van dezelfde Afrikaanse voorouders en zijn we familie." },
  ],
  quiz: { mcEyebrow: 'JOUW REISKENNIS', mcHeading: 'Tijd voor de wereldquiz, Alex.' },
  completion: {
    heading: ['Goed gelopen,', '*wereldreiziger Alex.*'],
    text: 'Van Afrika tot Patagonië: jij weet nu hoe onze soort stap voor stap de hele wereld ontdekte. En al die mensen, overal, zijn familie van elkaar.',
    tag: 'VOOR ALEX · VAN PAPA JEREMY ♡',
  },
  art,
  animate,
};
