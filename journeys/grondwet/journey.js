// De Grondwet: how the Netherlands went from an all-powerful king to a democracy, 1798 to Article 1.
// Question order is fixed once published: saved answers are stored by index.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: 'grondwet',
  name: 'De Grondwet',
  number: '25',
  meta: { title: 'De Grondwet', description: 'Hoe Nederland van een machtige koning naar een democratie ging. Een interactief Nederlands leesavontuur voor Alex.' },
  card: { title: 'Van machtige koning naar *democratie*', blurb: 'Een koning met slimme vrienden, fakkels in Den Haag en een dappere Thorbecke. Lees hoe Nederland zijn spelregels kreeg.' },
  home: {
    label: 'LEESREIS 25 · NEDERLAND', greeting: 'Hé Alex, wie is hier eigenlijk de baas?', heading: ['Van machtige koning', 'naar *democratie.*'],
    description: 'Eerst was de wil van de koning gewoon wet. Lees hoe Nederland stap voor stap een grondwet kreeg, en hoe het volk steeds meer te zeggen kreeg.',
    cta: 'Begin met lezen', location: 'BINNENHOF, DEN HAAG', stamp: ['SINDS', '1798', 'GRONDWET'],
    caption: 'Waar de spelregels van Nederland worden gemaakt.', routeHeading: 'Jouw route van koning naar democratie',
  },
  chapters: [
    { title:'De spelregels van een land', short:'De grondwet', label:'DEN HAAG · DE ALLERBELANGRIJKSTE WET', icon:'§', aside:'Aan de Hofvijver', caption:'Het Binnenhof in Den Haag, met de Ridderzaal tussen twee torens. Hier wordt over de spelregels van Nederland gepraat.', note:'DE REIS BEGINT' },
    { title:'De allereerste grondwet', short:'1798', label:'NEDERLAND · DE FRANSE TIJD', icon:'☼', aside:'Een nieuw licht', caption:'Zeven provincies worden één land. Zie je hoe alle wapenschildjes naar de nieuwe grondwet wijzen?', note:'KIJK EENS GOED' },
    { title:'De koning en zijn vrienden', short:'Willem I', label:'KONINKRIJK · 1815', icon:'♛', aside:'Twee Kamers, één baas', caption:'Een troon met een glanzende kroon, en twee Kamers ervoor. Kijk maar eens wat er met dat wetsvoorstel gebeurt.', note:'LEES GOED MEE' },
    { title:'Fakkels voor het paleis', short:'Onrust in 1848', label:'DEN HAAG · 1848', icon:'✺', aside:'Een onrustige avond', caption:'Burgers met fakkels voor het paleis. Achter één raam brandt nog licht: daar kijkt iemand bezorgd naar buiten.', note:'LEES RUSTIG VERDER' },
    { title:'Thorbecke durft', short:'Thorbecke', label:'DE NIEUWE GRONDWET · 1848', icon:'⚖', aside:'De weegschaal slaat om', caption:'De kroon gaat omhoog, de Tweede Kamer zakt omlaag. Zo verschoof in 1848 de macht.', note:'GOED BEZIG' },
    { title:'Gelijk voor iedereen', short:'Artikel 1', label:'NEDERLAND · VAN 1917 TOT NU', icon:'=', aside:'Iedereen telt mee', caption:'Een tijdlijn van 1848 tot 1983, met Artikel 1 bovenaan. Iedereen staat op dezelfde hoogte.', note:'BIJNA KLAAR' },
  ],
  dictionary: {
    grondrechten:'De belangrijkste rechten die iedereen in een land heeft, en die in de grondwet staan.',
    meningsuiting:'Zeggen of opschrijven wat je zelf vindt.',
    onderdanen:'Mensen die moeten doen wat de koning of de baas van het land zegt.',
    Verlichting:'Een tijd waarin mensen gingen nadenken over vrijheid en gelijkheid, in plaats van alles maar te geloven.',
    vorst:'Een koning, koningin of andere heerser van een land.',
    benoemen:'Iemand kiezen voor een belangrijke taak of functie.',
    inspraak:'Het recht om mee te praten en mee te beslissen.',
    commissie:'Een kleine groep mensen die samen een speciale opdracht uitvoert.',
    kiesrecht:'Het recht om te stemmen bij verkiezingen.',
    discriminatie:'Iemand oneerlijk behandelen omdat hij of zij anders is.',
  },
  questions: [
    { q:'Wat doen sociale grondrechten volgens de tekst?', options:['Ze beschermen je tegen de overheid, zoals bij je privacy.','Ze zeggen waar de overheid goed voor moet zorgen.','Ze bepalen wie er koning of koningin mag worden.','Ze regelen hoe leerlingen zich gedragen op school.'], answer:1, chapter:0, explanation:'Sociale grondrechten geven aan waar de overheid goed voor moet zorgen, zoals onderwijs, woningen en gezondheidszorg. Bescherming tegen de overheid hoort bij de klassieke grondrechten.' },
    { q:'Wat veranderde er in 1798 door de allereerste grondwet?', options:['Nederland werd één land met één nationale regering.','Nederland kreeg met Willem I zijn allereerste koning.','De oude provincies kregen meer eigen macht dan eerst.','Alle mannen en vrouwen mochten voortaan gaan stemmen.'], answer:0, chapter:1, explanation:'In 1798 verloren de oude provincies hun eigen macht. Nederland werd voor het eerst één land met één nationale regering.' },
    { q:'In 1815 werd ‘de klok deels teruggedraaid’. Wat bedoelt de tekst daarmee?', options:['Alle klokken in het land werden een uur teruggezet.','De oude provincies kregen hun eigen regering terug.','De koning kreeg weer bijna alle macht, net als vroeger.','Nederland werd opnieuw een deel van Frankrijk.'], answer:2, chapter:2, explanation:'Het is een uitdrukking. De klok terugdraaien betekent hier dat het weer werd zoals vroeger: de koning kreeg opnieuw bijna alle macht.' },
    { q:'Wat gebeurde er in 1848 in heel Europa?', options:['Napoleon werd voor de tweede keer verslagen.','Overal kwamen er nieuwe koningen aan de macht.','Koningen gaven hun burgers vrijwillig meer macht.','Burgers kwamen in opstand voor meer vrijheid.'], answer:3, chapter:3, explanation:'In 1848 braken in heel Europa opstanden uit van burgers die meer vrijheid en inspraak eisten.' },
    { q:'Wie waren er na de grondwet van 1848 verantwoordelijk voor het bestuur?', options:['De ministers.','De koning.','De Eerste Kamer.','De rijke burgers.'], answer:0, chapter:4, explanation:'Thorbecke legde in 1848 vast dat voortaan de ministers verantwoordelijk waren voor het bestuur van het land, en niet langer de koning.' },
    { q:'Waarom wordt de grondwet niet zomaar gewijzigd?', options:['Omdat de koning elke wijziging zelf moet goedkeuren.','Omdat alleen rijke mannen erover mogen meepraten.','Omdat de grondwet zo belangrijk is.','Omdat Thorbecke dat in 1848 zo heeft bepaald.'], answer:2, chapter:5, explanation:'Dit is oorzaak en gevolg: de grondwet is zo belangrijk dat hij niet zomaar verandert. De aanpassing van 1983 duurde zelfs meer dan dertig jaar.' },
    { q:'Wat is de belangrijkste boodschap van de hele tekst?', options:['Willem I was de belangrijkste koning die Nederland ooit heeft gehad.','Sinds 1798 is er aan de Nederlandse grondwet niets meer veranderd.','De Franse Revolutie maakte van Nederland in één keer een democratie.','Stap voor stap ging de macht in Nederland van de koning naar het volk.'], answer:3, chapter:5, explanation:'De tekst laat zien hoe het steeds een stukje veranderde: de eerste grondwet in 1798, Thorbecke in 1848, kiesrecht voor iedereen in 1917 en 1919, en Artikel 1 in 1983.' },
  ],
  written: [
    { q:'In de derde alinea staat dat Nederland in 1815 wel een Eerste en Tweede Kamer kreeg, maar dat koning Willem I toch de echte macht hield. Hoe lukte hem dat precies?', label:'TEKSTBEGRIP & ANALYSE', chapter:2, model:'Koning Willem I mocht zelf de leden van de Eerste Kamer benoemen. Hij koos daarvoor vooral zijn eigen vrienden. Als de Tweede Kamer een wet voorstelde die hij niet goed vond, lieten zijn vrienden in de Eerste Kamer die wet gewoon tegenhouden. Zo had het volk weinig te zeggen.' },
    { q:'Waarom ging koning Willem II in 1848 akkoord met de nieuwe grondwet van Thorbecke, terwijl hij daardoor juist een groot deel van zijn macht moest inleveren?', label:'TEKSTBEGRIP & ANALYSE', chapter:3, model:'In 1848 kwamen burgers in heel Europa in opstand, en ook in Den Haag trokken mensen met fakkels naar zijn paleis. Willem II zag dat andere vorsten van hun troon werden gestoten en werd bang dat dat hem ook zou overkomen. Daarom koos hij eieren voor zijn geld: liever minder macht en koning blijven, dan alles verliezen.' },
  ],
  quiz: { mcEyebrow: 'JOUW GRONDWETKENNIS', mcHeading: 'Tijd voor de quiz, Alex.' },
  completion: {
    heading: ['Goed gedaan,', '*grondwetkenner Alex.*'],
    text: 'Jij weet nu hoe Nederland van een machtige koning naar een democratie ging, met dank aan Thorbecke en al die mensen die meer inspraak wilden. En onthoud Artikel 1: iedereen telt mee, jij dus ook. Deze oorkonde is voor jou!',
    tag: 'VOOR ALEX · VAN PAPA JEREMY ♡',
  },
  art,
  animate,
};
