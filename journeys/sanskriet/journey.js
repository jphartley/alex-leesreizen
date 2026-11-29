// Sanskriet en Devanagari: Sanskrit as India's sacred language (a distant relative of Dutch), how it was
// passed on by word of mouth, and how the Devanagari script works, with its "washing line" and the 'a'
// inside every consonant.
// The hero scene doubles as a small Duolingo-style lesson on desktop (learn the letters ka, ma and la, then
// hang them on the washing line to spell kamala, lotus); see motion.js.
// Question order is fixed once published: saved answers are stored by index.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: 'sanskriet',
  name: 'Sanskriet',
  number: '24',
  meta: { title: 'Sanskriet en Devanagari: de heilige taal van India', description: 'Waarom lijkt een oeroude taal uit India op het Nederlands, en waarom hangen de letters aan een waslijn? Een interactief Nederlands leesavontuur voor Alex, met een spelletje waarin hij zijn eerste drie Devanagari-letters leert.' },
  card: { title: 'Sanskriet en *Devanagari*', blurb: 'Een oeroude taal, letters aan een waslijn en een woord dat lotus betekent. Leer je eerste Devanagari-letters!' },
  home: {
    label: 'LEESREIS 24 · TAAL', greeting: 'Namaste, Alex!', heading: ['Sanskriet en', '*Devanagari.*'],
    description: 'Waarom lijkt een woord uit het oude India op ons woord moeder? En waarom lijken de letters van het Devanagari aan een waslijn te hangen? Lees het, en leer daarna zelf drie letters die samen een bloem vormen.',
    cta: 'Begin je taalreis', location: 'INDIA · DE TAAL VAN DE GODEN', stamp: ['SCHRIFT', 'India', 'LEES & LEER'],
    caption: 'Leer ka, ma en la, en bouw het woord voor lotus.', routeHeading: 'Jouw route door de taal',
  },
  chapters: [
    { title:'Een oude, verfijnde taal', short:'Oud en verfijnd', label:'HET OUDE INDIA · RUIM 3500 JAAR', icon:'✺', aside:'Familie van het Nederlands', caption:'Boven een vijver vol lotusbloemen hangen drie Devanagari-letters aan een waslijn: ka, ma en la. Op de startpagina kun je ze zelf leren.', note:'DE REIS BEGINT' },
    { title:'Het Latijn van India', short:'Taal van de goden', label:'TEMPELS · VEDA’S EN MANTRA’S', icon:'❁', aside:'Woorden die jij ook kent', caption:'Bij de tempel brandt een olielampje naast oude geschriften op palmbladeren. Herken jij de woorden die voorbij zweven?', note:'KIJK EENS GOED' },
    { title:'Van leraar op leerling', short:'Mondeling', label:'EEUWENLANG ZONDER PAPIER', icon:'❧', aside:'Luisteren en onthouden', caption:'Onder een grote boom zegt de leraar een tekst voor, en de leerling zegt hem na tot hij hem uit zijn hoofd kent. Pas veel later kwamen de letters.', note:'LUISTER GOED' },
    { title:'Een a in elke letter', short:'De a-klank', label:'DEVANAGARI · HOE DE LETTERS WERKEN', icon:'✳', aside:'Een tekentje erbij', caption:'Wij hebben een k en een a nodig. Het Devanagari heeft er één teken voor: क. Met een klein tekentje naast, boven of onder de letter wordt het ki, ke, ku of ko.', note:'SLIM BEDACHT' },
    { title:'Een levend schrift', short:'Nog altijd', label:'INDIA · HINDI IN DE STRAAT', icon:'☼', aside:'Honderden miljoenen lezers', caption:'In een Indiase straat zie je overal Devanagari. Op het theekraampje staat चाय: chai, dat is thee!', note:'BLIJF NIEUWSGIERIG' },
  ],
  dictionary: {
    invloedrijkste:'Met de meeste invloed: het heeft veel andere dingen veranderd of gevormd.',
    grammatica:'De regels van een taal, bijvoorbeeld hoe je woorden en zinnen bouwt.',
    taalfamilie:'Een groep talen die van één heel oude taal afstammen, net als familieleden.',
    onmisbaar:'Zo belangrijk dat je het niet kunt missen.',
    geschriften:'Oude teksten of boeken die zijn opgeschreven.',
    rituelen:'Vaste, plechtige handelingen, zoals in een tempel, die steeds op dezelfde manier gaan.',
    filosofische:'Over grote vragen, zoals wat goed is of waarom we leven.',
    mondeling:'Door te praten en te luisteren, dus zonder iets op te schrijven.',
    medeklinkers:'Letters die geen klinker zijn, zoals k, m en p.',
    oeroude:'Heel erg oud.',
  },
  questions: [
    { q:'Wat betekent het woord Sanskriet letterlijk?', options:['Heilig of goddelijk.','Oud of eeuwenoud.','Verfijnd of gepolijst.','Schrift van de goden.'], answer:2, chapter:0, explanation:'De tekst zegt dat Sanskriet letterlijk ‘verfijnd’ of ‘gepolijst’ betekent, omdat de grammatica zo precies en logisch is. ‘Schrift van de stad van de goden’ is de betekenis van Devanagari.' },
    { q:'Waardoor lijkt het Sanskrietwoord matr op ons woord ‘moeder’?', options:['Doordat beide talen bij dezelfde taalfamilie horen.','Doordat Nederlandse handelaren het woord naar India brachten.','Doordat hindoes het woord uit het Latijn hebben overgenomen.','Doordat het woord in een bekende Hindi-film zat.'], answer:0, chapter:0, explanation:'Het Sanskriet en het Nederlands horen allebei bij de Indo-Europese taalfamilie. Daarom lijken oude basiswoorden zoals matr en moeder nog op elkaar.' },
    { q:'Wat gebeurt er volgens de tekst nog elke dag in tempels?', options:['Leerlingen schrijven er de Veda’s over.','Er worden Sanskriet-gebeden opgezegd.','Kinderen leren er Sanskriet als moedertaal.','Monniken vertalen er boeken in het Hindi.'], answer:1, chapter:1, explanation:'Tijdens rituelen in tempels worden nog elke dag Sanskriet-gebeden opgezegd. Die gebeden heten mantra’s.' },
    { q:'‘Pas later ging men het *vastleggen* in verschillende schriften.’ Wat betekent vastleggen hier?', options:['Het met een touw aan een paal binden.','Het opschrijven om het te bewaren.','Het verbieden in alle tempels.','Het uit je hoofd leren van je leraar.'], answer:1, chapter:2, explanation:'Eerst werd het Sanskriet alleen mondeling doorgegeven. Vastleggen betekent hier: opschrijven, zodat de tekst bewaard blijft.' },
    { q:'Waarom lijken de letters van het Devanagari aan een waslijn te hangen?', options:['Omdat er een streep boven bijna alle letters loopt.','Omdat de letters vroeger op doeken werden geschreven.','Omdat er onder elke letter een lange haak zit.','Omdat je de tekst van onder naar boven leest.'], answer:0, chapter:2, explanation:'Boven bijna alle letters loopt een doorlopende horizontale streep. Daardoor lijkt het alsof de letters aan een lijn hangen.' },
    { q:'Hoe maak je in het Devanagari van ‘ka’ een ‘ki’?', options:['Je schrijft een losse i achter de letter.','Je schrijft de hele letter een stuk kleiner.','Je zet de letter boven de streep.','Je plakt een tekentje bij de letter.'], answer:3, chapter:3, explanation:'Je schrijft geen losse nieuwe letter. Je plakt een klein tekentje boven, onder of naast de medeklinker.' },
    { q:'Wat is de belangrijkste boodschap van de hele tekst?', options:['Het Sanskriet is een oude taal die nu niemand meer gebruikt.','Het Sanskriet is oeroud, maar leeft nog voort in geloof en schrift.','Het Devanagari is een moeilijk schrift dat alleen priesters lezen.','Het Nederlands is eigenlijk ontstaan uit het oude Sanskriet.'], answer:1, chapter:4, explanation:'De taal is meer dan 3500 jaar oud, maar is nog altijd onmisbaar voor religie, en het Devanagari wordt door honderden miljoenen mensen gebruikt. Het Nederlands is er familie van, maar is er niet uit ontstaan.' },
  ],
  written: [
    { q:'Waarom vergelijkt de schrijver de rol van het Sanskriet in India met die van het Latijn in Europa?', label:'TEKSTBEGRIP & ANALYSE', chapter:1, model:'Het Sanskriet is net als het Latijn een oude taal die bijna niemand meer als dagelijkse moedertaal spreekt. Toch is de taal nog altijd onmisbaar voor de cultuur en religie. Belangrijke heilige geschriften, zoals de Veda’s, zijn in het Sanskriet geschreven, in tempels worden er elke dag gebeden in opgezegd, en woorden zoals karma en yoga komen eruit.' },
    { q:'Wat is volgens de vierde alinea het belangrijkste verschil tussen de manier waarop wij klinkers schrijven in het westerse alfabet en hoe dat werkt in het Devanagari-schrift?', label:'TEKSTBEGRIP & ANALYSE', chapter:3, model:'In ons alfabet is een klinker een losse letter die naast de medeklinker staat, bijvoorbeeld k en a. In het Devanagari heeft elke medeklinker vanzelf al een a-klank in zich: het teken voor de k spreek je uit als ka. Wil je een andere klinker, dan schrijf je geen nieuwe letter, maar plak je een klein tekentje boven, onder of naast de medeklinker.' },
  ],
  quiz: { mcEyebrow: 'JOUW TAALKENNIS', mcHeading: 'Tijd voor de taalquiz, Alex.' },
  completion: {
    heading: ['Shabash,', '*taalkenner Alex.*'],
    text: 'Shabash betekent in het Hindi: goed gedaan! Jij weet nu waarom de letters aan een waslijn hangen en dat elke medeklinker al een a in zich heeft. Deze lotus, kamala, is voor jou.',
    tag: 'VOOR ALEX · VAN PAPA JEREMY ♡',
  },
  art,
  animate,
};
