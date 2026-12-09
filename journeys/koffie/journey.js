// Coffee's journey from the Ethiopian highlands. The desktop home game follows the legendary goat.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: 'koffie', name: 'De reis van koffie', number: '31',
  meta: { title: 'Van bes tot wereldhit', description: 'Een leesreis voor Alex over koffie, van de Ethiopische hooglanden tot het kopje op tafel.' },
  card: { title: 'De reis van *koffie*', blurb: 'Een geit knabbelt aan een rode bes. Eeuwen later staat er koffie op tafels over de hele wereld. Hoe kwam die daar?' },
  home: {
    label: 'LEESREIS 31 · KOFFIE', greeting: 'Hé Alex, zie je die rode bessen?', heading: ['Van bes', 'tot *wereldhit.*'],
    description: 'In de bergen van Ethiopië groeit een struik met rode vruchten. Volg de koffie van die hellingen naar de gebedsnachten in Jemen en de koffiehuizen van Istanbul.',
    cta: 'Volg de koffie', location: 'ETHIOPISCHE HOOGLANDEN', stamp: ['HERKOMST', 'Koffie', 'LEESREIS'],
    caption: 'De geit uit de legende, op weg naar de bessen.', routeHeading: 'Van de berg naar het kopje',
  },
  chapters: [
    { title: 'De geit en de rode bessen', short: 'De legende', label: 'ETHIOPIË · DE HOOGLANDEN', icon: '❧', aside: 'Aan de overkant', caption: 'Tussen de rotsen ziet de geit een tak vol rijpe koffiebessen.', note: 'EEN OUD VERHAAL' },
    { title: 'Wakker voor het gebed', short: 'Nacht in Jemen', label: 'JEMEN · DE VIJFTIENDE EEUW', icon: '☾', aside: 'Koffie bij maanlicht', caption: 'Onder de maan staat een pot klaar om de kleine kopjes te vullen.', note: 'LANGE NACHTEN' },
    { title: 'Gesprekken bij de koffie', short: 'Het koffiehuis', label: 'ISTANBUL · HET KOFFIEHUIS', icon: '❖', aside: 'Twee kopjes bij het raam', caption: 'In het koffiehuis is er tijd om te drinken en het nieuws te bespreken.', note: 'AAN TAFEL' },
    { title: 'Wie verdient aan de bonen?', short: 'De handel', label: 'OVER ZEE · DE KOLONIËN', icon: '≈', aside: 'Koffie in het ruim', caption: 'Een zeilschip vervoert de oogst. Achter iedere zak bonen schuilt het werk van mensen op de plantages.', note: 'OVER DE OCEAAN' },
    { title: 'Hoe smaakt een kop koffie?', short: 'De smaak', label: 'IN HET KOPJE · SMAAK', icon: '✳', aside: 'Met een scheutje melk', caption: 'Op tafel staan koffie, melk en suiker. Ieder kiest zijn eigen smaak.', note: 'ZOET OF BITTER' },
  ],
  dictionary: {
    hooglanden: 'Gebieden die hoog boven de zee liggen.', reconstrueren: 'Uit aanwijzingen afleiden hoe iets vroeger ging.',
    gastvrijheid: 'De zorg waarmee iemand gasten ontvangt.', koloniën: 'Gebieden die een ander land in zijn macht heeft.',
    plantages: 'Grote landbouwbedrijven waar vaak één gewas wordt verbouwd.', cafeïne: 'Een stof in onder andere koffie die je wakkerder kan laten voelen.',
  },
  questions: [
    {q: "Wat is volgens de tekst bekend over het verhaal van de geitenhoeder?", options: ["Het is een legende zonder bewijs.", "Het verhaal staat in een oud Ethiopisch boek.", "De geitenhoeder reisde met koffie naar Jemen.", "De geiten aten geroosterde koffiebonen."], answer: 0, chapter: 0, explanation: "De tekst noemt het verhaal een legende en zegt dat niemand zeker weet hoe koffie werd ontdekt."},
    {q: "Wat zijn soefi’s volgens de tekst?", options: ["Handelaren die bonen naar Jemen brachten.", "Reizigers die koffie in Europa verkochten.", "Moslims die extra aandacht geven aan geloof en gebed.", "Bestuurders die koffiehuizen in steden sloten."], answer: 2, chapter: 1, explanation: "De tekst legt uit dat soefi’s moslims zijn die extra aandacht besteden aan hun geloof en gebed."},
    {q: "Waarom probeerden sommige bestuurders koffiehuizen te sluiten?", options: ["Daar bespraken mensen nieuws en politiek.", "Daar verkochten handelaren te weinig bonen.", "Daar dronken reizigers alleen kleine kopjes.", "Daar was stilte verplicht."], answer: 0, chapter: 2, explanation: "Bestuurders vreesden dat gesprekken in koffiehuizen zouden leiden tot kritiek of opstand."},
    {q: "Wat betekent ‘gastvrijheid’ in deze alinea?", options: ["Gasten iets aanbieden en welkom laten voelen.", "Reizigers helpen om een verre stad te vinden.", "Handelaren toestaan om koffiebonen te verkopen.", "Bezoekers bespraken politiek."], answer: 0, chapter: 2, explanation: "De tekst zegt dat koffie thuis aan gasten werd geschonken als teken van gastvrijheid."},
    {q: "Waardoor werd koffie in Europa na verloop van tijd bekender?", options: ["Europese landen stopten met handel in koffie uit Jemen.", "Koffiehuizen verkochten vooral thee en kranten aan bezoekers.", "Handel en koloniale teelt maakten koffie bekender.", "Reizigers brachten koffie naar Istanbul."], answer: 2, chapter: 3, explanation: "Handelaren brachten koffie naar Europa en Europese landen lieten koffie verbouwen in koloniën."},
    {q: "Wat zegt de tekst over de smaak van koffie?", options: ["Iedereen dronk koffie bitter, zonder iets toe te voegen.", "Mensen pasten de bereiding aan hun smaak aan.", "De cafeïne maakte koffie voor iedereen lekker.", "Mensen voegden alleen kruiden uit Jemen toe."], answer: 1, chapter: 4, explanation: "Sommigen dronken koffie bitter, anderen voegden melk, suiker of kruiden toe."},
    {q: "Wat is de belangrijkste boodschap van de tekst?", options: ["Koffie verspreidde zich vooral doordat bestuurders koffiehuizen verboden.", "Handel en nieuwe gewoonten maakten koffie wereldwijd populair.", "Koffie bleef alleen voor gebeden.", "Koffie werd populair hoewel mensen de smaak niet konden veranderen."], answer: 1, chapter: 4, explanation: "De tekst beschrijft hoe koffie via handel de wereld rondging en hoe mensen de drank op verschillende manieren gingen drinken."},
  ],
  written: [
    {q: "Waarom dronken soefi’s koffie, en hoe werd de drank gemaakt?", label: "TEKSTBEGRIP & ANALYSE", chapter: 1, model: "Ze dronken koffie om tijdens lange gebeden wakker te blijven. Ze roosterden de bonen, maalden ze en kookten ze met water."},
    {q: "Noem twee veranderingen waardoor koffie zich over de wereld verspreidde en voor verschillende mensen aantrekkelijk werd.", label: "TEKSTBEGRIP & ANALYSE", chapter: 3, model: "Handelaren brachten koffie naar Europa en Europese landen gingen de plant in koloniën verbouwen. Mensen maakten koffie op verschillende manieren en voegden bijvoorbeeld melk, suiker of kruiden toe."},
  ],
  quiz: { mcEyebrow: 'VAN BES TOT KOPJE', mcHeading: 'Wat heb je ontdekt, Alex?' },
  completion: { heading: ['Schuif gezellig aan,', '*Alex.*'], text: 'Als ik straks koffie zet, mag jij me vertellen wat die geit ermee te maken heeft. Ik ben benieuwd hoe jij het verhaal vertelt!', tag: 'VOOR ALEX · VAN PAPA JEREMY ♡' },
  art, animate,
};
