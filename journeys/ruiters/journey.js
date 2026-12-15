// De eerste ruiters: how people learned to ride horses, from Botai and the Volga–Don steppe to the
// horse archers of the Scythians, Parthians and Mongols, and how riding changed the world.
// The hero scene is a game on the desktop journey home: a horse archer gallops across the steppe past
// straw targets; press the space bar once a target is behind the rider and he shoots backwards (the
// Parthian shot), in three rounds of one, two and three targets (see motion.js).
// Question order is fixed once published: saved answers are stored by index.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: 'ruiters',
  name: 'De eerste ruiters',
  number: '32',
  meta: { title: 'De eerste ruiters', description: 'Hoe mensen leerden paardrijden en hoe dat de wereld veranderde. Een interactief Nederlands leesavontuur voor Alex.' },
  card: { title: 'De eerste *ruiters*', blurb: 'Wie klom als eerste op een paard? Galoppeer mee met de boogschutters van de steppe.' },
  home: {
    label: 'LEESREIS 32 · DE STEPPE', greeting: 'Hé Alex, spring je op?', heading: ['De eerste', '*ruiters.*'],
    description: 'Van wilde paarden op de steppe tot boogschutters die naar achteren schoten. Ontdek hoe het paard de wereld veranderde.',
    cta: 'Spring op het paard', location: 'DE EURAZISCHE STEPPE', stamp: ['RIJD', 'De steppe', 'LEES & RIJD'],
    caption: 'Een ruiter op de eindeloze grasvlakte.', routeHeading: 'Jouw route over de steppe',
  },
  chapters: [
    { title: 'Op de rug van een paard', short: 'De eerste ruiter', label: 'BOTAI, KAZACHSTAN · ROND 3500 V.CHR.', icon: '❧', aside: 'Een ruiter op de steppe', caption: 'Een ruiter galoppeert over de steppe. Wanneer klom de eerste mens op een paard?', note: 'DE REIS BEGINT' },
    { title: 'Wat het DNA vertelt', short: 'Het DNA', label: 'WOLGA EN DON · ROND 2200 V.CHR.', icon: '✦', aside: 'Een kudde bij de rivier', caption: 'Paarden grazen bij de rivieren. Hier leefden de voorouders van onze paarden.', note: 'EEN VERRASSEND VERVOLG' },
    { title: 'Zonder zadel of stijgbeugel', short: 'Samen op pad', label: 'ASSYRIË · OUDE AFBEELDINGEN', icon: '☼', aside: 'Twee ruiters, één taak', caption: 'Op een oude stenen afbeelding houdt de ene ruiter de teugels vast en schiet de andere.', note: 'SAMEN STERK' },
    { title: 'Het Parthische schot', short: 'Boogschutters', label: 'CARRHAE · 53 V.CHR.', icon: '✧', aside: 'Kamelen vol pijlen', caption: 'Een ruiter draait zich om en schiet naar achteren. Achter hem lopen kamelen met nieuwe pijlen.', note: 'SNEL EN SLIM' },
    { title: 'Een kleinere wereld', short: 'De grote verandering', label: 'DE STEPPE · DE MONGOLEN', icon: '❖', aside: 'Drie paarden per ruiter', caption: 'Een Mongoolse ruiter rijdt met zijn reservepaarden langs de tenten. Zo kwam hij dagenlang vooruit.', note: 'DE WERELD VERANDERT' },
  ],
  dictionary: {
    "prehistorie": "De tijd voordat mensen iets opschreven.",
    "sporen": "Resten die laten zien dat er iets was of gebeurd is.",
    "archeologen": "Wetenschappers die oude spullen opgraven om het verleden te leren kennen.",
    "nederzettingen": "Plaatsen waar mensen samen woonden.",
    "afgesleten": "Kleiner of gladder geworden doordat er veel over is gewreven.",
    "bit": "Een stang in de bek van een paard, waarmee je het kunt sturen.",
    "overtuigend": "Zo sterk dat je het gelooft.",
    "verrassend": "Anders dan je had verwacht.",
    "voorouders": "Dieren of mensen waar je van afstamt.",
    "steppe": "Een enorm grasland zonder bomen.",
    "razendsnel": "Heel erg snel.",
    "Eurazië": "Europa en Azië samen, want dat is één groot stuk land.",
    "skeletten": "De botten van een mens of dier samen.",
    "botveranderingen": "Plekken waar botten door gebruik een andere vorm hebben gekregen.",
    "zadel": "Een leren stoel op de rug van een paard.",
    "stijgbeugels": "Lussen aan het zadel waar een ruiter zijn voeten in zet.",
    "verscheen": "Kwam in beeld of kwam voor het eerst voor.",
    "Assyriërs": "Een oud volk dat duizenden jaren geleden in het gebied van het huidige Irak woonde.",
    "afbeeldingen": "Tekeningen, schilderingen of beeldhouwwerken.",
    "teugels": "De riemen waarmee een ruiter het paard bestuurt.",
    "tegenstander": "Iemand tegen wie je vecht of strijdt.",
    "Scythen": "Een oud ruitervolk van de steppe, ten noorden van de Zwarte Zee.",
    "Parthen": "Een oud volk uit het gebied van het huidige Iran, dat een groot rijk had.",
    "galopperende": "Heel snel rennende, zoals een paard het hardst kan.",
    "composietboog": "Een boog gemaakt van meerdere materialen, die klein is maar krachtig.",
    "pezen": "Sterke vezels uit dieren die elastisch zijn, zoals touwtjes.",
    "veldheer": "De leider van een groot leger.",
    "legioenen": "De grote eenheden van het Romeinse leger.",
    "handelswaren": "Spullen die mensen verkopen of ruilen.",
    "kudden": "Grote groepen dieren die samen leven.",
    "ruitervolken": "Volken die hun leven en oorlogen op het paard deden.",
    "Hunnen": "Een volk van ruiters uit Azië dat eeuwen geleden Europa binnenviel.",
    "Mongolen": "Het volk uit Mongolië dat in de dertiende eeuw een enorm rijk veroverde.",
    "veroveraars": "Mensen die landen met geweld innemen.",
    "rijken": "Grote gebieden onder één leider.",
  },
  questions: [
    { q: "Waarom vinden niet alle onderzoekers dat Botai bewijst dat mensen daar paardreden?", options: ["Sommigen vinden dat de nederzettingen daarvoor veel te klein waren.","Sommigen denken dat de bewoners nog gewoon op wilde paarden jaagden.","Sommigen denken dat de tanden van een andere diersoort waren.","Sommigen vinden dat de datering van 3500 voor Christus niet klopt."], answer: 1, chapter: 0, explanation: "De tekst zegt dat volgens sommigen de bewoners van Botai nog op wilde paarden jaagden." },
    { q: "Wat betekent het woord \"sporen\" in \"sporen van paardenmelk\"?", options: ["Voetafdrukken die paarden in de zachte grond achterlieten","Rails waarover paardenkarren in die tijd reden","Strepen die met stenen werktuigen in botten zijn gekrast","Resten die laten zien dat iets er was"], answer: 3, chapter: 0, explanation: "Met sporen bedoelt de tekst overblijfselen waaruit archeologen kunnen afleiden dat er paardenmelk is gebruikt." },
    { q: "Wat blijkt uit het DNA van de paarden van Botai?", options: ["Ze zijn niet de voorouders van onze huidige paarden.","Ze stammen af van de paarden van de Yamnaya.","Ze waren veel kleiner dan de latere paarden van de steppe.","Ze verspreidden zich razendsnel over heel Eurazië en kwamen in Europa aan."], answer: 0, chapter: 1, explanation: "De tekst zegt dat de paarden van Botai niet de voorouders van onze huidige paarden zijn." },
    { q: "Waarom denken sommige onderzoekers dat mensen mogelijk al rond 3000 voor Christus reden?", options: ["In hun graven lagen bitten van metaal.","Hun paarden hadden een sterkere rug dan andere.","Hun skeletten hadden botveranderingen die bij ruiters passen.","Op de steppe werden schilderingen van ruiters gevonden."], answer: 2, chapter: 1, explanation: "Bij skeletten van het Yamnaya-volk vonden onderzoekers botveranderingen die bij ruiters kunnen passen." },
    { q: "Waarom was schieten vanaf een paard in het begin extra lastig?", options: ["Een boog heb je met twee handen nodig.","Paarden schrokken van het geluid van de pijlen.","Zonder stijgbeugels konden ruiters geen pijlen meedragen.","De bogen waren te groot voor de rug van een paard."], answer: 0, chapter: 2, explanation: "Je hebt twee handen nodig voor een boog, en je moet ook je paard besturen. Daarom houdt op afbeeldingen van de Assyriërs een tweede ruiter de teugels vast." },
    { q: "Waarom konden de Romeinen de Parthen in 53 voor Christus niet verslaan?", options: ["De Parthen hadden veel meer soldaten dan de Romeinen die de woestijn in trokken.","De Romeinen kwamen zonder genoeg wapens en voedsel aan in de woestijn.","De Parthen waren snelle ruiters die steeds nieuwe pijlen kregen.","De Romeinen werden door hun eigen veldheer verraden."], answer: 2, chapter: 3, explanation: "De Parthen kregen steeds nieuwe pijlen van een rij kamelen en de Romeinen konden de snelle ruiters niet te pakken krijgen." },
    { q: "Wat is de belangrijkste boodschap van de tekst?", options: ["Paardrijden begon bij het Yamnaya-volk en verspreidde zich van daaruit over Europa en China.","Het is onzeker wanneer mensen leerden paardrijden, maar het veranderde de wereld daarna sterk.","De Mongolen waren de eerste ruiters ter wereld en versloegen daarmee alle andere volken.","De stijgbeugel was de belangrijkste uitvinding in de lange geschiedenis van het paard en het rijden."], answer: 1, chapter: 4, explanation: "De tekst laat zien dat het begin van het paardrijden nog een raadsel is, terwijl de gevolgen voor reizen, handel en oorlog groot waren." },
  ],
  written: [
    { q: "In de tweede alinea gaat het over het DNA van oude paarden. Waar komen onze huidige paarden volgens onderzoekers vandaan, en welke twee eigenschappen maakten die paarden geschikt om te berijden?", label: "TEKSTBEGRIP & ANALYSE", chapter: 1, model: "Onze huidige paarden komen uit de steppe rond de rivieren de Wolga en de Don, in het zuidwesten van het huidige Rusland. Daar ontstond rond 2200 voor Christus een soort paard dat rustiger was en een sterkere rug had, en dat is handig als je erop wilt zitten." },
    { q: "Noem twee gevolgen van het paardrijden volgens de vijfde alinea. Leg daarna uit waarom een Mongools leger dagenlang kon doorrijden.", label: "TEKSTBEGRIP & ANALYSE", chapter: 4, model: "Een ruiter reisde veel sneller dan iemand te voet, dus boodschappen, handelswaren en legers konden grote afstanden afleggen. Ook konden herders enorme kudden beheren en werden ruitervolken zoals de Hunnen en de Mongolen machtige veroveraars. Een Mongools leger kon dagenlang doorrijden omdat elke soldaat drie of vier paarden had en steeds van paard wisselde, zodat de paarden konden uitrusten." },
  ],
  quiz: { mcEyebrow: 'JOUW RUITERKENNIS', mcHeading: 'Tijd voor de ruiterquiz, Alex.' },
  completion: {
    heading: ['Goed gereden,', '*ruiter Alex.*'],
    text: 'Van de eerste sprong op een paardenrug tot de boogschutters van de steppe: jij weet nu hoe het paard de wereld kleiner maakte.',
    tag: 'VOOR ALEX · VAN PAPA JEREMY ♡',
  },
  art,
  animate,
};
