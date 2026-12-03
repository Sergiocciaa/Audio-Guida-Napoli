export type NaplesZone =
  | 'Centro Antico e Spaccanapoli'
  | 'Piazza del Plebiscito e Toledo'
  | 'Museo Archeologico, Sanità e Capodimonte'
  | 'Lungomare, Chiaia e Posillipo'
  | 'Vomero e Camaldoli';

export type MonumentArchetype =
  | 'church'
  | 'castle'
  | 'palace'
  | 'museum'
  | 'square'
  | 'underground'
  | 'seafront'
  | 'park';

export interface LiteraryQuote {
  text: string;
  author: string;
}

export interface Monument {
  id: string;
  order: number;
  name: string;
  zone: NaplesZone;
  subLocation: string;
  era: string;
  keyFigures: string;
  visualDescription: string;
  highlights: string[];
  culturalCuriosity: string;
  literaryQuote?: LiteraryQuote;
  audioText: string;
  imageKeyword: string;
  archetype: MonumentArchetype;
}

export const NAPLES_ZONES: NaplesZone[] = [
  'Centro Antico e Spaccanapoli',
  'Piazza del Plebiscito e Toledo',
  'Museo Archeologico, Sanità e Capodimonte',
  'Lungomare, Chiaia e Posillipo',
  'Vomero e Camaldoli',
];

export const MONUMENTS: Monument[] = [
  {
    id: 'gesu-nuovo',
    order: 1,
    name: 'Piazza e Chiesa del Gesù Nuovo',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Piazza del Gesù Nuovo',
    era: 'XV – XVIII secolo · Rinascimento e Barocco',
    keyFigures: 'Famiglia Sanseverino, Francesco Solimena, Luca Giordano, Massimo Stanzione',
    visualDescription:
      'La facciata in bugnato a punte di diamante di Palazzo Sanseverino fronteggia la scenografica Guglia dell’Immacolata.',
    highlights: [
      'Facciata quattrocentesca in piperno a punte di diamante dell’antico Palazzo Sanseverino',
      'Guglia barocca dell’Immacolata eretta nel 1747 al centro della piazza',
      'Cicli pittorici di Francesco Solimena, Luca Giordano e Massimo Stanzione',
    ],
    culturalCuriosity:
      'Sulle pietre piramidali della facciata sono incisi misteriosi segni in alfabeto aramaico: secondo una tradizione musicale studiata di recente, le note associate ai simboli formerebbero una vera partitura polifonica cinquecentesca.',
    audioText:
      'Benvenuti in Piazza del Gesù Nuovo, la vera porta d’ingresso nel ventre antico di Napoli, disegnato ancora oggi sull’antico impianto greco-romano fatto di decumani e cardini. Al centro della piazza svetta la spettacolare Guglia dell’Immacolata, eretta nel 1747, mentre davanti a voi si impone una facciata davvero inconfondibile, interamente rivestita in bugnato di pietra scura a punte di diamante. Prima di diventare una chiesa gesuita alla fine del Cinquecento, infatti, questo edificio era la sontuosa reggia quattrocentesca dei principi Sanseverino di Salerno. Varcando la soglia, il rigore severo della pietra esterna lascia spazio a un sorprendente trionfo del barocco napoletano: marmi policromi, intarsi preziosi, stucchi dorati e grandi affreschi firmati da maestri come Francesco Solimena, Luca Giordano e Massimo Stanzione vi avvolgeranno in un’atmosfera solenne e teatrale.',
    imageKeyword: 'Chiesa del Gesu Nuovo Naples',
    archetype: 'church',
  },
  {
    id: 'santa-chiara',
    order: 2,
    name: 'Chiesa e Chiostro di Santa Chiara',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Via Santa Chiara',
    era: 'XIV – XVIII secolo · Gotico provenzale e Barocco',
    keyFigures: 'Roberto d’Angiò, Domenico Antonio Vaccaro, Donato e Giuseppe Massa',
    visualDescription:
      'L’austera basilica gotica angioina custodisce un celebre chiostro silenzioso rivestito di maioliche dipinte a mano.',
    highlights: [
      'Chiostro delle Clarisse con 64 pilastri ottagonali maiolicati dai riggiolari Massa',
      'Monumenti sepolcrali trecenteschi della dinastia reale angioina',
      'Basilica gotica restaurata nelle sue linee essenziali dopo i bombardamenti del 1943',
    ],
    culturalCuriosity:
      'Nel Settecento i maestri riggiolari napoletani trasformarono il giardino conventuale delle clarisse in un’oasi mediterranea: tra pergolati di glicini e agrumi, le mattonelle in ceramica gialla, verde e blu raffigurano scene di vita quotidiana, vendemmie e paesaggi marini.',
    audioText:
      'A due passi da Piazza del Gesù sorge l’austero complesso monumentale di Santa Chiara, voluto nel 1310 dal re Roberto d’Angiò e dalla regina Sancia di Maiorca in sobrio stile gotico provenzale. Dopo i gravi bombardamenti dell’agosto 1943 che distrussero le ricche decorazioni barocche settecentesche, la basilica è stata restituita alle sue linee essenziali e slanciate, custodendo al suo interno i monumenti sepolcrali della famiglia reale angioina scolpiti da maestri toscani come Tino di Camaino. Ma la vera meraviglia vi attende entrando nel celebre Chiostro delle Clarisse, riprogettato nel Settecento da Domenico Antonio Vaccaro. Qui il brusio di Napoli svanisce all’improvviso tra profumi di glicini, narcisi e agrumi: le colonne ottagonali e i lunghi sedili sono interamente rivestiti da vivaci maioliche gialle, verdi e blu, dipinte dai riggiolari napoletani Donato e Giuseppe Massa con scene agresti e mitologiche.',
    imageKeyword: 'Cloister of Santa Chiara Naples',
    archetype: 'church',
  },
  {
    id: 'san-domenico-maggiore',
    order: 3,
    name: 'Piazza San Domenico Maggiore e Palazzo Filomarino',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Piazza San Domenico Maggiore',
    era: 'XIII – XVIII secolo · Gotico, Aragonese e Barocco',
    keyFigures: 'Alfonso d’Aragona, Benedetto Croce, Cosimo Fanzago, Domenico Antonio Vaccaro',
    visualDescription:
      'Un salotto urbano d’età aragonese incorniciato dalla guglia barocca, da palazzi nobiliari e dalla basilica gotica.',
    highlights: [
      'Basilica di San Domenico con le arche funebri della corte aragonese',
      'Palazzo Filomarino della Rocca, dimora di Benedetto Croce e Istituto di Studi Storici',
      'Guglia di San Domenico e palazzi nobiliari Corigliano e Sansevero',
    ],
    culturalCuriosity:
      'Proprio su questa piazza si affaccia la storica pasticceria Scaturchio, celebre insieme a Pintauro per la tradizione della sfogliatella riccia e frolla, inventata nel Settecento, oltre al babà al rum e alla pastiera di origine angioina.',
    audioText:
      'Proseguendo lungo via Benedetto Croce si incontra prima il trecentesco Palazzo Filomarino della Rocca, dove visse il filosofo Benedetto Croce e dove ancora oggi ha sede l’Istituto Italiano per gli Studi Storici con la sua ricchissima biblioteca. Subito dopo lo sguardo si apre su Piazza San Domenico Maggiore, uno degli interventi urbanistici più notevoli dell’età aragonese. Qui convivono con naturalezza epoche e stili diversi: la basilica duecentesca di San Domenico, che fu chiesa ufficiale della dinastia aragonese e ne conserva le arche funebri, la slanciata guglia seicentesca progettata da Cosimo Fanzago e le eleganti facciate settecentesche di Palazzo Corigliano, sede universitaria, e di Palazzo Sansevero. Concedetevi anche una sosta golosa nelle storiche pasticcerie della piazza per assaggiare una sfogliatella calda, un babà soffice imbevuto di rum o un autentico caffè napoletano.',
    imageKeyword: 'Piazza San Domenico Maggiore Naples',
    archetype: 'square',
  },
  {
    id: 'cappella-sansevero',
    order: 4,
    name: 'Cappella Sansevero e il Cristo Velato',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Vico San Domenico',
    era: 'XVIII secolo · Tardobarocco ed Esoterismo Illuminista',
    keyFigures: 'Raimondo di Sangro, Giuseppe Sanmartino, Antonio Corradini, Francesco Queirolo',
    visualDescription:
      'Scrigno barocco celebre nel mondo per il virtuosismo marmoreo del Cristo Velato e per le misteriose macchine anatomiche.',
    highlights: [
      'Il Cristo Velato (1753), scolpito da Giuseppe Sanmartino in un unico blocco di marmo',
      'Le statue della Pudicizia e del Disinganno con la rete scolpita nel marmo',
      'Le Macchine Anatomiche nei sotterranei, attribuite agli esperimenti del principe',
    ],
    culturalCuriosity:
      'Il principe Raimondo di Sangro fu scienziato, inventore e mecenate illuminista: le sue ricerche su colori indelebili, tessuti impermeabili e anatomia alimentarono nella Napoli popolare la fama leggendaria di mago e negromante.',
    audioText:
      'Nascosta in una stretta viuzza laterale di vico San Domenico, la piccola Cappella Sansevero racchiude uno dei tesori scultorei più emozionanti al mondo. Al centro della navata barocca riposa il Cristo Velato, capolavoro assoluto scolpito nel 1753 dal giovane artista napoletano Giuseppe Sanmartino. Il trattamento virtuosistico del marmo e i giochi di luce creano l’illusione perfetta di un sudario leggero e trasparente adagiato sul corpo esanime, lasciando senza fiato chiunque vi si avvicini. Intorno si ammirano statue allegoriche straordinarie come la Pudicizia velata e il Disinganno, scolpito con una rete di marmo staccata dal blocco, mentre nei sotterranei sono esposte le celebri macchine anatomiche: due scheletri con l’intero sistema circolatorio cristallizzato, frutto degli studi di Raimondo di Sangro, settimo principe di Sansevero.',
    imageKeyword: 'Cappella Sansevero Naples Veiled Christ',
    archetype: 'museum',
  },
  {
    id: 'spaccanapoli-nilo',
    order: 5,
    name: 'Via San Biagio dei Librai e Piazzetta Nilo',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Via San Biagio dei Librai',
    era: 'Età ellenistica – XVII secolo · Stratificazione urbana',
    keyFigures: 'Donatello, Michelozzo, Belisario Corenzio, Battistello Caracciolo',
    visualDescription:
      'Il decumano inferiore tra botteghe storiche, la statua ellenistica del Corpo di Napoli e capolavori rinascimentali.',
    highlights: [
      'Statua ellenistica del dio Nilo, detta affettuosamente Corpo di Napoli',
      'Sepolcro del cardinale Rinaldo Brancaccio di Donatello e Michelozzo in Sant’Angelo a Nilo',
      'Cappella del Monte di Pietà in Palazzo Carafa e lo storico Ospedale delle Bambole',
    ],
    culturalCuriosity:
      'Al numero 81 di via San Biagio dei Librai resiste dalla fine dell’Ottocento l’Ospedale delle Bambole della famiglia Grassi, una bottega-laboratorio unica dove da tre generazioni si restaurano bambole antiche e giocattoli d’epoca.',
    literaryQuote: {
      text: 'Andare alla ricerca del palazzo dove una lapide assicura che vi nacque San Gennaro e dove il portiere risponde modestamente: “Accussì dicono”.',
      author: 'Giovanni Ansaldo, 1961',
    },
    audioText:
      'Eccoci lungo via San Biagio dei Librai, l’arteria più famosa del decumano inferiore, chiamata da tutti Spaccanapoli perché taglia idealmente in due la città antica con una linea retta visibile anche dall’alto. Camminando tra botteghe artigiane, antiquari, arredi sacri e il celebre e curioso Ospedale delle Bambole al numero 81, nato alla fine dell’Ottocento, raggiungerete al numero 114 la Cappella del Monte di Pietà, gioiello del tardo manierismo inserito in Palazzo Carafa e affrescato da Belisario Corenzio e Battistello Caracciolo. Poco più indietro, in Piazzetta Nilo, incontrerete la grande statua ellenistica del dio Nilo, eretta dagli antichi mercanti alessandrini e ribattezzata con affetto dai napoletani Corpo di Napoli. Accanto alla statua sorge la chiesa di Sant’Angelo a Nilo, che custodisce il bellissimo sepolcro rinascimentale del cardinale Rinaldo Brancaccio, scolpito a Pisa da Donatello e Michelozzo e inviato a Napoli via mare nel Quattrocento.',
    imageKeyword: 'Spaccanapoli Naples street',
    archetype: 'square',
  },
  {
    id: 'san-gregorio-armeno',
    order: 6,
    name: 'Via San Gregorio Armeno',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Via San Gregorio Armeno',
    era: 'VIII – XVIII secolo · Artigianato presepiale e Barocco',
    keyFigures: 'Maestri presepiali napoletani, Luca Giordano, Fracanzano',
    visualDescription:
      'La pittoresca strada dei maestri presepiali, dominata dal campanile pensile e dal chiostro profumato d’agrumi.',
    highlights: [
      'Botteghe storiche dei pastori in terracotta e dei presepi artigianali napoletani',
      'Campanile pensile della chiesa che sovrasta la strada con un arco scenografico',
      'Chiostro del complesso conventuale tra giardini, fontane barocche e agrumeti',
    ],
    culturalCuriosity:
      'Già in epoca greco-romana lungo questa strada sorgeva un tempio dedicato a Cerere e i fedeli offrivano piccole statuette votive in terracotta: l’odierna arte presepiale di San Gregorio Armeno continua ininterrotta quella tradizione millenaria.',
    audioText:
      'Svoltando lungo uno dei cardini più celebri del centro antico si entra in Via San Gregorio Armeno, il cuore pulsante dell’artigianato napoletano e la via dei presepi conosciuta in tutto il mondo. In ogni stagione, e ancor più nei due mesi che precedono il Natale, la stradina brulica di botteghe dove i maestri modellano a mano pastori in terracotta, scenari in sughero e statuine che affiancano alla Sacra Famiglia i volti ironici dell’attualità. Alzando gli occhi noterete il caratteristico campanile pensile della chiesa omonima che scavalca la strada come un ponte. Se desiderate un momento di quiete, entrate nel complesso conventuale di San Gregorio Armeno: oltre alla sfarzosa navata barocca dal soffitto cassettonato dorato, vi incanterà il chiostro interno immerso tra giardini, orti e alberi di agrumi.',
    imageKeyword: 'San Gregorio Armeno Naples',
    archetype: 'square',
  },
  {
    id: 'piazza-san-gaetano',
    order: 7,
    name: 'Piazza San Gaetano e San Lorenzo Maggiore',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Piazza San Gaetano',
    era: 'V sec. a.C. – XIV secolo · Agorà greca, Foro romano e Gotico',
    keyFigures: 'Giovanni Boccaccio, Carlo I d’Angiò, Simone Martini, Cosimo Fanzago',
    visualDescription:
      'L’antico cuore dell’agorà greca e del foro romano tra le chiese monumentali di San Lorenzo e San Paolo Maggiore.',
    highlights: [
      'Area archeologica del Macellum romano visitabile sotto il chiostro di San Lorenzo',
      'Colonne corinzie del Tempio dei Dioscuri inglobate nella facciata di San Paolo Maggiore',
      'Navata gotica francese di San Lorenzo Maggiore con la cappella absidale',
    ],
    culturalCuriosity:
      'In questa basilica il Sabato Santo del 1336 il giovane Giovanni Boccaccio vide per la prima volta Maria d’Aquino, la donna cantata nei suoi capolavori con il nome poetico di Fiammetta.',
    audioText:
      'All’incrocio tra Via San Gregorio Armeno e Via dei Tribunali ci troviamo in Piazza San Gaetano, esattamente dove batteva il cuore civile e religioso della Neapolis greca e poi romana: qui sorgevano infatti l’agorà e il foro, e le stratificazioni di duemilacinquecento anni sono ancora perfettamente leggibili. Su un lato si affaccia la chiesa di San Paolo Maggiore, costruita tra l’ottavo e il nono secolo direttamente sopra il tempio romano dei Dioscuri, di cui conserva ancora le grandi colonne sulla facciata. Sul lato opposto domina la basilica gotica di San Lorenzo Maggiore, legata anche a una celebre storia letteraria: proprio tra queste navate, nel Sabato Santo del 1336, Giovanni Boccaccio incontrò la sua Fiammetta. Nel chiostro del convento è inoltre possibile scendere negli scavi dell’antico mercato romano perfettamente conservato.',
    imageKeyword: 'San Lorenzo Maggiore Naples',
    archetype: 'church',
  },
  {
    id: 'napoli-sotterranea',
    order: 8,
    name: 'Napoli Sotterranea',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Piazza San Gaetano e Vico Cinquesanti',
    era: 'IV sec. a.C. – XX secolo · Cave di tufo, Acquedotti e Rifugi',
    keyFigures: 'Ingegneri greco-romani di Neapolis, Imperatore Nerone',
    visualDescription:
      'Un labirinto millenario di cunicoli, cisterne greco-romane e rifugi scavati nel tufo giallo a quaranta metri sotto la città.',
    highlights: [
      'Oltre 700 cavità censite per un milione di metri cubi nel sottosuolo cittadino',
      'Antico Teatro greco-romano accessibile dalla botola di un basso in Vico Cinquesanti',
      'Cisterne dell’acquedotto della Bolla e rifugi antiaerei della Seconda Guerra Mondiale',
    ],
    culturalCuriosity:
      'Nel teatro romano nascosto tra le case popolari di Vico Cinquesanti si esibì persino l’imperatore Nerone: secondo le cronache di Tacito e Svetonio, un terremoto scosse l’edificio durante il suo canto senza però fermarne l’esibizione.',
    audioText:
      'Sotto il vociare vivace delle strade di Napoli si estende un’altra città parallela, silenziosa e affascinante: Napoli Sotterranea. Gli speleologi hanno censito negli ultimi decenni circa settecento cavità nel sottosuolo tufaceo, per un volume immenso di un milione di metri cubi. Partendo da Piazza San Gaetano, un percorso di circa due ore vi condurrà indietro nel tempo attraverso cunicoli stretti, antichi acquedotti greco-romani, cisterne illuminate e ambienti che durante i bombardamenti della Seconda Guerra Mondiale salvarono migliaia di cittadini, scesi fino a quaranta metri di profondità anche dai Quartieri Spagnoli. Imperdibile è la visita al teatro greco-romano di Neapolis, raggiungibile attraverso il pittoresco ingresso di un tipico basso napoletano in vico Cinquesanti, dove le gradinate antiche convivono direttamente con le abitazioni moderne.',
    imageKeyword: 'Napoli Sotterranea underground Naples',
    archetype: 'underground',
  },
  {
    id: 'purgatorio-san-pietro',
    order: 9,
    name: 'Santa Maria del Purgatorio ad Arco e San Pietro a Majella',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Via dei Tribunali e Piazza Bellini',
    era: 'XIII – XVIII secolo · Devozione popolare e Conservatorio',
    keyFigures: 'Cosimo Fanzago, Mattia Preti, Vincenzo Bellini, Gaetano Donizetti',
    visualDescription:
      'Devozione popolare tra teschi bronzei, tele seicentesche nello storico Conservatorio e caffè letterari di Piazza Bellini.',
    highlights: [
      'Teschi bronzei di Cosimo Fanzago e ipogeo delle anime pezzentelle al Purgatorio ad Arco',
      'Soffitto di Mattia Preti nella chiesa di San Pietro a Majella',
      'Conservatorio di Musica dal 1826 e mura greche di Piazza Bellini',
    ],
    culturalCuriosity:
      'Il culto napoletano delle anime pezzentelle nasceva dalla pietà popolare verso i defunti anonimi e abbandonati: adottando un teschio nell’ipogeo e pregando per la sua anima, i devoti chiedevano in cambio protezione o numeri fortunati in sogno.',
    audioText:
      'Camminando lungo Via dei Tribunali, l’antico decumano maggiore, lo sguardo viene catturato dalla singolare decorazione della piccola chiesa di Santa Maria del Purgatorio ad Arco. Le sculture in bronzo di teschi e tibie poste davanti alla facciata testimoniano la profonda devozione del popolo napoletano verso le anime in pena del Purgatorio, chiamate con affetto anime pezzentelle perché morte senza parenti che pregassero per loro. Poco più avanti si incontra il complesso celestino di San Pietro a Majella, che dal 1826 ospita uno dei più illustri conservatori di musica d’Italia e custodisce nella chiesa le splendide tele seicentesche di Mattia Preti. A pochi passi si apre infine Piazza Bellini, animatissima soprattutto la sera dai caffè letterari e circondata dai resti delle antiche mura greche della città.',
    imageKeyword: 'Piazza Bellini Naples',
    archetype: 'church',
  },
  {
    id: 'duomo-san-gennaro',
    order: 10,
    name: 'Duomo di Napoli e Tesoro di San Gennaro',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Via Duomo',
    era: 'IV – XVII secolo · Paleocristiano, Gotico angioino e Barocco',
    keyFigures: 'Imperatore Costantino, Roberto d’Angiò, Domenichino, Ribera, Lanfranco, Fanzago',
    visualDescription:
      'La maestosa cattedrale gotica con le colonne di granito antico, il battistero paleocristiano e le ampolle del Santo.',
    highlights: [
      'Cappella del Tesoro di San Gennaro con busti in argento e affreschi seicenteschi',
      'Battistero di San Giovanni in Fonte del IV–V secolo, il più antico d’Occidente',
      'Basilica paleocristiana di Santa Restituta e Museo Civico Filangieri in Via Duomo',
    ],
    culturalCuriosity:
      'Da oltre seicento anni, la prima domenica di maggio, il 19 settembre e il 16 dicembre, i fedeli si raccolgono nel Duomo in attesa della liquefazione del sangue di San Gennaro, rito identitario preceduto da una solenne processione tra i vicoli.',
    literaryQuote: {
      text: 'Il Duomo contiene il sacro e celebre sangue di San Gennaro: lo si conserva in due ampolle in una teca d’argento e tre volte all’anno si scioglie miracolosamente fra il grande entusiasmo del popolo.',
      author: 'Charles Dickens, 1845',
    },
    audioText:
      'All’incrocio tra Via dei Tribunali e Via Duomo si erge la Cattedrale di Napoli, portata a termine nel 1313 per volere di Roberto d’Angiò. L’interno a croce latina e tre navate fonde l’impianto gotico con gli interventi barocchi settecenteschi e custodisce testimonianze straordinarie della cristianità più antica: lungo la navata sinistra si entra nella basilica paleocristiana di Santa Restituta, fondata dall’imperatore Costantino nel quarto secolo, mentre sul lato destro dell’abside si apre il Battistero di San Giovanni in Fonte, il più antico dell’Occidente cristiano, con la cupola decorata da preziosi mosaici. Cuore spirituale della città è però la mirabile Cappella del Tesoro di San Gennaro, decorata dai grandi artisti del Seicento come Domenichino, Ribera e Lanfranco: qui, tra preziosi busti reliquiari d’argento, si custodiscono le due ampolle con il sangue del patrono. Poco più avanti, al numero 288 di Via Duomo, merita una sosta il Museo Civico Filangieri con armi, porcellane e dipinti storici.',
    imageKeyword: 'Naples Cathedral Duomo di Napoli',
    archetype: 'church',
  },
  {
    id: 'madre-pio-monte',
    order: 11,
    name: 'Museo MADRE e Pio Monte della Misericordia',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Via Settembrini e Via dei Tribunali',
    era: 'XVII – XXI secolo · Caravaggismo e Arte Contemporanea',
    keyFigures: 'Caravaggio, Alvaro Siza, Anish Kapoor, Jannis Kounellis, Francesco De Mura',
    visualDescription:
      'Dal dialogo contemporaneo firmato Alvaro Siza a Palazzo Donnaregina fino al capolavoro assoluto di Caravaggio.',
    highlights: [
      'Le Sette Opere di Misericordia di Caravaggio sull’altare del Pio Monte (1607)',
      'Palazzo Donnaregina riprogettato da Alvaro Siza come sede del Museo MADRE',
      'Opere permanenti e site-specific di Kapoor, Kounellis, Sol LeWitt, Serra e Clemente',
    ],
    culturalCuriosity:
      'Caravaggio dipinse le Sette Opere di Misericordia proprio durante il suo intenso soggiorno napoletano, ambientando gli atti caritatevoli cristiani tra gli scorci notturni, le taverne e i vicoli popolari della città seicentesca.',
    audioText:
      'Salendo oltre il Duomo verso via Settembrini si incontra Palazzo Donnaregina, sede del MADRE, il Museo d’Arte Contemporanea Donnaregina firmato dal celebre architetto portoghese Alvaro Siza. Nelle sue sale luminose convivono installazioni site-specific e lavori permanenti di grandi maestri internazionali come Richard Long, Domenico Bianchi, Francesco Clemente, Rebecca Horn, Anish Kapoor, Jannis Kounellis, Giulio Paolini, Sol LeWitt e Richard Serra. Tornando poi su Via dei Tribunali si entra in una delle più antiche istituzioni benefiche della città, il Pio Monte della Misericordia, fondato nel 1601. Nella chiesa a pianta ottagonale, sull’altare maggiore, campeggia la straordinaria tela delle Sette Opere di Misericordia dipinta da Caravaggio, accompagnata dalla ricca quadreria storica formata grazie alle donazioni e al lascito settecentesco di Francesco De Mura.',
    imageKeyword: 'Pio Monte della Misericordia Naples',
    archetype: 'museum',
  },
  {
    id: 'castel-capuano-carbonara',
    order: 12,
    name: 'Castel Capuano, Porta Capuana e San Giovanni a Carbonara',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Piazza Enrico De Nicola e Via Carbonara',
    era: 'XII – XVI secolo · Normanno, Angioino e Rinascimentale',
    keyFigures: 'Guglielmo I il Malo, Giuliano da Maiano, Ladislao di Durazzo',
    visualDescription:
      'Il più antico castello normanno della città, l’arco trionfale rinascimentale di Porta Capuana e i sepolcri angioini.',
    highlights: [
      'Castel Capuano, il più antico dei quattro castelli storici di Napoli',
      'Porta Capuana (1484) e i vicini mercati popolari di pesce e ortofrutta a Porta Nolana',
      'Monumentale sepolcro di re Ladislao di Durazzo in San Giovanni a Carbonara',
    ],
    culturalCuriosity:
      'Nei vicoli intorno a Porta Capuana e alla vicina Porta Nolana sopravvive ancora oggi il rito quotidiano dei mercati rionali più veraci di Napoli, tra banchi di pesce freschissimo, frutta di stagione e voci cantate dai venditori.',
    audioText:
      'Alla fine di Via dei Tribunali ci troviamo di fronte a Castel Capuano, il più antico tra i quattro castelli che vanta Napoli. Realizzato in epoca normanna come residenza fortificata, divenne nel Cinquecento sede dei tribunali e svolge tuttora funzioni giudiziarie. Accanto si erge una delle porte monumentali della città, Porta Capuana, costruita nel 1484 su disegno di Giuliano da Maiano come solenne accesso orientale. Qui e nella vicina Porta Nolana, nei pressi della stazione ferroviaria di Piazza Garibaldi, animano le strade due dei mercati più pittoreschi della città, specializzati in pesce, frutta e verdura. Poco lontano sorge infine la chiesa gotica di San Giovanni a Carbonara, edificata tra il 1343 e il 1418, che custodisce le eleganti cappelle Caracciolo del Sole e Caracciolo di Vico insieme al grandioso monumento funebre di re Ladislao di Durazzo.',
    imageKeyword: 'Porta Capuana Naples',
    archetype: 'castle',
  },
  {
    id: 'piazza-mercato-carmine',
    order: 13,
    name: 'Piazza Mercato e Basilica del Carmine',
    zone: 'Centro Antico e Spaccanapoli',
    subLocation: 'Piazza Mercato',
    era: 'XIII – XVII secolo · Storia popolare, Angioini e Rivolte',
    keyFigures: 'Corradino di Svevia, Masaniello, Carlo II d’Angiò',
    visualDescription:
      'La grande piazza teatro delle rivolte storiche partenopee, dominata dal campanile di settantacinque metri del Carmine.',
    highlights: [
      'Campanile della Basilica del Carmine, il più alto di Napoli con i suoi 75 metri',
      'Icona venerata di Santa Maria la Bruna e festa pirotecnica annuale di luglio',
      'Memoria storica della decapitazione di Corradino (1268) e della rivolta di Masaniello (1647)',
    ],
    culturalCuriosity:
      'Ogni anno a luglio, in onore della Madonna del Carmine, la festa culmina nello spettacolare “incendio del campanile”: giochi pirotecnici avvolgono i settantacinque metri della torre in cascate di fuoco tra l’entusiasmo della piazza.',
    audioText:
      'L’ultima tappa del centro antico è Piazza Mercato, uno dei luoghi più carichi di dramma e memoria nella storia napoletana. Su questo grande spazio aperto vicino al mare, nel 1268 fu decapitato il giovane Corradino di Svevia, e nel 1647 il pescivendolo Masaniello adunò la folla dando inizio alla celebre sommossa antispagnola. La piazza è dominata da una delle chiese più popolari e venerate di Napoli, la basilica di Santa Maria del Carmine Maggiore, dedicata a Santa Maria la Bruna. In suo onore, ogni anno nel mese di luglio, si svolge una grande festa con gare pirotecniche che si concludono con il tradizionale incendio simulato del campanile, che con i suoi settantacinque metri è il più alto della città. Sulla vicina Via Nuova Marina si apre infine il porto di Napoli, fondato con il Molo Angioino da Carlo secondo e ampliato fino alla prima metà del Novecento.',
    imageKeyword: 'Basilica del Carmine Naples Piazza Mercato',
    archetype: 'square',
  },
  {
    id: 'castel-nuovo',
    order: 14,
    name: 'Castel Nuovo, il Maschio Angioino',
    zone: 'Piazza del Plebiscito e Toledo',
    subLocation: 'Piazza Municipio',
    era: 'XIII – XV secolo · Angioino e Rinascimento Aragonese',
    keyFigures: 'Carlo I d’Angiò, Alfonso d’Aragona, Francesco Laurana, Pedro de Toledo',
    visualDescription:
      'Massiccia fortezza dalle cinque torri cilindriche in piperno e tufo, impreziosita dallo splendido Arco di Trionfo marmoreo.',
    highlights: [
      'Arco di Trionfo rinascimentale in marmo bianco tra la Torre di Guardia e la Torre di Mezzo',
      'Cappella Palatina gotica e grandiosa Sala dei Baroni con volta a ombrello',
      'Palazzo San Giacomo e le botteghe di ferro e rame della vicina Rua Catalana',
    ],
    culturalCuriosity:
      'A pochi passi verso via Medina sbuca la stretta Rua Catalana, storica strada di maestri lattonieri dove vicoli come calata Ospitaletto e vicolo Graziella sono diventati una galleria all’aperto di sculture e lampioni in ferro.',
    literaryQuote: {
      text: 'Ma che muraglie minacciose vedo? Una fortezza, nel cuor della città? Proprio così. L’osservo affascinato.',
      author: 'Herman Melville, 1857',
    },
    audioText:
      'Eccoci al cospetto di uno dei monumenti simbolo di Napoli: Castel Nuovo, chiamato così fin dalla fondazione per distinguerlo dalle più antiche residenze di Castel dell’Ovo e Castel Capuano, e noto a tutti come Maschio Angioino. Iniziata nel 1279 da Carlo primo d’Angiò ma interamente riedificata dagli Aragonesi, la fortezza ha pianta trapezoidale circondata da un fossato su cui poggiano le cinque possenti torri cilindriche. Tra due torri si apre il candido Arco di Trionfo, eretto per celebrare l’ingresso trionfale di Alfonso d’Aragona nel 1443: i suoi rilievi rappresentano il più alto esempio di scultura rinascimentale nel Meridione. All’interno si visitano la gotica Cappella Palatina, unico ambiente a conservare l’aspetto primitivo, la straordinaria Sala dei Baroni e il Museo Civico. Nella parte alta di Piazza Municipio sorge inoltre Palazzo San Giacomo, sede del Comune, che incorpora la cinquecentesca chiesa di San Giacomo degli Spagnoli con la tomba del viceré Pedro da Toledo.',
    imageKeyword: 'Castel Nuovo Maschio Angioino Naples',
    archetype: 'castle',
  },
  {
    id: 'galleria-san-carlo',
    order: 15,
    name: 'Galleria Umberto I e Teatro di San Carlo',
    zone: 'Piazza del Plebiscito e Toledo',
    subLocation: 'Via San Carlo',
    era: 'XVIII – XIX secolo · Tardo Settecento Borbonico e Belle Époque',
    keyFigures: 'Carlo di Borbone, Antonio Niccolini, Domenico Barbaja, Rossini e Donizetti',
    visualDescription:
      'La volta in ferro e vetro alta cinquantasette metri incontra il fascino dorato del teatro lirico più antico del mondo.',
    highlights: [
      'Real Teatro di San Carlo (1737), il più antico teatro lirico d’Europa tuttora attivo',
      'Cupola ottagonale in ferro e vetro della Galleria Umberto I alta 57 metri',
      'Chiesa di Santa Brigida inglobata nell’isolato con il Paradiso di Luca Giordano',
    ],
    culturalCuriosity:
      'Nella prima metà dell’Ottocento il leggendario impresario Domenico Barbaja trasformò il San Carlo nella capitale mondiale dell’opera lirica, scritturando compositori come Gioachino Rossini e Gaetano Donizetti.',
    literaryQuote: {
      text: 'La prima impressione è quella di essere piovuti nel palazzo di un imperatore orientale. Non c’è nulla in tutta l’Europa che ne dia la più pallida idea. Gli occhi ne restano abbagliati, l’anima rapita.',
      author: 'Stendhal, 1817',
    },
    audioText:
      'Lasciato il Maschio Angioino si entra nella luminosa Galleria Umberto Primo, realizzata tra il 1887 e il 1890 come grande salotto urbano coperto. Alzate lo sguardo verso la splendida cupola in ferro e vetro alta ben cinquantasette metri e osservate sotto i vostri piedi l’elegante pavimento a intarsi marmorei, mentre l’isolato ingloba anche la chiesa di Santa Brigida con l’affresco del Paradiso di Luca Giordano. Proprio di fronte all’ingresso della Galleria si erge il Teatro San Carlo, inaugurato il 4 novembre 1737 in occasione dell’onomastico di re Carlo di Borbone che ne aveva voluto la costruzione: è il più antico teatro lirico del mondo. Parzialmente distrutto da un incendio nel 1816, fu splendidamente restaurato da Antonio Niccolini, che ne firmò anche la facciata neoclassica, vivendo nell’Ottocento una stagione di gloria assoluta sotto l’impresario Domenico Barbaja con Gioachino Rossini e Gaetano Donizetti.',
    imageKeyword: 'Galleria Umberto I Naples',
    archetype: 'palace',
  },
  {
    id: 'piazza-plebiscito-gambrinus',
    order: 16,
    name: 'Piazza del Plebiscito e Caffè Gambrinus',
    zone: 'Piazza del Plebiscito e Toledo',
    subLocation: 'Piazza del Plebiscito e Piazza Trieste e Trento',
    era: 'XVII – XIX secolo · Barocco e Neoclassicismo',
    keyFigures: 'Antonio Canova, Pietro Bianchi, Giovanni Battista Pergolesi, Gabriele D’Annunzio',
    visualDescription:
      'L’abbraccio neoclassico del colonnato di San Francesco di Paola e la storica eleganza letteraria del caffè più celebre di Napoli.',
    highlights: [
      'Colonnato neoclassico e rotonda della Basilica di San Francesco di Paola ispirata al Pantheon',
      'Statue equestri di Carlo di Borbone, opera di Antonio Canova, e di Ferdinando I',
      'Storico Caffè Gambrinus (1860) e chiesa di San Ferdinando in Piazza Trieste e Trento',
    ],
    culturalCuriosity:
      'Dal 1994, anno della pedonalizzazione simbolo della rinascita urbana, Piazza del Plebiscito ospita il grande concerto di Capodanno e installazioni monumentali di arte contemporanea durante le festività natalizie.',
    audioText:
      'Uscendo dal Teatro San Carlo ci troviamo nella vivacissima Piazza Trieste e Trento, un tempo chiamata Piazza San Ferdinando, dove dal 1860 accoglie scrittori, artisti e viaggiatori lo storico Caffè Gambrinus. Sulla stessa piazza si affaccia la barocca chiesa di San Ferdinando, custode di una grande tradizione musicale: ogni Venerdì Santo vi si esegue lo Stabat Mater di Pergolesi. Attraversato lo slargo si sbocca sulla celebre Piazza del Plebiscito, la più vasta della città e cornice spettacolare di concerti e grandi manifestazioni culturali. Ne disegna il profilo la chiesa di San Francesco di Paola, con il suo ampio colonnato semicircolare neoclassico e l’interno rotondo ispirato al Pantheon di Roma. Al centro della piazza le due grandi statue equestri in bronzo di Carlo di Borbone, scolpita da Antonio Canova, e di Ferdinando primo guardano direttamente il prospetto del Palazzo Reale.',
    imageKeyword: 'Piazza del Plebiscito Naples',
    archetype: 'square',
  },
  {
    id: 'palazzo-reale-pizzofalcone',
    order: 17,
    name: 'Palazzo Reale e Monte di Dio a Pizzofalcone',
    zone: 'Piazza del Plebiscito e Toledo',
    subLocation: 'Piazza del Plebiscito e Via Monte di Dio',
    era: 'XVII – XIX secolo · Dal Viceregno ai Borbone',
    keyFigures: 'Domenico Fontana, Ferdinando Fuga, Gaetano Genovese, Gioacchino Murat',
    visualDescription:
      'La reggia seicentesca affacciata sul Golfo con il grandioso scalone marmoreo e il vicino palazzo storico di Pizzofalcone.',
    highlights: [
      'Scalone Monumentale rivestito di marmi policromi e Teatrino di Corte rococò di Ferdinando Fuga',
      'Museo dell’Appartamento Storico con trenta sale arredate tra Sei e Ottocento',
      'Biblioteca Nazionale con oltre 1,5 milioni di volumi e i preziosi Papiri di Ercolano',
    ],
    culturalCuriosity:
      'Salendo a Pizzofalcone in via Monte di Dio, il monumentale Palazzo Serra di Cassano, sede dell’Istituto Italiano per gli Studi Filosofici, mantiene murato il portone principale dal 1799 in segno di lutto per il figlio Gennaro, martire della Repubblica Napoletana.',
    audioText:
      'Sul lato orientale di Piazza del Plebiscito si distende il grande Palazzo Reale, iniziato nei primi anni del Seicento su progetto di Domenico Fontana. Arricchito da Gioacchino Murat e Carolina Bonaparte con arredi neoclassici in parte provenienti dalle Tuileries di Parigi, fu restaurato da Gaetano Genovese dopo l’incendio del 1837. Oltrepassando il vasto cortile d’onore si accede al Museo dell’Appartamento Storico, trenta sale su un unico piano introdotte dal magnifico Scalone Monumentale in marmi colorati e dal grazioso Teatrino di Corte rococò trasformato da Ferdinando Fuga. Un’ala del palazzo ospita la Biblioteca Nazionale, che conserva più di un milione e mezzo di volumi tra codici medievali e gli inestimabili papiri di Ercolano. Salendo infine lungo via Gennaro Serra verso Pizzofalcone, primo nucleo greco di Partenope, si raggiunge Palazzo Serra di Cassano, sede dell’Istituto Italiano per gli Studi Filosofici.',
    imageKeyword: 'Palazzo Reale di Napoli',
    archetype: 'palace',
  },
  {
    id: 'via-toledo-quartieri',
    order: 18,
    name: 'Via Toledo, Quartieri Spagnoli e Monteoliveto',
    zone: 'Piazza del Plebiscito e Toledo',
    subLocation: 'Via Toledo',
    era: 'XV – XIX secolo · Rinascimento, Viceregno Spagnolo e Risorgimento',
    keyFigures: 'Pedro de Toledo, Luigi Vanvitelli, Giuseppe Garibaldi, Guido Mazzoni',
    visualDescription:
      'Il grande asse cinquecentesco tra palazzi nobiliari, i vicoli vibranti dei Quartieri Spagnoli e i chiostri rinascimentali.',
    highlights: [
      'Palazzo Doria d’Angri di Luigi Vanvitelli, dal cui balcone Garibaldi parlò nel 1860',
      'Compianto sul Cristo morto in terracotta policroma nella chiesa di Monteoliveto',
      'Soffitto a cassettoni dorati con 46 tavole cinquecentesche in Santa Maria la Nova',
    ],
    culturalCuriosity:
      'I Quartieri Spagnoli furono tracciati nel XVI secolo a scacchiera per alloggiare le truppe spagnole e le loro famiglie; col tempo si sono trasformati in una città nella città, tra panni stesi, botteghe popolari e mercati come la Pignasecca.',
    literaryQuote: {
      text: 'Parto. Non dimenticherò né via Toledo né tutti gli altri quartieri di Napoli; ai miei occhi è, senza nessun paragone, la città più bella dell’universo.',
      author: 'Stendhal, 1817',
    },
    audioText:
      'Da Piazza del Plebiscito si diparte Via Toledo, l’asse principale dell’espansione urbana voluta nel 1536 dal viceré Pedro de Toledo e chiamata anche Via Roma tra l’Ottocento e gli anni Ottanta del Novecento. Lungo la strada sfilano palazzi storici come il Carafa di Maddaloni e il settecentesco Palazzo Doria d’Angri, frutto del genio di Luigi Vanvitelli, dal cui balcone Giuseppe Garibaldi proclamò l’annessione al Regno d’Italia tra le grida entusiaste della folla. A ridosso della strada, verso la collina di San Martino, si snoda la ragnatela dei Quartieri Spagnoli, rione vivace e pittoresco nato nel Cinquecento per ospitare le guarnigioni. All’altezza di Piazza Carità vale una deviazione verso due gioielli rinascimentali: la chiesa di Monteoliveto, o Sant’Anna dei Lombardi, con lo struggente Compianto sul Cristo morto in terracotta, e la chiesa di Santa Maria la Nova, celebre per il soffitto a cassettoni in legno dorato.',
    imageKeyword: 'Via Toledo Naples',
    archetype: 'square',
  },
  {
    id: 'piazza-dante-metro',
    order: 19,
    name: 'Piazza Dante, Port’Alba e il Metrò dell’Arte',
    zone: 'Piazza del Plebiscito e Toledo',
    subLocation: 'Piazza Dante',
    era: 'XVII – XXI secolo · Neoclassico vanvitelliano e Architettura contemporanea',
    keyFigures: 'Luigi Vanvitelli, Tito Angelini, Gae Aulenti, Oscar Tusquets',
    visualDescription:
      'L’emiciclo vanvitelliano del Foro Carolino, le antiche librerie di Port’Alba e le celebri stazioni sotterranee d’arte.',
    highlights: [
      'Emiciclo del Foro Carolino progettato da Luigi Vanvitelli con le ventisei statue',
      'Port’Alba (1625) e la via delle librerie antiquarie più antiche di Napoli',
      'Stazioni dell’Arte della Linea 1 con il Cavallo Carafa nella stazione Museo di Gae Aulenti',
    ],
    culturalCuriosity:
      'La tratta della Linea 1 della metropolitana tra Dante e Vanvitelli è stata definita il miglior museo d’arte contemporanea d’Italia: architetti di fama internazionale ne hanno riprogettato le piazze esponendo gratuitamente opere e reperti archeologici.',
    audioText:
      'L’ultimo tratto di Via Toledo sfocia sull’ampia Piazza Dante, ornata al centro dal monumento ottocentesco dedicato al poeta da Tito Angelini e delimitata dalla curva armoniosa del Foro Carolino, costruito da Luigi Vanvitelli. Sul lato sinistro dell’emiciclo spicca Port’Alba, aperta nel 1625, attraverso la quale si entra nell’omonima strada, regno storico di alcune tra le librerie e bancarelle di volumi rari più antiche di Napoli. Proprio da qui si accede inoltre a uno dei progetti culturali più ammirati d’Europa: il Metrò dell’Arte della Linea uno. Lungo le stazioni comprese tra Dante, Toledo, Museo e Vanvitelli, architetti di fama mondiale come Gae Aulenti hanno riqualificato lo spazio urbano arricchendo le fermate sotterranee di opere d’arte contemporanea, come la grande testa bronzea del Cavallo Carafa e la copia dell’Ercole Farnese esposte alla stazione Museo.',
    imageKeyword: 'Piazza Dante Naples',
    archetype: 'square',
  },
  {
    id: 'museo-archeologico',
    order: 20,
    name: 'Museo Archeologico Nazionale di Napoli',
    zone: 'Museo Archeologico, Sanità e Capodimonte',
    subLocation: 'Piazza Museo',
    era: 'Antichità classica – XVIII secolo · Collezioni Farnese e Vesuviane',
    keyFigures: 'Carlo di Borbone, Elisabetta Farnese, Scultori greco-romani',
    visualDescription:
      'Il tempio mondiale dell’archeologia classica tra i marmi colossali Farnese, i mosaici di Pompei e la Villa dei Papiri.',
    highlights: [
      'Mosaici e affreschi dalle case di Pompei, tra cui la Battaglia di Alessandro Magno',
      'Sculture colossali Farnese: il Toro Farnese, l’Ercole Farnese e i Tirannicidi',
      'Villa dei Papiri di Ercolano, Tazza Farnese, Collezione Egizia e Gabinetto Segreto',
    ],
    culturalCuriosity:
      'Il Gabinetto Segreto nacque nell’Ottocento per custodire le opere considerate oscene rinvenute negli scavi di Pompei ed Ercolano: per oltre un secolo vi poterono accedere soltanto visitatori maturi e di provata moralità con permesso speciale.',
    literaryQuote: {
      text: 'Visitavano il Museo degli Studi, dove sono riuniti oggetti antichi trovati negli scavi di Pompei e Ercolano… Il più giovane non pareva udire le esclamazioni dei compagni, tanto era assorto in profonda contemplazione.',
      author: 'Théophile Gautier, 1852',
    },
    audioText:
      'Vicino a Piazza Dante sorge l’antico Palazzo degli Studi, scelto da Carlo di Borbone per ospitare la più importante raccolta al mondo dedicata all’archeologia classica: il Museo Archeologico Nazionale di Napoli. Il patrimonio si fonda su due pilastri eccezionali. Da un lato la collezione Farnese ereditata dalla madre Elisabetta, che vanta sculture marmoree colossali come il Toro e l’Ercole Farnese, migliaia di epigrafi campane e la preziosa Tazza Farnese intagliata in agata sardonica. Dall’altro lato brillano i reperti delle città vesuviane sepolte dall’eruzione del 79 dopo Cristo: i mosaici raffinatissimi come la celebre Battaglia di Alessandro Magno, le pitture parietali, i bronzi della Villa dei Papiri di Ercolano, la seconda collezione egizia più importante d’Italia dopo Torino e il singolare Gabinetto Segreto dedicato all’arte erotica dell’antichità romana.',
    imageKeyword: 'National Archaeological Museum of Naples',
    archetype: 'museum',
  },
  {
    id: 'rione-sanita-fontanelle',
    order: 21,
    name: 'Rione Sanità, Palazzo dello Spagnolo e Fontanelle',
    zone: 'Museo Archeologico, Sanità e Capodimonte',
    subLocation: 'Rione Sanità e Via Fontanelle',
    era: 'V – XX secolo · Paleocristiano, Barocco e Teatro Napoletano',
    keyFigures: 'Ferdinando Sanfelice, Totò, Eduardo De Filippo',
    visualDescription:
      'Scaloni barocchi teatrali di Ferdinando Sanfelice, la casa natale di Totò e l’suggestivo ossario nel tufo delle Fontanelle.',
    highlights: [
      'Scale aperte ad ali di falco di Palazzo dello Spagnolo e Palazzo Sanfelice',
      'Basilica di Santa Maria della Sanità con la scalinata a tenaglia e Catacombe di San Gaudioso',
      'Cimitero delle Fontanelle nel tufo e casa natale di Totò in via Santa Maria Antesaecula',
    ],
    culturalCuriosity:
      '“Sono del rione Sanità, il più famoso di Napoli” amava ripetere Totò, nato qui nel 1898; nello stesso quartiere studiò anche Eduardo De Filippo, che lo rese immortale nel 1960 con la commedia Il sindaco del rione Sanità.',
    audioText:
      'Dal Museo si sbuca su Piazza Cavour, da cui nasce Via Foria attraversando i popolarissimi rioni Sanità, Vergini e Sant’Antonio. Nel cuore della Sanità merita una sosta la chiesa seicentesca di Santa Maria della Sanità, riconoscibile per la sontuosa scalinata a tenaglia che incornicia la cripta e introduce alle catacombe paleocristiane di San Gaudioso. A breve distanza si ammirano due celebri capolavori di Ferdinando Sanfelice, Palazzo dello Spagnolo e Palazzo Sanfelice, le cui scalinate settecentesche ad ali di falco sembrano vere quinte teatrali. Questo quartiere è anche la patria artistica di due giganti del Novecento: Totò, nato in via Santa Maria Antesaecula nel 1898, ed Eduardo De Filippo. Risalendo infine fino a via Fontanelle si accede al suggestivo Cimitero delle Fontanelle, un gigantesco ossario scavato in antiche caverne di tufo dove per secoli il popolo napoletano ha adottato i teschi anonimi accendendo candele in segno di protezione.',
    imageKeyword: 'Palazzo dello Spagnolo Naples',
    archetype: 'palace',
  },
  {
    id: 'orto-botanico-albergo-poveri',
    order: 22,
    name: 'Orto Botanico e Real Albergo dei Poveri',
    zone: 'Museo Archeologico, Sanità e Capodimonte',
    subLocation: 'Via Foria e Piazza Carlo III',
    era: 'XVIII – XIX secolo · Illuminismo Borbonico e Decennio Francese',
    keyFigures: 'Ferdinando Fuga, Carlo di Borbone, Giuseppe Bonaparte, Michele Tenore',
    visualDescription:
      'Un’oasi botanica di dodici ettari con venticinquemila piante davanti alla monumentale facciata settecentesca di Ferdinando Fuga.',
    highlights: [
      'Orto Botanico istituito nel 1807 con circa 10.000 specie vegetali e piante succulente',
      'Facciata monumentale del Real Albergo dei Poveri in Piazza Carlo III',
      'Architettura illuminista concepita nel 1751 da Ferdinando Fuga',
    ],
    culturalCuriosity:
      'Il progetto originario del Real Albergo dei Poveri disegnato da Ferdinando Fuga prevedeva un edificio lungo circa seicento metri con cinque cortili: pur rimasto incompiuto rispetto all’idea iniziale, resta uno dei palazzi settecenteschi più grandi d’Europa.',
    audioText:
      'Proseguendo lungo Via Foria si giunge davanti ai cancelli dell’Orto Botanico di Napoli, istituito nel 1807 da Giuseppe Bonaparte per promuovere la conoscenza delle piante medicinali e utili all’agricoltura e ai commerci. Oggi su una superficie di circa dodici ettari convivono diecimila specie diverse per un totale di quasi venticinquemila esemplari, rendendo questo giardino una delle collezioni botaniche più ricche ed estese d’Italia, celebre soprattutto per le sue piante succulente e le serre ottocentesche. Poco oltre si apre la vasta Piazza Carlo terzo, interamente dominata dall’imponente facciata del Real Albergo dei Poveri, iniziato nel 1751 dall’architetto Ferdinando Fuga per volontà di Carlo di Borbone. Pensato per accogliere e istruire tutti gli indigenti del regno, l’immenso edificio settecentesco rimase incompiuto e ospita oggi negli spazi restaurati importanti eventi culturali.',
    imageKeyword: 'Orto Botanico di Napoli',
    archetype: 'park',
  },
  {
    id: 'catacombe-san-gennaro',
    order: 23,
    name: 'Catacombe di San Gennaro',
    zone: 'Museo Archeologico, Sanità e Capodimonte',
    subLocation: 'Via Capodimonte',
    era: 'II – IX secolo · Paleocristiano nel tufo',
    keyFigures: 'San Gennaro, Vescovi napoletani dei primi secoli',
    visualDescription:
      'Ampie gallerie paleocristiane scavate su due livelli nel tufo, ornate da affreschi e mosaici dei primi secoli.',
    highlights: [
      'Due livelli sovrapposti con ampie basiliche ipogee e vestiboli scavati nel tufo',
      'Cripta dei Vescovi e più antico ritratto conosciuto di San Gennaro',
      'Ingresso adiacente alla basilica dell’Incoronata Madre del Buon Consiglio',
    ],
    culturalCuriosity:
      'A differenza dei cunicoli angusti di altre catacombe italiane, la lavorabilità del tufo giallo napoletano permise agli antichi scavatori di ricavare grandi archi, colonne e sale ariose illuminate dall’alto.',
    audioText:
      'Tornati al Museo Archeologico e risalendo verso la collina lungo Via Santa Teresa degli Scalzi, a fianco della grande chiesa dell’Incoronata del Buon Consiglio si apre l’ingresso alle Catacombe di San Gennaro, tra i siti paleocristiani più antichi e suggestivi dell’intera Campania. Scavate direttamente nel morbido tufo giallo tra il secondo e il quinto secolo su due livelli sovrapposti, queste catacombe stupiscono subito per l’ampiezza ariosa e monumentale degli ambienti, ben diversa dagli stretti corridoi di altre città antiche. Divennero uno dei luoghi più venerati della cristianità meridionale quando vi furono deposte le spoglie del santo patrono di Napoli prima della traslazione al Duomo. Lungo il percorso si ammirano grandi basiliche sotterranee, arcosoli affrescati, mosaici bizantini e il più antico ritratto di San Gennaro giunto fino a noi.',
    imageKeyword: 'Catacombs of San Gennaro Naples',
    archetype: 'underground',
  },
  {
    id: 'capodimonte',
    order: 24,
    name: 'Palazzo Reale, Bosco e Museo di Capodimonte',
    zone: 'Museo Archeologico, Sanità e Capodimonte',
    subLocation: 'Via Miano e Bosco di Capodimonte',
    era: 'XVIII – XX secolo · Reggia Borbonica e Pinacoteca Universale',
    keyFigures: 'Carlo di Borbone, Antonio Medrano, Masaccio, Tiziano, Caravaggio, Andy Warhol',
    visualDescription:
      'La reggia borbonica immersa nel parco reale custodisce capolavori di Caravaggio, Tiziano, Masaccio e le celebri porcellane.',
    highlights: [
      'Collezione Farnese con oltre 200 capolavori di Raffaello, Tiziano, Botticelli, Masaccio e Bruegel',
      'La Flagellazione di Caravaggio, la Scuola di Posillipo e il Vesuvius di Andy Warhol',
      'Salottino di porcellana di Maria Amalia di Sassonia e il vicino Osservatorio Astronomico',
    ],
    culturalCuriosity:
      'Nel 1737 Carlo di Borbone, dopo aver sposato Maria Amalia di Sassonia, fondò nel bosco l’antica Fabbrica di Porcellane di Capodimonte, dando vita a una tradizione artistica celebrata in tutta Europa.',
    literaryQuote: {
      text: 'Capodimonte, che sorge sulla montagna, è un vasto palazzo dove sono tutte le ricchezze della famiglia Farnese. L’esposizione di questo palazzo è la migliore del mondo.',
      author: 'Marchese de Sade, 1776',
    },
    audioText:
      'In cima alla collina più elevata della città storica, il cui nome deriva dal latino Caput de Monte, sorge il grandioso Palazzo Reale di Capodimonte, circondato da un immenso bosco secolare dove si nascondono la Casina di Vittorio Emanuele secondo, la Fagianeria, la Cappella di San Gennaro e l’edificio della storica Fabbrica di Porcellane fondata da Carlo di Borbone nel 1737. Nato come casino di caccia reale e completato nell’Ottocento da Antonio Medrano per ospitare le preziose collezioni farnesiane, il palazzo è oggi sede di uno dei musei più importanti del mondo. La quadreria riunisce capolavori di Masaccio, Botticelli, Raffaello, Michelangelo, Tiziano e Bruegel, la sconvolgente Flagellazione di Caravaggio, la pittura napoletana dell’Ottocento fino a Burri e al Vesuvio di Andy Warhol. Imperdibile è anche il Salottino in porcellana della regina Maria Amalia e, sul vicino colle di Miradois, l’Osservatorio Astronomico fondato nel 1819.',
    imageKeyword: 'Museo di Capodimonte Naples',
    archetype: 'museum',
  },
  {
    id: 'castel-dell-ovo',
    order: 25,
    name: 'Castel dell’Ovo e Borgo Marinari',
    zone: 'Lungomare, Chiaia e Posillipo',
    subLocation: 'Isolotto di Megaride e Santa Lucia',
    era: 'I sec. a.C. – XII secolo · Villa romana, Monastero e Fortezza normanna',
    keyFigures: 'Licinio Lucullo, Monaci basiliani, Normanni, Virgilio Mago',
    visualDescription:
      'Il castello più antico di Napoli sull’isolotto di Megaride, tra leggende virgiliane, terrazze sul mare e barche di pescatori.',
    highlights: [
      'Sala delle Colonne costruita reimpiegando gli antichi fusti della villa di Lucullo',
      'Terrazza dei Cannoni con vista panoramica a perdita d’occhio sul Golfo e sul Vesuvio',
      'Borgo Marinari ottocentesco tra circoli nautici, barche e ristoranti sul mare',
    ],
    culturalCuriosity:
      'Secondo la leggenda medievale di Virgilio Mago, il poeta nascose nei sotterranei del castello un uovo dentro una caraffa protetta da una gabbia di ferro: finché l’uovo fosse rimasto integro, la fortezza e Napoli sarebbero state al sicuro.',
    literaryQuote: {
      text: 'Se v’è un luogo sulla terra dove si possa essere felice, è il lungomare di Santa Lucia.',
      author: 'Paul Edme de Musset, 1885',
    },
    audioText:
      'Il profilo della costa di Santa Lucia è dominato dalle massicce mura di tufo di Castel dell’Ovo, il più antico castello di Napoli, adagiato sull’isolotto di Megaride e collegato alla terraferma da un ponte. Proprio quest’isola fu scelta in età romana dal patrizio Licinio Lucullo per costruire la sua lussuosa villa marittima; nel quinto secolo divenne convento dei monaci di san Basilio e con i Normanni, nel milleduecento, fu trasformata in reggia fortificata. Il suo nome curioso nasce da una celebre leggenda medievale legata al poeta Virgilio, considerato un mago benefico dai napoletani: si raccontava che avesse celato nelle segrete un uovo in una gabbia di ferro, legato alle sorti della città. All’interno visitate la suggestiva Sala delle Colonne e salite alla Terrazza dei Cannoni per ammirare il Golfo, prima di passeggiare tra i ristoranti e i circoli nautici dell’ottocentesco Borgo Marinari ai piedi delle mura.',
    imageKeyword: 'Castel dell Ovo Naples',
    archetype: 'castle',
  },
  {
    id: 'via-caracciolo-chiaia',
    order: 26,
    name: 'Via Caracciolo, Villa Comunale e Villa Pignatelli',
    zone: 'Lungomare, Chiaia e Posillipo',
    subLocation: 'Lungomare Caracciolo e Riviera di Chiaia',
    era: 'XVIII – XX secolo · Neoclassico, Liberty e Passeggiata sul mare',
    keyFigures: 'Carlo Vanvitelli, Anton Dohrn, Diego Aragona Pignatelli Cortes',
    visualDescription:
      'La passeggiata panoramica sul Golfo tra i viali alberati settecenteschi, il più antico acquario d’Europa e palazzi liberty.',
    highlights: [
      'Stazione Zoologica Anton Dohrn (1872) con l’Acquario più antico d’Europa nella Villa Comunale',
      'Villa Pignatelli sulla Riviera di Chiaia con arredi originali e Museo delle Carrozze',
      'Palazzo delle Arti Napoli (PAN) in via dei Mille, Piazza dei Martiri e architettura Liberty',
    ],
    culturalCuriosity:
      'Le vie Chiaia, Calabritto, Filangieri e dei Mille formano il salotto elegante della città, celebre nel mondo per l’alta sartoria napoletana, la pelletteria artigianale e le storiche cravatte fatte a mano.',
    literaryQuote: {
      text: 'Vedo questo bel mare scintillante spiegarsi silenzioso sotto gli aranci di Posillipo… Ai miei piedi i prati della Villa Reale, sparsi di rose.',
      author: 'Alphonse de Lamartine, 1820',
    },
    audioText:
      'Passeggiando lungo la famosissima Via Caracciolo si gode di uno dei panorami più amati al mondo, dal profilo del Vesuvio fino alla collina di Posillipo punteggiata di ville nel verde. Parallelamente al lungomare corre la Villa Comunale, già Villa Reale, il grande parco cittadino progettato da Carlo Vanvitelli alla fine del Settecento che ospita la Stazione Zoologica fondata nel 1872 dal biologo tedesco Anton Dohrn, con annesso l’Acquario più antico d’Europa. Oltre i viali si snoda il vecchio lungomare chiamato Riviera di Chiaia, dove nella neoclassica Villa Pignatelli hanno sede il Museo Principe Diego Aragona Pignatelli Cortes e il Museo delle Carrozze. L’eleganza di Chiaia prosegue tra la scenografica Piazza dei Martiri, i palazzi liberty del rione Amedeo, le celebri botteghe di sartoria e il PAN, Palazzo delle Arti Napoli ospitato nel settecentesco Palazzo Roccella in via dei Mille.',
    imageKeyword: 'Lungomare Via Caracciolo Naples',
    archetype: 'seafront',
  },
  {
    id: 'mergellina-parco-vergiliano',
    order: 27,
    name: 'Mergellina, Parco Vergiliano e Mostra d’Oltremare',
    zone: 'Lungomare, Chiaia e Posillipo',
    subLocation: 'Mergellina, Piedigrotta e Fuorigrotta',
    era: 'I sec. a.C. – XX secolo · Mito di Partenope, Grand Tour e Razionalismo',
    keyFigures: 'Virgilio, Giacomo Leopardi, Gaetano Donizetti, Roberto De Simone',
    visualDescription:
      'Il porticciolo leggendario della sirena Partenope, le tombe di Virgilio e Leopardi e il grande parco espositivo di Fuorigrotta.',
    highlights: [
      'Parco Vergiliano a Piedigrotta con la Tomba di Virgilio e quella di Giacomo Leopardi',
      'Antica Crypta Neapolitana scavata dai Romani verso Fuorigrotta',
      'Mostra d’Oltremare, parco espositivo razionalista di 700.000 metri quadrati',
    ],
    culturalCuriosity:
      'Proprio alla festa popolare di Piedigrotta del settembre 1835 nacque ufficialmente la canzone napoletana moderna con il celebre brano Te voglio bene assaje, musicato da Gaetano Donizetti.',
    literaryQuote: {
      text: 'Qui abbiamo ammirato la tomba d’oro del sapiente Marone e quella strada, lunga un miglio, ch’egli tagliò in una sola notte dentro la roccia viva.',
      author: 'Christopher Marlowe, 1588',
    },
    audioText:
      'Via Caracciolo termina nella poetica insenatura di Mergellina, dove secondo la leggenda le onde trascinarono il corpo della sirena Partenope. Da Piazza Sannazaro, imboccando via di Piedigrotta fino alla chiesa di Santa Maria di Piedigrotta, si raggiunge l’ingresso del Parco Vergiliano, uno dei luoghi più visitati dai viaggiatori del Grand Tour. Qui, presso l’imbocco dell’antica galleria romana scavata nella roccia verso Fuorigrotta, sorgono un sepolcro del primo secolo identificato dalla tradizione come la Tomba di Virgilio e il monumento funebre di Giacomo Leopardi, morto a Napoli nel 1837 e qui trasferito nel 1939. Proseguendo oltre la collina verso Fuorigrotta si incontra inoltre la Mostra d’Oltremare a piazzale Tecchio, un immenso parco storico e architettonico di fine anni Trenta con fontane, giardini, teatri e grandi arene all’aperto.',
    imageKeyword: 'Mergellina Naples',
    archetype: 'seafront',
  },
  {
    id: 'palazzo-donnanna-posillipo',
    order: 28,
    name: 'Palazzo Donn’Anna e Via Posillipo',
    zone: 'Lungomare, Chiaia e Posillipo',
    subLocation: 'Via Posillipo e Marechiaro',
    era: 'XVII – XIX secolo · Barocco sul mare e Canzone Napoletana',
    keyFigures: 'Cosimo Fanzago, Anna Carafa, Salvatore Di Giacomo',
    visualDescription:
      'L’imponente palazzo barocco incompiuto a picco sulle onde, tra miti tenebrosi e le discese verso Marechiaro.',
    highlights: [
      'Palazzo Donn’Anna progettato nel 1642 da Cosimo Fanzago sugli scogli di Posillipo',
      'Lido e borgo marinaro di Marechiaro con la celebre fenestella di Salvatore Di Giacomo',
      'Discese panoramiche e calette tufacee lungo la collina che placa il dolore',
    ],
    culturalCuriosity:
      'Rimasto incompiuto dopo la morte di Anna Carafa, moglie del viceré spagnolo, il palazzo divenne fonte di leggende tenebrose su amori traditi e spettri che ancora si aggirerebbero tra le arcate lambite dal mare.',
    literaryQuote: {
      text: 'La magnificenza di una notte di plenilunio, errando a Chiaia lungo il passeggio infinito. Si è sopraffatti dalla sensazione della infinità dello spazio. Val pure la pena di sognare così.',
      author: 'Johann Wolfgang Goethe, 1787',
    },
    audioText:
      'Da Mergellina la panoramicissima Via Posillipo risale la collina chiamata dai Greci Pausilypon, ovvero che placa il dolore. Direttamente sugli scogli vedrete sorgere dalle acque la mole gigantesca di Palazzo Donn’Anna, uno dei simboli più suggestivi della costa. Costruito nel 1642 dal grande architetto Cosimo Fanzago per Anna Carafa, moglie del viceré Filippo Ramiro Guzman, l’edificio rimase incompiuto assumendo il fascino romantico di una rovina antica, circondata per secoli da leggende e storie di fantasmi. Scendendo poi lungo le stradine costiere verso il mare, si raggiungono le spiagge sotto il palazzo e l’incantevole borgo di pescatori di Marechiaro, reso immortale dal poeta Salvatore Di Giacomo e dalla lapide posta sotto la celebre fenestella.',
    imageKeyword: 'Palazzo Donn Anna Naples Posillipo',
    archetype: 'seafront',
  },
  {
    id: 'pausilypon-gaiola',
    order: 29,
    name: 'Parco del Pausilypon, Grotta di Seiano e Gaiola',
    zone: 'Lungomare, Chiaia e Posillipo',
    subLocation: 'Coroglio e Punta della Gaiola',
    era: 'I sec. a.C. – IV sec. d.C. · Età Imperiale Romana',
    keyFigures: 'Publio Vedio Pollione, Ottaviano Augusto, Lucio Elio Seiano',
    visualDescription:
      'L’imponente galleria romana nella roccia conduce al teatro antico a picco sul mare e alle rovine sommerse della Gaiola.',
    highlights: [
      'Grotta di Seiano scavata nel tufo giallo per collegare Coroglio alla baia di Trentaremi',
      'Teatro romano da duemila posti, odeion e ninfei della villa di Vedio Pollione',
      'Parco Sommerso di Gaiola, area marina protetta con rovine romane sotto il pelo dell’acqua',
    ],
    culturalCuriosity:
      'A causa del bradisismo flegreo che nei secoli ha abbassato la linea di costa, parte delle peschiere e delle sale marittime della villa imperiale di Augusto giace oggi visibile sott’acqua nella riserva della Gaiola.',
    audioText:
      'Sulla punta estrema del promontorio di Coroglio si nasconde il Parco Archeologico del Pausilypon, i resti della grandiosa villa marittima appartenuta nel primo secolo avanti Cristo al ricco cavaliere Publio Vedio Pollione e lasciata poi in eredità all’imperatore Ottaviano Augusto. Il complesso si estendeva per circa nove ettari tra residenze panoramiche, terme, un piccolo odeion e un maestoso teatro all’aperto affacciato direttamente sulle onde. Ancora oggi l’accesso avviene attraversando la spettacolare Grotta di Seiano, una galleria romana scavata interamente dentro il costone roccioso di Coroglio. All’uscita vi apparirà anche il grandioso anfiteatro naturale di Cala Trentaremi e Punta della Gaiola, oggi area marina protetta dove, a causa del fenomeno del bradisismo, sono visibili sott’acqua i resti delle strutture romane sommerse.',
    imageKeyword: 'Parco Archeologico del Pausilypon Naples',
    archetype: 'seafront',
  },
  {
    id: 'parco-virgiliano-bagnoli',
    order: 30,
    name: 'Parco Virgiliano e Città della Scienza',
    zone: 'Lungomare, Chiaia e Posillipo',
    subLocation: 'Capo Posillipo e Bagnoli',
    era: 'XIX – XXI secolo · Paesaggismo Posillipino e Archeologia Industriale',
    keyFigures: 'Scuola di Posillipo, Anton Sminck Pitloo, Giacinto Gigante',
    visualDescription:
      'Terrazze sospese sul Golfo davanti all’isola di Nisida e l’avveniristico polo scientifico ricavato nella baia di Bagnoli.',
    highlights: [
      'Belvedere del Parco Virgiliano sull’isola vulcanica di Nisida, Procida, Ischia e Capo Miseno',
      'Primo Science Center interattivo italiano e grande planetario a Città della Scienza',
      'Riqualificazione ambientale della marina di Bagnoli e dell’ex area siderurgica',
    ],
    culturalCuriosity:
      'Nell’Ottocento la luce cristallina osservata da questo promontorio ispirò la celebre Scuola di Posillipo, i cui dipinti di paesaggio dal vivo rinnovarono la pittura italiana rendendo celebre nel mondo il mito visivo di Napoli.',
    literaryQuote: {
      text: 'Si dica, si racconti o si dipinga quel che si vuole ma qui ogni attesa è superata. Queste rive, golfi, insenature… Siano perdonati tutti coloro che a Napoli escono di senno!',
      author: 'Johann Wolfgang Goethe, 1787',
    },
    audioText:
      'Il panorama più spettacolare di tutta Posillipo si gode dalle terrazze del Parco Virgiliano, sulla sommità verdeggiante della collina. Tra pini marittimi, giardini e viali alberati, lo sguardo abbraccia in un solo orizzonte tutto il Golfo di Napoli, i Campi Flegrei, l’isola vulcanica di Nisida proprio ai vostri piedi e sullo sfondo Capo Miseno, Procida e Ischia: fu proprio questa vista incantata a ispirare nell’Ottocento i celebri pittori paesaggisti della Scuola di Posillipo. Dalle pareti a strapiombo di Coroglio e Cala Trentaremi lo sguardo scende poi sulla baia di Bagnoli, protagonista di un ampio recupero ambientale dell’ex area industriale siderurgica: parte degli storici capannoni è stata convertita nella Città della Scienza, un modello di archeologia industriale divenuto il primo grande museo scientifico interattivo italiano.',
    imageKeyword: 'Parco Virgiliano Naples Nisida',
    archetype: 'park',
  },
  {
    id: 'villa-floridiana',
    order: 31,
    name: 'Piazza Vanvitelli, Villa Floridiana e Museo Duca di Martina',
    zone: 'Vomero e Camaldoli',
    subLocation: 'Vomero, Via Cimarosa',
    era: 'XIX secolo · Neoclassicismo borbonico e Stile Liberty',
    keyFigures: 'Ferdinando I di Borbone, Lucia Migliaccio, Antonio Niccolini, Placido De Sangro',
    visualDescription:
      'La dimora neoclassica immersa nel parco ottocentesco del Vomero con una delle più ricche raccolte di porcellane d’Europa.',
    highlights: [
      'Palazzina neoclassica bianca progettata da Antonio Niccolini per la duchessa di Floridia',
      'Museo della Ceramica Duca di Martina con porcellane di Capodimonte e dell’Estremo Oriente',
      'Parco romantico all’inglese con viali ombrosi, finti ruderi e belvedere sul Golfo',
    ],
    culturalCuriosity:
      'Il quartiere del Vomero nacque nell’Ottocento come elegante sobborgo collinare immerso nel verde: ancora oggi tra Piazza Vanvitelli e le strade circostanti sopravvivono raffinate palazzine in stile Liberty affacciate sul mare.',
    literaryQuote: {
      text: 'Una vedova mi affittava la metà della sua casetta ai piedi della montagna che domina la villa della principessa Florida, moglie del vecchio re. È forse il solo quartiere di Napoli un po’ tranquillo.',
      author: 'Stendhal, 1839',
    },
    audioText:
      'Saliamo sulle colline del Vomero, quartiere nato nell’Ottocento in una zona verde rinomata per il clima salubre e le splendide viste sul Golfo, dove ancora oggi eleganti villette liberty convivono con le strade animate dello shopping. Il cuore del quartiere è Piazza Vanvitelli, da cui si raggiunge facilmente Villa Floridiana, dono romantico di re Ferdinando primo di Borbone alla moglie morganatica Lucia Migliaccio, duchessa di Floridia. La candida palazzina neoclassica progettata da Antonio Niccolini è circondata da un vasto parco con viali sinuosi, prati, finti ruderi e un celebre belvedere sul mare. All’interno ha sede il Museo della Ceramica Duca di Martina, nato dal lascito del collezionista Placido De Sangro: nelle sue sale brillano migliaia di coralli, avori, tabacchiere, maioliche e soprattutto straordinarie porcellane di Capodimonte e dell’Estremo Oriente.',
    imageKeyword: 'Villa Floridiana Naples',
    archetype: 'park',
  },
  {
    id: 'castel-sant-elmo',
    order: 32,
    name: 'Castel Sant’Elmo e la Pedamentina',
    zone: 'Vomero e Camaldoli',
    subLocation: 'Largo San Martino',
    era: 'XIV – XVI secolo · Angioino e Architettura militare spagnola',
    keyFigures: 'Roberto d’Angiò, Pedro de Toledo, Pedro Luis Escrivà',
    visualDescription:
      'L’imponente fortezza stellare a sei punte scolpita nel tufo, con vista a trecentosessanta gradi sulla città e i quattrocentoquattordici gradini.',
    highlights: [
      'Unica pianta stellare a sei punte in parte scavata direttamente nella roccia tufacea',
      'Piazza d’Armi e spalti panoramici a 360 gradi su Spaccanapoli, porto e Vesuvio',
      'La Pedamentina di San Martino: storica discesa di 414 gradini fino a Via Toledo',
    ],
    culturalCuriosity:
      'Alla fine della prima rampa della Pedamentina si scorge ancora un antico cancello che immette nel ventre della collina: da lì le guardie reali potevano tendere imboscate a chiunque tentasse di assalire la fortezza dal basso.',
    literaryQuote: {
      text: 'Sotto, la grande città con le sue quattrocentomila anime, le sue tegole rosse e i blocchi irregolari di edifici in mattoni, che contrastavano con le cupole d’oro delle chiese superbe.',
      author: 'A. J. O’Reilly, 1884',
    },
    audioText:
      'Da Piazza Vanvitelli, anche utilizzando le comode scale mobili, si sale fino alla sommità della collina del Vomero dove svetta l’imponente mole di Castel Sant’Elmo, visibile da quasi ogni angolo di Napoli. Iniziata nel Trecento da Roberto d’Angiò e interamente ricostruita tra il 1537 e il 1546 sotto il viceré Pedro de Toledo, la fortezza stupisce per la sua ardita pianta a forma di stella a sei punte, in parte scavata direttamente nel tufo giallo e cinta da profondi fossati. Dagli spalti panoramici si gode una vista impareggiabile a trecentosessanta gradi su tutta la città, il porto e le isole. Per tornare verso il centro basso in modo indimenticabile, proprio da Largo San Martino scende la storica Pedamentina: uno dei percorsi pedonali più antichi di Napoli, una lunga strada gradinata di quattrocentoquattordici scalini che tra giardini e antichi muri di guardia sbuca fino a Via Toledo.',
    imageKeyword: 'Castel Sant Elmo Naples',
    archetype: 'castle',
  },
  {
    id: 'certosa-san-martino',
    order: 33,
    name: 'Certosa e Museo Nazionale di San Martino',
    zone: 'Vomero e Camaldoli',
    subLocation: 'Largo San Martino',
    era: 'XIV – XIX secolo · Origini angioine e Apice del Barocco napoletano',
    keyFigures: 'Tino di Camaino, Giovanni Antonio Dosio, Cosimo Fanzago, Luca Giordano, Ribera',
    visualDescription:
      'Il trionfo supremo del barocco napoletano tra chiostri marmorei, il Presepe Cuciniello e i giardini pensili sul Golfo.',
    highlights: [
      'Chiesa barocca affrescata da Lanfranco, Battistello Caracciolo, Ribera e Luca Giordano',
      'Sezione presepiale con lo straordinario Presepe Cuciniello dell’Ottocento',
      'Tavola Strozzi (XV secolo), Chiostro Grande, Quarto del Priore e giardini panoramici',
    ],
    culturalCuriosity:
      'Tra le sale attorno al Chiostro Grande è custodita la celebre Tavola Strozzi di fine Quattrocento, la più antica veduta realistica conosciuta di Napoli vista dal mare, con il porto, le galee aragonesi e i profili dei castelli.',
    audioText:
      'Accanto a Castel Sant’Elmo si distende il grandioso complesso della Certosa di San Martino, anch’essa fondata in età angioina nel 1325 da Tino di Camaino e trasformata tra la fine del Cinquecento e il Seicento da architetti come Dosio e Cosimo Fanzago nella più compiuta espressione del barocco napoletano. La chiesa è un trionfo abbagliante di marmi policromi, armadi lignei intarsiati e affreschi di Lanfranco, Caracciolo, Ribera, Massimo Stanzione, Guido Reni e Luca Giordano nella Cappella del Tesoro. Nelle sale intorno al luminoso Chiostro Grande ha sede il Museo Nazionale di San Martino, che oltre alla famosa Tavola Strozzi e al panoramico Quarto del Priore ospita la celebre sezione presepiale, dominata dall’ottocentesco Presepe Cuciniello e dalle antiche statue lignee quattrocentesche di San Giovanni a Carbonara.',
    imageKeyword: 'Certosa di San Martino Naples',
    archetype: 'church',
  },
  {
    id: 'eremo-camaldoli',
    order: 34,
    name: 'Eremo e Parco dei Camaldoli',
    zone: 'Vomero e Camaldoli',
    subLocation: 'Collina dei Camaldoli',
    era: 'XVI secolo · Spiritualità eremitica e Paesaggio flegreo',
    keyFigures: 'Monaci camaldolesi, Domenico Fontana',
    visualDescription:
      'Il punto più elevato di Napoli a quattrocentocinquantasette metri di altitudine, immerso nel silenzio dei boschi sopra i Campi Flegrei.',
    highlights: [
      'Belvedere naturale più alto di Napoli a 457 metri sul livello del mare',
      'Complesso eremitico costruito nel 1585 sull’orlo del cratere boscoso',
      'Sentieri del Parco Urbano dei Camaldoli tra castagneti e panorami sui Campi Flegrei',
    ],
    culturalCuriosity:
      'Costruito nel 1585 lontano dal frastuono urbano, l’Eremo segna l’ultimo lembo della collina napoletana: nelle giornate più limpide lo sguardo spazia contemporaneamente dal Vesuvio e dalla Penisola Sorrentina fino al promontorio di Gaeta.',
    audioText:
      'Concludiamo il nostro itinerario raggiungendo il punto più elevato dell’intera città di Napoli, a quattrocentocinquantasette metri sopra il livello del mare: l’Eremo dei Camaldoli. Costruito nel 1585 dai monaci camaldolesi sul ciglio boscoso della collina, questo luogo di raccoglimento e silenzio segna l’ultimo lembo del tessuto urbano e invita a immergersi nei sentieri verdi del vicino Parco dei Camaldoli. Dal celebre belvedere dell’Eremo, sospeso tra il cielo e il mare, si apre un panorama grandioso che abbraccia l’intero Golfo di Napoli, le isole di Capri, Ischia e Procida e la distesa vulcanica dei Campi Flegrei, offrendo il saluto perfetto a questa città millenaria da vivere con tutti i sensi.',
    imageKeyword: 'Eremo dei Camaldoli Naples',
    archetype: 'park',
  },
];
