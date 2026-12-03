import { NaplesZone } from './monuments';

export type FoodCategory =
  | 'Pizzeria Storica'
  | 'Trattoria Verace'
  | 'Street Food & Friggitoria'
  | 'Pasticceria & Caffè';

export type PriceRange = '€' | '€€' | '€€€';

export type FoodArchetype = 'pizza' | 'trattoria' | 'streetfood' | 'pastry';

export interface FoodSpot {
  id: string;
  order: number;
  name: string;
  category: FoodCategory;
  zone: NaplesZone;
  address: string;
  signatureDish: string;
  priceRange: PriceRange;
  practicalTip: string;
  audioText: string;
  imageKeyword: string;
  archetype: FoodArchetype;
}

export const FOOD_CATEGORIES: FoodCategory[] = [
  'Pizzeria Storica',
  'Trattoria Verace',
  'Street Food & Friggitoria',
  'Pasticceria & Caffè',
];

export const FOOD_SPOTS: FoodSpot[] = [
  {
    id: 'da-michele',
    order: 1,
    name: "L'Antica Pizzeria Da Michele",
    category: 'Pizzeria Storica',
    zone: 'Centro Antico e Spaccanapoli',
    address: 'Centro Storico · Via Cesare Sersale 1',
    signatureDish: 'Pizza Margherita doppia mozzarella e Marinara',
    priceRange: '€',
    practicalTip:
      'Ritirate il biglietto numerato all’ingresso e presentatevi prima delle 11:45 oppure dopo le 15:30 per ridurre l’attesa.',
    audioText:
      'Fondata nel 1870 dalla famiglia Condurro e trasferita in via Cesare Sersale nel 1930, Da Michele è considerata il tempio sacro della pizza napoletana essenziale. Qui i tavoli di marmo convivono con il profumo continuo del forno a legna e la regola non scritta è la purezza assoluta: sul menu trovate soltanto Marinara e Margherita, grandi a ruota di carro e condite con pomodoro San Marzano, fior di latte d’Agerola e olio extravergine. Un rito veloce, popolare e indimenticabile nel cuore della città antica.',
    imageKeyword: 'Neapolitan pizza Margherita wood fired oven',
    archetype: 'pizza',
  },
  {
    id: 'sorbillo-tribunali',
    order: 2,
    name: 'Gino e Totò Sorbillo',
    category: 'Pizzeria Storica',
    zone: 'Centro Antico e Spaccanapoli',
    address: 'Centro Storico · Via dei Tribunali 32',
    signatureDish: 'Margherita con bufala e Antica Margherita',
    priceRange: '€',
    practicalTip:
      'Segnate il vostro nome nella lista all’esterno e approfittate dell’attesa per passeggiare lungo Via dei Tribunali o San Gregorio Armeno.',
    audioText:
      'Nel tratto più vivace di Via dei Tribunali si affaccia la storica pizzeria della famiglia Sorbillo, attiva dal 1935 e divenuta celebre in tutto il mondo grazie a Gino Sorbillo. Il segreto della casa è l’impasto leggero preparato con farine biologiche e lunga lievitazione, steso sottile e coronato da un cornicione soffice e alveolato. Tra il brusio allegro della sala e le foto storiche alle pareti, la Margherita con mozzarella di bufala campana e basilico fresco racconta tutta l’anima generosa dei decumani.',
    imageKeyword: 'Via dei Tribunali Naples pizza',
    archetype: 'pizza',
  },
  {
    id: 'di-matteo',
    order: 3,
    name: 'Pizzeria e Friggitoria Di Matteo',
    category: 'Street Food & Friggitoria',
    zone: 'Centro Antico e Spaccanapoli',
    address: 'Centro Storico · Via dei Tribunali 94',
    signatureDish: 'Frittatina di bucatini e Pizza a portafoglio',
    priceRange: '€',
    practicalTip:
      'Per uno spuntino al volo senza attendere il tavolo, fermatevi direttamente al bancone su strada con frittatine appena scolate.',
    audioText:
      'Dal 1936 il banco esterno di Di Matteo è una tappa obbligata per chi attraversa Via dei Tribunali. Prima ancora di salire nelle sale interne, i passanti vengono conquistati dal profumo irresistibile della friggitoria affacciata sul vicolo. Il vero capolavoro da gustare camminando è la frittatina di pasta, un medaglione dorato e croccante fuori che racchiude bucatini cremosi con besciamella, piselli e carne macinata, accanto alla classica pizza a portafoglio piegata in quattro e avvolta nella carta paglia.',
    imageKeyword: 'Frittatina di pasta Naples street food',
    archetype: 'streetfood',
  },
  {
    id: 'scaturchio-san-domenico',
    order: 4,
    name: 'Pasticceria Scaturchio',
    category: 'Pasticceria & Caffè',
    zone: 'Centro Antico e Spaccanapoli',
    address: 'Centro Storico · Piazza San Domenico Maggiore 19',
    signatureDish: 'Ministeriale di cioccolato e Sfogliatella riccia',
    priceRange: '€',
    practicalTip:
      'Chiedete al banco la sfogliatella riccia ancora tiepida oppure portate via un Ministeriale incartato come ricordo di viaggio.',
    audioText:
      'Affacciata dal 1905 sull’elegante Piazza San Domenico Maggiore, la storica pasticceria Scaturchio è uno dei salotti dolciari più amati della città. Oltre al soffice babà inzuppato al rum e alle sfogliatelle ricce dalle mille sfoglie croccanti ripiene di ricotta profumata agli agrumi, qui nacque negli anni Venti il celebre Ministeriale: un medaglione di cioccolato fondente dal ripieno cremoso al liquore creato dai fratelli Scaturchio per conquistare una diva dell’epoca e divenuto dolce simbolo della casa.',
    imageKeyword: 'Sfogliatella Napoletana pastry',
    archetype: 'pastry',
  },
  {
    id: 'zia-esterina-toledo',
    order: 5,
    name: 'Antica Pizza Fritta da Zia Esterina Sorbillo',
    category: 'Street Food & Friggitoria',
    zone: 'Piazza del Plebiscito e Toledo',
    address: 'Piazza Trieste e Trento · Piazzetta Nilo / Via Toledo',
    signatureDish: 'Pizza fritta classica con ricotta, cicoli e pepe',
    priceRange: '€',
    practicalTip:
      'Ideale per una pausa veloce mentre passeggiate tra Piazza del Plebiscito e Via Toledo: scegliete il ripieno al banco e mangiatela calda.',
    audioText:
      'Dedicata alla memoria di Zia Esterina, che negli anni Quaranta friggeva nei vicoli per sostenere la famiglia, questa bottega celebra uno dei cibi di strada più antichi di Napoli: la pizza fritta. Due dischi di pasta morbida racchiudono ricotta di bufala, cicoli napoletani, provola affumicata, pomodoro e una generosa macinata di pepe nero, prima di tuffarsi nell’olio bollente per pochi istanti. Il risultato è una nuvola asciutta, dorata e fragrante, perfetta da stringere tra le mani durante la passeggiata verso il Teatro San Carlo.',
    imageKeyword: 'Pizza fritta Napoletana street food',
    archetype: 'streetfood',
  },
  {
    id: 'da-nennella',
    order: 6,
    name: 'Trattoria Da Nennella',
    category: 'Trattoria Verace',
    zone: 'Piazza del Plebiscito e Toledo',
    address: 'Quartieri Spagnoli · Piazza Carità 22',
    signatureDish: 'Pasta e patate con provola e Scamorza affumicata',
    priceRange: '€',
    practicalTip:
      'Aspettatevi un clima festoso, battute scherzose dei camerieri e musica dal vivo: meglio arrivare attorno alle 12:15 a pranzo.',
    audioText:
      'Entrare da Nennella, storica trattoria nata nel cuore dei Quartieri Spagnoli nel 1949, significa assistere a un vero spettacolo di teatro popolare napoletano oltre che sedersi a tavola. Tra canti improvvisati, cori collettivi e l’ironia travolgente dei camerieri, in cucina trionfa la tradizione casalinga più verace. Il piatto leggendario da ordinare senza esitazione è la pasta e patate con la provola affumicata, densa, avvolgente e filante, accompagnata da polpette al sugo o peperoni ripieni a prezzi popolari.',
    imageKeyword: 'Pasta e patate con provola Naples',
    archetype: 'trattoria',
  },
  {
    id: 'pintauro-toledo',
    order: 7,
    name: 'Antica Pasticceria Pintauro',
    category: 'Pasticceria & Caffè',
    zone: 'Piazza del Plebiscito e Toledo',
    address: 'Via Toledo 275 · Tra Piazza Trieste e Trento e Carità',
    signatureDish: 'Sfogliatella riccia e frolla della tradizione',
    priceRange: '€',
    practicalTip:
      'È un piccolo banco storico per l’asporto: assaggiate sia la riccia croccante che la frolla morbida appena sfornate.',
    audioText:
      'Nel cuore di Via Toledo sorge un indirizzo leggendario per la pasticceria partenopea: Pintauro. Fu proprio Pasquale Pintauro, all’inizio dell’Ottocento, a trasformare l’antica ricetta conventuale della Santarosa nella sfogliatella napoletana moderna così come la conosciamo oggi. Il profumo di semolino, ricotta fresca, cannella e scorzette d’arancia candita accoglie i passanti direttamente sul marciapiede. Che preferiate l’involucro croccante a conchiglia della riccia o la carezza burrosa della frolla, ogni morso racchiude due secoli di storia dolce.',
    imageKeyword: 'Sfogliatella riccia e frolla Naples',
    archetype: 'pastry',
  },
  {
    id: 'gran-caffe-gambrinus',
    order: 8,
    name: 'Gran Caffè Gambrinus',
    category: 'Pasticceria & Caffè',
    zone: 'Piazza del Plebiscito e Toledo',
    address: 'Piazza Trieste e Trento · Via Chiaia 1',
    signatureDish: 'Caffè alla nocciola, Babà e Torta Caprese',
    priceRange: '€€',
    practicalTip:
      'Prendete un caffè veloce al banco per vivere l’atmosfera Liberty storica spendendo poco, oppure sedetevi ai tavolini con vista su Piazza Plebiscito.',
    audioText:
      'Inaugurato nel 1860 e frequentato da Gabriele D’Annunzio, Matilde Serao, Oscar Wilde ed Ernest Hemingway, il Gran Caffè Gambrinus è il salotto letterario più elegante di Napoli. Sotto stucchi dorati, lampadari in cristallo e affreschi della Belle Époque, il rito del caffè raggiunge qui la sua espressione più scenografica. Oltre all’espresso bollente e ristretto servito rigorosamente dopo un sorso d’acqua fresca, provate il celebre caffè alla nocciola dalla crema vellutata o un babà lucido al rum ammirando il Teatro San Carlo.',
    imageKeyword: 'Gran Caffe Gambrinus Naples',
    archetype: 'pastry',
  },
  {
    id: 'pescheria-azzurra-pignasecca',
    order: 9,
    name: 'Pescheria Azzurra · Mercato della Pignasecca',
    category: 'Street Food & Friggitoria',
    zone: 'Piazza del Plebiscito e Toledo',
    address: 'Montesanto · Via Portamedina 4 alla Pignasecca',
    signatureDish: 'Cuoppo di alici, calamari e gamberetti fritti',
    priceRange: '€',
    practicalTip:
      'Perfetto per un pranzo informale tra le bancarelle del mercato più antico di Napoli, aperto soprattutto nelle ore diurne.',
    audioText:
      'Immergersi nel mercato della Pignasecca significa toccare con mano il cuore verace e colorato della spesa napoletana. Tra banchi di frutta, trippa e pescherie storiche, la Pescheria Azzurra unisce la vendita del pesce fresco a una gettonatissima friggitoria su strada. Da non perdere il cuoppo di mare: un cono di carta assorbente colmo di alici dorate, anelli di calamari, gamberetti e baccalà fritti espressi, croccantissimi e profumati di limone della Costiera, da gustare passeggiando tra le voci del mercato.',
    imageKeyword: 'Cuoppo di pesce fritto Naples Pignasecca',
    archetype: 'streetfood',
  },
  {
    id: 'concettina-tre-santi',
    order: 10,
    name: 'Pizzeria Concettina ai Tre Santi',
    category: 'Pizzeria Storica',
    zone: 'Museo Archeologico, Sanità e Capodimonte',
    address: 'Rione Sanità · Via Arena della Sanità 7 bis',
    signatureDish: 'Pizza San Gennaro e Montanara fritta e al forno',
    priceRange: '€€',
    practicalTip:
      'Conviene prenotare in anticipo oppure arrivare all’apertura serale per esplorare poi a piedi le piazze barocche della Sanità.',
    audioText:
      'Nel cuore vibrante del Rione Sanità, la pizzeria fondata dalla famiglia Oliva nel 1951 è oggi guidata da Ciro Oliva, simbolo di una nuova generazione che unisce radici popolari e alta ricerca gastronomica. L’ambiente moderno dialoga con la tradizione del quartiere in un racconto continuo tra memoria e innovazione. Da provare assolutamente la montanara croccante ripassata al forno e le pizze dedicate alle eccellenze campane con pomodorini del piennolo, alici di Cetara e provolone del Monaco.',
    imageKeyword: 'Gourmet Neapolitan pizza Sanita Naples',
    archetype: 'pizza',
  },
  {
    id: 'pasticceria-poppella',
    order: 11,
    name: 'Pasticceria Poppella',
    category: 'Pasticceria & Caffè',
    zone: 'Museo Archeologico, Sanità e Capodimonte',
    address: 'Rione Sanità · Via Arena alla Sanità 29',
    signatureDish: 'Fiocco di Neve classico e al pistacchio',
    priceRange: '€',
    practicalTip:
      'Ideale per una merenda dolce lungo la passeggiata verso le catacombe o di ritorno dal Museo Archeologico Nazionale.',
    audioText:
      'A pochi passi da Santa Maria della Sanità, l’insegna azzurra di Poppella richiama ogni giorno golosi da tutta la città grazie a un dolce diventato in pochi anni un fenomeno contemporaneo: il Fiocco di Neve. Nato dalla creatività di Ciro Scognamillo nel laboratorio di famiglia attivo dal 1920, è una soffice brioche lievitata farcita con una crema leggerissima di ricotta di pecora, latte fresco e panna. Morbido e delicato come una nuvola, si scioglie in bocca regalando una pausa leggera e irresistibile.',
    imageKeyword: 'Fiocco di Neve Poppella Naples pastry',
    archetype: 'pastry',
  },
  {
    id: 'starita-materdei',
    order: 12,
    name: 'Pizzeria Starita a Materdei',
    category: 'Pizzeria Storica',
    zone: 'Museo Archeologico, Sanità e Capodimonte',
    address: 'Materdei · Via Materdei 27',
    signatureDish: 'Angioletti fritti e Pizza Montanara Starita',
    priceRange: '€',
    practicalTip:
      'Raggiungibile comodamente a piedi salendo dal Museo Archeologico; arrivate presto a pranzo o a cena perché non sempre accetta prenotazioni.',
    audioText:
      'Attiva dal 1901 e immortalata persino da Sophia Loren nel film L’oro di Napoli di Vittorio De Sica, Starita a Materdei è una delle cattedrali più autentiche della pizza partenopea. Oltre alla celebre Montanara cotta prima nell’olio bollente e poi rifinita al forno a legna con ragù napoletano e scaglie di pecorino, il locale è famoso per i suoi angioletti: straccetti di pasta di pizza fritti e serviti sia salati con rucola e pomodorini, sia dolci ricoperti di crema alla nocciola.',
    imageKeyword: 'Pizza Montanara Starita Naples',
    archetype: 'pizza',
  },
  {
    id: 'mimi-alla-ferrovia',
    order: 13,
    name: 'Mimì alla Ferrovia',
    category: 'Trattoria Verace',
    zone: 'Museo Archeologico, Sanità e Capodimonte',
    address: 'Via Alfonso d’Aragona 19 · Zona Porta Nolana e Foria',
    signatureDish: 'Peperone imbottito e Ziti alla Genovese',
    priceRange: '€€€',
    practicalTip:
      'Prenotate il tavolo con anticipo e chiedete al personale i piatti del giorno preparati con il pescato fresco del mercato di Porta Nolana.',
    audioText:
      'Aperto dal 1943 e frequentato da generazioni di attori, scrittori e viaggiatori illustri, Mimì alla Ferrovia custodisce l’eleganza sobria della grande cucina borghese e popolare napoletana. Tra tovaglie candide e servizio impeccabile, sfilano ricette che richiedono ore di paziente preparazione: il celebre peperone mbuttunato ripieno di carne, capperi e olive, la ricciola alla brace e gli ziti spezzati conditi con la vera Genovese, un sugo dorato di cipolle cotte lentissimamente con carne di manzo.',
    imageKeyword: 'Ziti alla Genovese Neapolitan pasta',
    archetype: 'trattoria',
  },
  {
    id: '50-kalo-mergellina',
    order: 14,
    name: '50 Kalò di Ciro Salvo',
    category: 'Pizzeria Storica',
    zone: 'Lungomare, Chiaia e Posillipo',
    address: 'Mergellina · Piazza Sannazaro 201c',
    signatureDish: 'Pizza 50 Kalò con pomodorini, olive e capperi',
    priceRange: '€€',
    practicalTip:
      'A due passi dal lungomare e dal Parco Vergiliano: ottima tappa serale dopo una passeggiata fino a Mergellina.',
    audioText:
      'Affacciata sull’ampia Piazza Sannazaro a pochi metri dal porticciolo di Mergellina, 50 Kalò porta nel nome l’antico gergo dei pizzaioli napoletani che significa buon impasto. Ciro Salvo, maestro di terza generazione, ha rivoluzionato la pizza contemporanea lavorando su idratazioni altissime e farine selezionate per ottenere un disco incredibilmente scioglievole e digeribile. Accompagnate la pizza con un calice di vino campano e con la croccante frittatina di bucatini alla napoletana.',
    imageKeyword: 'Piazza Sannazaro Mergellina pizza Naples',
    archetype: 'pizza',
  },
  {
    id: 'zi-teresa-borgo-marinari',
    order: 15,
    name: 'Ristorante Zi Teresa al Borgo Marinari',
    category: 'Trattoria Verace',
    zone: 'Lungomare, Chiaia e Posillipo',
    address: 'Borgo Marinari · Piazzetta Marinari 1 sotto Castel dell’Ovo',
    signatureDish: 'Spaghetti alle vongole veraci e Pesce all’acqua pazza',
    priceRange: '€€€',
    practicalTip:
      'Scegliete un tavolo all’aperto al tramonto per cenare letteralmente sull’acqua di fronte alle barche e alle mura di tufo del castello.',
    audioText:
      'Sotto le possenti mura tufacee di Castel dell’Ovo, nel suggestivo Borgo Marinari, Zi Teresa accoglie dal 1890 viaggiatori in cerca dei sapori più autentici del mare partenopeo. Qui le barche dei pescatori ormeggiano a pochi passi dai tavoli e il protagonista assoluto della tavola è il pescato del Golfo. Imperdibili gli spaghetti alle vongole veraci mantecati con olio, aglio e prezzemolo fresco, oppure il pesce bianco cucinato all’acqua pazza con pomodorini datterini e profumo di mare.',
    imageKeyword: 'Spaghetti alle vongole Borgo Marinari Naples',
    archetype: 'trattoria',
  },
  {
    id: 'osteria-della-mattonella',
    order: 16,
    name: 'Osteria della Mattonella',
    category: 'Trattoria Verace',
    zone: 'Lungomare, Chiaia e Posillipo',
    address: 'Chiaia · Via Giovanni Nicotera 13',
    signatureDish: 'Pasta alla Genovese e Polpette al ragù napoletano',
    priceRange: '€€',
    practicalTip:
      'Locale intimo dalle splendide maioliche settecentesche alle pareti: prenotate con qualche giorno d’anticipo, soprattutto nel fine settimana.',
    audioText:
      'Nascosta tra le stradine eleganti che collegano Piazza del Plebiscito al quartiere Chiaia, l’Osteria della Mattonella deve il suo nome alle preziose riggiole napoletane settecentesche dipinte a mano che rivestono le pareti della sala. In questa cornice intima e familiare, la cucina celebra i piatti della domenica partenopea: dalla Genovese cotta per ore a fuoco dolce fino al ragù lento che accompagna le polpette della casa e la parmigiana di melanzane.',
    imageKeyword: 'Neapolitan ragu meatballs trattoria',
    archetype: 'trattoria',
  },
  {
    id: 'gorizia-1916-vomero',
    order: 17,
    name: 'Pizzeria e Trattoria Gorizia 1916',
    category: 'Pizzeria Storica',
    zone: 'Vomero e Camaldoli',
    address: 'Vomero · Via Gianlorenzo Bernini 29',
    signatureDish: 'Pizza alla Vomero e Ziti al ragù della casa',
    priceRange: '€€',
    practicalTip:
      'Comodissima a due passi da Piazza Vanvitelli e dalle scale mobili per Castel Sant’Elmo; ideale sia per pizza che per cucina tradizionale.',
    audioText:
      'Nel cuore elegante del Vomero, a pochi passi da Piazza Vanvitelli e dalla Villa Floridiana, Gorizia 1916 è un punto di riferimento storico per chi sale sulla collina napoletana da oltre un secolo. Nata durante la Prima Guerra Mondiale dall’intuito della famiglia Grasso, unisce con disinvoltura l’arte del forno a legna ai primi piatti della tradizione cittadina. Qui potete gustare una classica Margherita o una pizza ripiena con scarole, olive e capperi prima o dopo la salita a San Martino.',
    imageKeyword: 'Vomero Naples classic pizza',
    archetype: 'pizza',
  },
  {
    id: 'pasticceria-bellavia-vomero',
    order: 18,
    name: 'Antica Pasticceria Vincenzo Bellavia',
    category: 'Pasticceria & Caffè',
    zone: 'Vomero e Camaldoli',
    address: 'Vomero · Via Onofrio Fragnito / Piazza degli Artisti',
    signatureDish: 'Pastiera napoletana e Babà mignon',
    priceRange: '€',
    practicalTip:
      'Tappa perfetta per la colazione o una pausa dolce prima di visitare la Certosa di San Martino o l’Eremo dei Camaldoli.',
    audioText:
      'Attiva a Napoli dal 1925 quando il maestro pasticciere Vincenzo Bellavia portò dalla Sicilia l’incontro tra l’arte dei cannoli e la tradizione partenopea, questa storica pasticceria è amatissima dagli abitanti della collina vomerese. Oltre ai celebri babà e alle sfogliatelle croccanti, qui la regina indiscussa è la pastiera napoletana preparata tutto l’anno con grano cotto, ricotta profumata ai fiori d’arancio, canditi e pasta frolla dorata, perfetta insieme a un espresso napoletano bollente.',
    imageKeyword: 'Pastiera Napoletana traditional cake',
    archetype: 'pastry',
  },
];
