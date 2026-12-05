// De reis van de apenkoning: Hanuman, Sun Wukong and Goku, one monkey hero travelling through India, China and Japan.
// Question order is fixed once published: saved answers are stored by index.
import * as art from './art.js';
import { animate } from './motion.js';

export default {
  slug: 'apenkoning',
  name: 'De reis van de apenkoning',
  number: '28',
  meta: { title: 'De reis van de apenkoning', description: 'Van Hanuman tot Goku: één apenheld reist door India, China en Japan. Een interactief Nederlands leesavontuur voor Alex.' },
  card: { title: 'De reis van de *apenkoning*', blurb: 'Een springende apengod, een brutale apenkoning en een jongen met een staart. Volg één apenheld door drie landen.' },
  home: {
    label: 'LEESREIS 28 · INDIA, CHINA & JAPAN', greeting: 'Hé Alex, ken jij Goku?', heading: ['De reis van', 'de *apenkoning.*'],
    description: 'Hanuman, Sun Wukong en Goku: drie apenhelden die op elkaar lijken. Lees hoe één verhaal door India, China en Japan reisde.',
    cta: 'Begin de reis', location: 'INDIA · CHINA · JAPAN', stamp: ['VAN', 'Hanuman', 'TOT GOKU'],
    caption: 'Een sprong die nog steeds niet is geland.', routeHeading: 'Jouw route van India naar Japan',
  },
  chapters: [
    { title:'De apengod Hanuman', short:'Hanuman', label:'INDIA · HET RAMAYANA', icon:'☼', aside:'Een sprong naar de zon', caption:'Hanuman springt omhoog naar de zon, die hij voor een vrucht aanziet. Onder hem ligt de zee, en ver weg het eiland Lanka.', note:'DE REIS BEGINT' },
    { title:'Sun Wukong, de apenkoning', short:'Sun Wukong', label:'CHINA · REIS NAAR HET WESTEN', icon:'☁', aside:'Een salto over de wolken', caption:'Sun Wukong zweeft op een wolk met zijn stok. Beneden loopt de monnik die hij moet beschermen.', note:'KIJK EENS GOED' },
    { title:'Een verre neef?', short:'Het raadsel', label:'INDIA OF CHINA · EEN OPEN VRAAG', icon:'?', aside:'Wie was er eerst?', caption:'Hanuman en Sun Wukong lijken op elkaar. Maar zijn ze echt familie? Onderzoekers weten het nog niet.', note:'LEES GOED MEE' },
    { title:'Son Goku in Japan', short:'Goku', label:'JAPAN · DRAGON BALL · 1984', icon:'✺', aside:'Op zoek naar de drakenballen', caption:'Een jongen met een apenstaart en zijn vriendin zoeken de zeven drakenballen.', note:'LEES RUSTIG VERDER' },
    { title:'Eén held, drie landen', short:'Drie landen', label:'INDIA · CHINA · JAPAN', icon:'❖', aside:'Het verhaal reist verder', caption:'Een tempel, een pagode en een stripboek. Zie je hoe de apenheld van land naar land springt?', note:'BIJNA KLAAR' },
  ],
  dictionary: {
    heldendicht:'Een heel lang verhaal in dichtvorm over helden en hun avonturen.',
    ontvoerd:'Met geweld meegenomen, tegen de zin van die persoon.',
    gedaante:'De vorm waarin iemand of iets eruitziet.',
    opstand:'Een gevecht tegen de baas, omdat je het niet eens bent met zijn regels.',
    geschriften:'Opgeschreven teksten, zoals heilige boeken.',
    losjes:'Niet precies, maar met een eigen draai.',
    vereerd:'Met heel veel respect behandeld, bijna als een heilige.',
    toewijding:'Er helemaal voor gaan en trouw blijven, ook als het moeilijk is.',
    beschermer:'Iemand die op een ander past en hem veilig houdt.',
  },
  questions: [
    { q:'Waarom sprong de kleine Hanuman omhoog naar de lucht?', options:['Hij wilde de burcht van Ravana bereiken.','Hij wilde Indra uitdagen tot een duel.','Hij zag de zon aan voor een vrucht.','Hij wilde Sita uit Lanka bevrijden.'], answer:2, chapter:0, explanation:'Volgens het oude verhaal zag Hanuman als kind de zon aan voor een rijpe vrucht en sprong hij omhoog om hem te pakken.' },
    { q:'Waarom sprong Hanuman later over de zee naar het eiland Lanka?', options:['Hij wilde de zon opnieuw proberen te pakken.','Hij ging op zoek naar de ontvoerde Sita.','Hij zocht een nieuwe plek voor zijn tempel.','Hij wilde Indra om hulp vragen.'], answer:1, chapter:0, explanation:'Sita was ontvoerd door Ravana, en Hanuman sprong naar Lanka om haar te zoeken.' },
    { q:'Waarom sloot Boeddha Sun Wukong vijfhonderd jaar op onder een berg?', options:['Hij had de monnik Xuanzang bedrogen.','Hij had de steen van Boeddha gestolen.','Hij had geweigerd een monnik te beschermen.','Hij was in opstand gekomen tegen de hemel.'], answer:3, chapter:1, explanation:'Sun Wukong was brutaal, en na zijn opstand tegen de hemel sloot Boeddha hem op onder een berg.' },
    { q:'Wat betekent ‘zich laten inspireren’ in de derde alinea?', options:['Een idee krijgen door het werk van een ander.','Een verhaal woord voor woord overschrijven.','Een boek vertalen in een andere taal.','Iemand opdracht geven iets te schrijven.'], answer:0, chapter:2, explanation:'Volgens Hu Shih kreeg de schrijver misschien een idee door het verhaal van Hanuman, zonder het over te schrijven.' },
    { q:'Hoe kunnen verhalen uit India volgens de tekst in China zijn terechtgekomen?', options:['Het *Ramayana* werd al vroeg in het Chinees vertaald.','Wu Cheng’en reisde zelf naar India en terug.','Boeddhistische monniken namen ze mee op reis.','Een Chinese keizer liet ze overschrijven.'], answer:2, chapter:2, explanation:'De tekst zegt dat boeddhistische monniken eeuwenlang tussen India en China reisden en verhalen meenamen.' },
    { q:'Wat betekent ‘grofweg’ in de vierde alinea?', options:['Ongeveer, in grote lijnen.','Helemaal precies hetzelfde.','Op een lompe, ruwe manier.','Voor een korte tijd.'], answer:0, chapter:3, explanation:'Grofweg betekent ongeveer. Bulma lijkt op de monnik Tang Sanzang, maar is niet precies hetzelfde.' },
    { q:'Wat is de belangrijkste boodschap van de tekst?', options:['Apengoden zijn in India, China en Japan even belangrijk.','Toriyama bedacht Goku zonder iets van een ouder verhaal.','Hanuman is bewezen de voorvader van Sun Wukong en Goku.','Verhalen reizen en veranderen onderweg, van India naar Japan.'], answer:3, chapter:4, explanation:'De tekst laat zien dat verhalen niet stilstaan: ze worden doorverteld en veranderd, ook al weten we niet zeker of Hanuman de voorvader van Sun Wukong is.' },
  ],
  written: [
    { q:'Noem in de vierde alinea twee dingen die Toriyama uit *Reis naar het Westen* overnam en één ding dat hij er zelf aan toevoegde.', label:'TEKSTBEGRIP & ANALYSE', chapter:3, model:'Toriyama nam de apenheld over (Son Goku is Sun Wukong) en gaf hem een apenstaart. Ook neemt Bulma grofweg de plaats in van de monnik Tang Sanzang, en zijn ze samen onderweg. Zelf voegde Toriyama kungfu toe, naar het voorbeeld van films van Bruce Lee en Jackie Chan.' },
    { q:'Hanuman en Sun Wukong lijken op elkaar. Noem twee overeenkomsten en leg uit waarom onderzoekers toch niet zeker weten of Sun Wukong op Hanuman is gebaseerd.', label:'TEKSTBEGRIP & ANALYSE', chapter:0, model:'Beide helden zijn apen en razendsnel, en ze kunnen van gedaante veranderen. Toch weten onderzoekers het niet zeker, want Hu Shih dacht dat de schrijver door Hanuman geïnspireerd was, maar Lu Xun wees op een oudere Chinese apengeest, Wuzhiqi. Bovendien zou het *Ramayana* pas in de twintigste eeuw in het Chinees zijn vertaald.' },
  ],
  quiz: { mcEyebrow: 'JOUW VERHALENKENNIS', mcHeading: 'Tijd voor de quiz, Alex.' },
  completion: {
    heading: ['Goed gedaan,', '*verhalenreiziger Alex.*'],
    text: 'Jij weet nu hoe één apenheld door India, China en Japan reisde, en hoe verhalen worden doorverteld en veranderd. Misschien neem jij ze ooit zelf mee naar een nieuw land. Deze perzik is voor jou!',
    tag: 'VOOR ALEX · VAN PAPA JEREMY ♡',
  },
  art,
  animate,
};
