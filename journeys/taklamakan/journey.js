// De Taklamakan: the Chinese sand desert, its name, the Silk Road along its edges, its buried cities and the green belt built to hold it back.
// Question order is fixed once published: saved answers are stored by index.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: 'taklamakan',
  name: 'De Taklamakan',
  number: '29',
  meta: { title: 'De Taklamakan', description: 'Een zee van zand, de Zijderoute eromheen en een groene gordel die de woestijn tegenhoudt. Een interactief Nederlands leesavontuur voor Alex.' },
  card: { title: 'De *Taklamakan*', blurb: 'Een woestijn met een geheimzinnige naam, begraven steden en een groene muur. Volg de Zijderoute langs de zandzee.' },
  home: {
    label: 'LEESREIS 29 · XINJIANG, CHINA', greeting: 'Hé Alex, durf jij de woestijn in?', heading: ['De Taklamakan,', 'zee van *zand.*'],
    description: 'Duinen die blijven schuiven, een naam die niemand zeker weet, steden onder het zand en een groene gordel van drieduizend kilometer.',
    cta: 'Begin de woestijnreis', location: 'XINJIANG, CHINA', stamp: ['ZEE', 'van zand', 'LEES & ONTDEK'],
    caption: 'Waar de duinen nooit stilstaan.', routeHeading: 'Jouw route rond de woestijn',
  },
  chapters: [
    { title:'Een zee van zand', short:'De woestijn', label:'XINJIANG · EEN NAAM MET EEN RAADSEL', icon:'☼', aside:'Duinen zover je kunt zien', caption:'Een karavaan trekt langs de duinen van de Taklamakan. Wat de naam betekent, is nog een raadsel.', note:'DE REIS BEGINT' },
    { title:'De Zijderoute langs de rand', short:'Zijderoute', label:'ZIJDEROUTE · TWEE TAKKEN', icon:'✦', aside:'Twee wegen om de woestijn heen', caption:'Karavanen kozen de noordrand of de zuidrand en rustten uit in oasesteden. Volg de stippellijnen.', note:'KIJK EENS GOED' },
    { title:'Steden onder het zand', short:'Verborgen steden', label:'DANDAN OILIK · 1896', icon:'❖', aside:'Een stad onder de duinen', caption:'Sven Hedin vindt de resten van een stad. Alleen de bovenkant van de muren en de dode populieren steken nog uit het zand.', note:'LEES GOED MEE' },
    { title:'Zand dat niet stilstaat', short:'Het gevaar', label:'DE TARIM-WOESTIJNWEG · 1995', icon:'✺', aside:'De groene strook langs de weg', caption:'Zand schuift tegen een deur, terwijl de weg door de duinen door struiken wordt beschermd.', note:'LEES RUSTIG VERDER' },
    { title:'Een groene gordel om de woestijn', short:'De groene gordel', label:'DE GROENE MUUR · 2024', icon:'♧', aside:'Een ring van groen', caption:'Van bovenaf zie je de woestijn in het midden en daaromheen een gordel van bomen en struiken.', note:'BIJNA KLAAR' },
  ],
  dictionary: {
    zandwoestijnen:'Woestijnen die vooral uit zand en duinen bestaan, niet uit steen of rotsen.',
    volksverklaring:'Een uitleg die mensen onder elkaar doorvertellen, ook al is niet bewezen dat hij klopt.',
    Tocharen:'Een oud volk dat lang geleden in het westen van China woonde.',
    handelswegen:'Routes waarlangs mensen goederen vervoerden om ze te verkopen.',
    oasesteden:'Steden rond een bron of rivier, midden in een droog gebied.',
    archeoloog:'Een onderzoeker die oude resten opgraaft om te leren over vroeger.',
    overdreven:'Groter of erger voorgesteld dan het echt was.',
    bedolven:'Helemaal bedekt, bijvoorbeeld onder zand of sneeuw.',
    saxaul:'Een taaie struik die in woestijnen groeit en weinig water nodig heeft.',
  },
  questions: [
    { q:'Wat denken sommige geleerden over de naam Taklamakan?', options:['Hij betekent in het Chinees "zee van zand".','Hij verwijst naar de Tocharen, een oud volk.','Hij komt van een Zweedse ontdekkingsreiziger.','Hij werd in 1867 bedacht voor een wegenproject.'], answer:1, chapter:0, explanation:'De tekst zegt dat sommige geleerden denken dat de naam verwijst naar de Tocharen, een oud volk uit de buurt.' },
    { q:'Wat zijn volgens de tekst oasesteden?', options:['Havens waar schepen zijde laadden.','Dorpen van rondtrekkende nomaden.','Forten met soldaten voor handelaren.','Plaatsen met water in het droge land.'], answer:3, chapter:1, explanation:'De tekst legt tussen haakjes uit dat een oasestad een plaats met water midden in het droge land is, waar karavanen konden rusten.' },
    { q:'Wat ontdekte Sven Hedin in 1896 in de woestijn?', options:['De resten van een stadje onder het zand.','Een grote oase met een diep meer.','Het verloren graf van een Chinese keizer.','De eerste kaart van de Zijderoute.'], answer:0, chapter:2, explanation:'Hedin vond Dandan Oilik, een stadje dat ruim duizend jaar onder het zand had gelegen.' },
    { q:'Waarom moest de inwoner van Qira uiteindelijk verhuizen?', options:['Soldaten hadden zijn dorp laten ontruimen.','Zijn huis was tijdens een storm ingestort.','Zijn akkers lagen onder het zand.','Zijn waterput was helemaal opgedroogd.'], answer:2, chapter:3, explanation:'De tekst vertelt dat zijn akkers onder het zand lagen, en daarom moest hij verhuizen.' },
    { q:'Waarvoor dienen de pompen langs de Tarim-woestijnweg?', options:['Om het zand van de weg te zuigen.','Om de struiken langs de weg water te geven.','Om auto’s onderweg van brandstof te voorzien.','Om reizigers van drinkwater te voorzien.'], answer:1, chapter:3, explanation:'De pompen geven de gordel van struiken water, en die struiken houden het zand tegen.' },
    { q:'Wat meldde China in november 2024 over de Taklamakan?', options:['Een groene gordel van 3000 kilometer was klaar.','De woestijn was door het planten helemaal verdwenen.','De Zijderoute werd weer geopend voor grote karavanen.','Het plan van de Groene Muur ging officieel van start.'], answer:0, chapter:4, explanation:'De groene gordel rond de woestijn was klaar. Het plan van de Groene Muur begon al in 1978.' },
    { q:'Wat is de belangrijkste boodschap van de tekst?', options:['De Taklamakan is dankzij de Zijderoute veranderd in een drukke stad vol handel.','Onderzoekers hebben het raadsel van de naam Taklamakan inmiddels helemaal opgelost.','De gevaarlijke Taklamakan lag eeuwenlang naast een handelsroute en wordt nu met planten ingedamd.','Ontdekkingsreizigers bewezen dat de verhalen over de woestijn allemaal verzonnen waren.'], answer:2, chapter:4, explanation:'De tekst volgt de woestijn van naam en handelsroute tot verhalen en de moderne strijd tegen het zand.' },
  ],
  written: [
    { q:'Wat betekent de naam Taklamakan volgens de volksverklaring, en welke andere uitleg noemen sommige geleerden? Leg ook uit waarom onderzoekers de betekenis niet zeker weten.', label:'TEKSTBEGRIP & ANALYSE', chapter:0, model:'Volgens de volksverklaring betekent de naam "plaats waar je nooit terugkeert", dus ga erin en je komt er niet meer uit. Sommige geleerden denken dat de naam verwijst naar de Tocharen, een oud volk uit de buurt. Onderzoekers weten het niet zeker, omdat er meerdere uitleggen zijn en de naam pas in 1867 voor het eerst werd opgeschreven.' },
    { q:'Waarom is de Taklamakan een gevaar voor mensen die er dichtbij wonen? Noem daarna twee maatregelen waarmee China probeert het zand tegen te houden.', label:'TEKSTBEGRIP & ANALYSE', chapter:3, model:'De wind schuift de duinen steeds verder op, waardoor dorpen en akkers onder het zand kunnen verdwijnen. Een maatregel is de gordel van struiken langs de Tarim-woestijnweg, die met pompen water krijgt. Een andere is de groene gordel van ongeveer 3000 kilometer rond de hele woestijn, met bomen, struiken en installaties op zonne-energie.' },
  ],
  quiz: { mcEyebrow: 'JOUW WOESTIJNKENNIS', mcHeading: 'Tijd voor de woestijnquiz, Alex.' },
  completion: {
    heading: ['Goed gedaan,', '*woestijnreiziger Alex.*'],
    text: 'Jij weet nu waarom de Taklamakan een zee van zand heet, hoe karavanen er omheen trokken en hoe een groene gordel de duinen tegenhoudt. Deze kameel brengt een groet van papa mee!',
    tag: 'VOOR ALEX · VAN PAPA JEREMY ♡',
  },
  art,
  animate,
};
