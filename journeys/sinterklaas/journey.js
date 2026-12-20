// Sinterklaas: from the bishop of Myra to Santa Claus. Saint Nicholas and his feast day, the bones in
// Bari and Schenkman's steamboat from Spain, how Santa Claus grew in New York, the English Father
// Christmas and Luther's Christkind, and other winter gift-bringers: the Befana and Ded Moroz.
// The hero scene is a game on the desktop journey home: a Dutch town at night scrolls past under a
// gift-bringer, and Alex presses the space bar to drop a present so that it falls into a chimney. The
// present keeps falling while the roofs move on, so he has to drop it a little early. Three rounds, each
// with another gift-bringer from the text: Sinterklaas on his horse, Santa Claus with his sleigh and the
// Befana on her broom (see motion.js).
// Question order is fixed once published: saved answers are stored by index.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: 'sinterklaas',
  name: 'Sinterklaas',
  number: '35',
  meta: { title: 'Sinterklaas', description: 'Van de bisschop van Myra tot Santa Claus, de Befana en Ded Moroz: hoe Sinterklaas de wereld rondging. Een interactief Nederlands leesavontuur voor Alex.' },
  card: { title: 'Van Sinterklaas tot *Santa Claus*', blurb: 'Hoe werd een bisschop uit Turkije de Amerikaanse Santa Claus? En wie brengt er in Italië en Rusland cadeaus?' },
  home: {
    label: 'LEESREIS 35 · OVER DE DAKEN', greeting: 'Hé Alex, hoor je iets op het dak?', heading: ['Van Sinterklaas', 'tot *Santa Claus.*'],
    description: 'Een bisschop uit Myra werd Sinterklaas, en in New York werd hij Santa Claus. Ontdek hoe dat kwam, en wie er elders in de winter cadeaus brengt.',
    cta: 'Kijk door de schoorsteen', location: 'DE DAKEN VAN NEDERLAND', stamp: ['5 DEC', 'Pakjesavond', 'LEES & GEEF'],
    caption: 'Sinterklaas rijdt op zijn schimmel over de daken.', routeHeading: 'Jouw route van Myra naar de grens met Rusland',
  },
  chapters: [
    { title: 'De echte Nicolaas', short: 'Nicolaas van Myra', label: 'MYRA · VIERDE EEUW', icon: '✦', aside: 'Over de daken', caption: 'Op pakjesavond rijdt Sinterklaas over de daken. Maar wie was hij echt?', note: 'DE REIS BEGINT' },
    { title: 'Botten in Bari, een boot uit Spanje', short: 'Bari en Spanje', label: 'BARI 1087 · AMSTERDAM 1850', icon: '⚓', aside: 'Een schip en een prentenboek', caption: 'Kooplieden brachten zijn botten naar Bari. Eeuwen later kwam hij per stoomboot, in een prentenboek.', note: 'EEN NIEUW VERHAAL' },
    { title: 'Santa Claus in New York', short: 'Santa Claus', label: 'NEW YORK · 1809 EN 1823', icon: '☾', aside: 'Een slee met rendieren', caption: 'Uit een grappig boek en een gedicht groeide een vliegende Santa Claus met rendieren.', note: 'EEN NIEUW LEVEN' },
    { title: 'Vader Kerstmis en het Christkind', short: 'Engeland en Duitsland', label: 'ENGELAND · DUITSLAND', icon: '❦', aside: 'Een feestmaal en een kerstboom', caption: 'Father Christmas hield van een feestmaal; het Christkind brengt cadeaus op kerstavond.', note: 'TWEE ANDERE WEGEN' },
    { title: 'Cadeaus rond de wereld', short: 'Befana en Ded Moroz', label: 'ITALIË · RUSLAND · ESTLAND', icon: '❄', aside: 'Een handdruk bij de grens', caption: 'Santa Claus en Ded Moroz schudden elkaar de hand, terwijl de Befana overvliegt.', note: 'OVERAL BLIJE KINDEREN' },
  ],
  dictionary: {
    "stoomboot": "Een schip dat wordt voortbewogen door een stoommachine.",
    "pakjesavond": "De avond van 5 december, wanneer kinderen in Nederland hun cadeaus van Sinterklaas krijgen.",
    "mijter": "De hoge, puntige hoed van een bisschop.",
    "bisschop": "Een belangrijke leider in de christelijke kerk.",
    "goedhartig": "Vriendelijk en graag bereid om anderen te helpen.",
    "overlevering": "Een verhaal dat al heel lang van generatie op generatie wordt doorverteld.",
    "feestdag": "De dag waarop je iets of iemand speciaal viert.",
    "heiligen": "Mensen uit het verleden die de kerk heel bijzonder en goed vindt.",
    "kooplieden": "Mensen die handel drijven en spullen kopen en verkopen.",
    "handelaren": "Mensen die spullen kopen om ze weer te verkopen.",
    "bescherming": "Zorg dat iemand of iets geen gevaar loopt.",
    "prentenboek": "Een boek met veel plaatjes en weinig tekst.",
    "onderwijzer": "Iemand die les geeft op een school.",
    "knecht": "Iemand die een heer of meester helpt met zijn werk.",
    "Nieuw-Amsterdam": "De naam die de stad New York vroeger had, toen Nederlanders er woonden.",
    "Santa Claus": "De Engelse versie van de naam Sinterklaas.",
    "toegeschreven": "Als je zegt dat iets door een bepaald persoon is gemaakt, ook al weet je het niet zeker.",
    "rendieren": "Grote herten die in koude gebieden leven.",
    "cartoonist": "Een tekenaar die grappige of bijzondere tekeningen maakt, bijvoorbeeld voor een krant.",
    "reclames": "Filmpjes of advertenties waarmee een bedrijf iets wil verkopen.",
    "Father Christmas": "De Engelse kerstfiguur, letterlijk 'Vader Kerstmis'.",
    "letterlijk": "Precies zoals de woorden er staan.",
    "eigenschappen": "Dingen die bij iemand horen, zoals hoe hij eruitziet of wat hij doet.",
    "kerkhervormer": "Iemand die vond dat de kerk anders moest worden en daar iets aan deed.",
    "cadeaubrenger": "Een figuur die in verhalen de cadeaus komt brengen.",
    "Christkind": "Het 'Christuskind', een engelachtig kind dat in Duitsland cadeaus brengt.",
    "Befana": "Een oude vrouw uit Italiaanse verhalen die op 5 januari cadeaus brengt.",
    "bezemsteel": "De lange stok van een bezem.",
    "Ded Moroz": "De Russische figuur die de cadeaus brengt, 'Grootvader Vorst'.",
    "Snegurochka": "Het Sneeuwmeisje, de kleindochter en helper van Ded Moroz.",
    "communisme": "Een manier van besturen waarbij de regering bijna alles beslist en vaak geen plaats is voor geloof.",
    "ontmoedigd": "Tegengegaan, zodat mensen het liever niet meer deden.",
    "verklede": "Met kleding aan waardoor je op iemand anders lijkt.",
  },
  questions: [
    { q: "Wie was de echte Nicolaas, op wie Sinterklaas is gebaseerd?", options: ["Een Italiaanse koopman die kinderen cadeaus gaf","Een bisschop in het huidige Turkije die kinderen hielp","Een Spaanse onderwijzer die prentenboeken schreef","Een Nederlandse zeeman die met een stoomboot reisde"], answer: 1, chapter: 0, explanation: "Nicolaas was bisschop van Myra, een stad in het huidige Turkije, en stond bekend als een goedhartig man die arme mensen en kinderen hielp." },
    { q: "Hoe kwamen de botten van Nicolaas in de Italiaanse stad Bari terecht?", options: ["Kooplieden uit Bari namen ze in 1087 mee uit de stad Myra","Een Spaanse bisschop bracht ze per stoomboot naar Bari","Jan Schenkman vond ze toen hij zijn prentenboek maakte","Zeelieden brachten ze als geschenk voor de kinderen mee naar huis"], answer: 0, chapter: 1, explanation: "In 1087 namen kooplieden uit Bari de botten van Nicolaas mee uit Myra. Ze liggen daar nog steeds in een grote kerk." },
    { q: "In alinea 5 staat dat Kerstmis in de tijd van het communisme 'ontmoedigd' werd. Wat betekent dat?", options: ["Men zorgde dat iedereen het feest uitbundig vierde","Men verbood alle feesten in het hele land","Men probeerde te voorkomen dat mensen het vierden","Men gaf er speciale cadeaus voor weg"], answer: 2, chapter: 4, explanation: "Ontmoedigen betekent dat je iets tegengaat. Daarom verhuisde het feest naar nieuwjaarsnacht." },
    { q: "Waarom noemt de tekst het idee dat Sinterklaas uit Spanje komt 'veel jonger' dan de verering van Nicolaas?", options: ["Nicolaas zelf kwam in de vierde eeuw uit Spanje","De botten van Nicolaas gingen pas in 1850 naar Bari","Kooplieden verzonnen dat verhaal al in het jaar 1087","Het ontstond pas in 1850, eeuwen na de dood van Nicolaas"], answer: 3, chapter: 1, explanation: "Het idee komt waarschijnlijk uit het prentenboek van Jan Schenkman uit 1850, terwijl Nicolaas al in de vierde eeuw leefde." },
    { q: "Wat deed Coca-Cola volgens de tekst met Santa Claus?", options: ["Het bedrijf gebruikte een Santa Claus in een rood pak","Het bedrijf bedacht in 1809 de Engelse naam Santa Claus","Het bedrijf liet hem voor het eerst door de lucht vliegen","Het bedrijf maakte van Sinterklaas een Engelse figuur"], answer: 0, chapter: 2, explanation: "Santa Claus droeg op veel plaatjes al een rood pak. Coca-Cola gebruikte hem vanaf de jaren dertig in reclames en maakte dat beeld nog bekender." },
    { q: "Waarom kreeg Father Christmas in de negentiende eeuw de eigenschappen van Santa Claus?", options: ["Het kindje Jezus kwam toen uit Duitsland naar Engeland","Coca-Cola gebruikte hem toen in alle reclames","Kerstmis was een feest voor kinderen geworden","Hij werd voor het eerst op 6 december gevierd"], answer: 2, chapter: 3, explanation: "Father Christmas stond eerst voor het eten en drinken van volwassenen. Pas toen Kerstmis een kinderfeest werd, nam hij de eigenschappen van Santa Claus over." },
    { q: "Wat is de belangrijkste boodschap van de hele tekst?", options: ["Coca-Cola bedacht Santa Claus en verspreidde hem over de wereld","Santa Claus komt van Sinterklaas, en elders brengen eigen figuren cadeaus","Alleen in Nederland en Amerika brengt een bijzondere figuur in de winter cadeaus","Kinderen in Italië en Rusland vieren hetzelfde feest op dezelfde dag"], answer: 1, chapter: 4, explanation: "Santa Claus komt van de Nederlandse Sinterklaas, die op Nicolaas is gebaseerd. Ook in Engeland, Duitsland, Italië en Rusland brengen figuren met een eigen verhaal cadeaus in de winter." },
  ],
  written: [
    { q: "Lees alinea 3 nog eens. Noem twee mensen die de Amerikaanse Santa Claus hebben gevormd en leg uit wat ieder van hen veranderde of toevoegde.", label: "TEKSTBEGRIP & ANALYSE", chapter: 2, model: "Washington Irving maakte in 1809 in een grappig boek van Sinterklaas een 'Santa Claus', zoals Engelstaligen de Nederlandse naam uitspraken. Clement Clarke Moore (zo wordt meestal gedacht) schreef in 1823 een gedicht waarin Sint-Nicolaas op kerstavond met een slee en rendieren door de lucht vliegt. Thomas Nast tekende hem later als een ronde, vrolijke man met een witte baard." },
    { q: "Sinterklaas komt op 5 december, maar het Christkind komt op kerstavond en Ded Moroz in nieuwjaarsnacht. Leg bij allebei uit waarom de cadeaus op een ander moment komen.", label: "TEKSTBEGRIP & ANALYSE", chapter: 3, model: "Martin Luther wilde dat kinderen niet de heilige Nicolaas, maar het kindje Jezus als cadeaubrenger zagen. Daarom kwam het Christkind in veel gezinnen op kerstavond in plaats van op 6 december. In het communistische Rusland werd Kerstmis ontmoedigd. Daarom verhuisde het feest naar nieuwjaarsnacht en werd Ded Moroz het gezicht daarvan." },
  ],
  quiz: { mcEyebrow: 'JOUW SINTKENNIS', mcHeading: 'Tijd voor de cadeauquiz, Alex.' },
  completion: {
    heading: ['Je schoen is gevuld,', '*Alex.*'],
    text: 'Van een goedhartige bisschop in Myra tot Santa Claus, de Befana en Ded Moroz: jij weet nu hoe één bisschop de wereld rondging, en wie er overal in de winter cadeaus brengt.',
    tag: 'VOOR ALEX · VAN PAPA JEREMY ♡',
  },
  art,
  animate,
};
