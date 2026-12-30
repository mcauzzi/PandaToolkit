/* Le ricette. Per aggiungerne una basta una voce qui (e il nome nella descrizione in tools.json, così la home la trova).
   ing: [id, quantità per "per" porzioni, unità, nome, gruppo?]
     unità: "g", "ml", "l", "cucchiaio", "cucchiaino", "pizzico", oppure ["singolare","plurale"] per i pezzi
   passi: [titolo, testo, minuti?]; nel testo {id} diventa la quantità ricalcolata
   dosi: cosa è cambiato rispetto alla versione di partenza, e perché */
const RICETTE = {
  carbonara: {
    nome: "Spaghetti alla carbonara", emoji: "🥚", tipo: "Primi", per: 4, unita: ["porzione", "porzioni"], tempo: "25 min",
    intro: "Guanciale, tuorli, pecorino e parmigiano. Cremosa, senza panna.",
    ing: [
      ["pasta", 400, "g", "spaghetti o rigatoni"],
      ["guanciale", 200, "g", "guanciale"],
      ["tuorli", 4, ["tuorlo", "tuorli"], ""],
      ["uovo", 1, ["uovo intero", "uova intere"], ""],
      ["pecorino", 50, "g", "pecorino romano grattugiato"],
      ["parmigiano", 50, "g", "parmigiano reggiano grattugiato"],
      ["pepe", 1, "cucchiaino", "pepe nero macinato fresco"],
      ["acqua", 4, "l", "acqua per la pasta"],
      ["sale", 25, "g", "sale grosso per l'acqua"]
    ],
    passi: [
      ["Crema di uova", "In una ciotola capiente mescola {tuorli} e {uovo} con {pecorino} di pecorino, {parmigiano} di parmigiano e {pepe} di pepe, fino a una crema densa e omogenea."],
      ["Guanciale", "Taglia {guanciale} di guanciale a listarelle e mettilo in padella fredda, senza olio. Scalda a fuoco medio finché è dorato fuori e ancora morbido dentro. Spegni e lascialo nel suo grasso.", 10],
      ["Pasta", "Porta a bollore {acqua} d'acqua con {sale} di sale grosso. Cuoci {pasta} di pasta fino a 2 minuti prima del tempo indicato e tieni da parte due mestoli di acqua di cottura.", 8],
      ["Insaporisci", "Versa la pasta nella padella del guanciale, a fiamma bassissima, e mescola un minuto perché prenda il grasso.", 1],
      ["Manteca fuori dal fuoco", "Togli la padella dal fuoco e aspetta qualche secondo. Versa la crema con un mestolino di acqua di cottura e mescola senza fermarti: basta il calore della pasta. Aggiungi acqua poca alla volta, finché è vellutata."],
      ["Servi", "Subito, con altro pecorino e pepe a piacere."]
    ],
    note: ["Il tuorlo comincia ad addensare a 65 °C e a 70 °C è solido: se la padella scotta ancora, aspetta.", "Regola per le uova: un tuorlo a testa, più un uovo intero ogni 4 persone."],
    dosi: ["Pepe: da 2 cucchiaini a 1 nella crema, più quello a piacere nel piatto.", "Temperatura delle uova: il limite era 80 °C, ma il tuorlo è già solido a 70.", "Il pecorino per servire è a parte: prima il passo finale richiamava di nuovo tutti i 50 g della crema.", "Sale dell'acqua: 25 g in 4 litri, come nella gricia, al posto di un cucchiaio senza la quantità d'acqua."]
  },
  amatriciana: {
    nome: "Amatriciana", emoji: "🍅", tipo: "Primi", per: 4, unita: ["porzione", "porzioni"], tempo: "35 min",
    intro: "Guanciale, pomodoro, pecorino. Niente cipolla, niente aglio.",
    ing: [
      ["pasta", 400, "g", "spaghetti o bucatini"],
      ["guanciale", 150, "g", "guanciale, a listarelle spesse"],
      ["pelati", 400, "g", "pomodori pelati (San Marzano se possibile)"],
      ["pecorino", 80, "g", "pecorino romano grattugiato"],
      ["vino", 50, "ml", "vino bianco secco"],
      ["peperoncino", 1, ["peperoncino secco", "peperoncini secchi"], ""],
      ["pepe", 0.5, "cucchiaino", "pepe nero macinato"],
      ["acqua", 4, "l", "acqua per la pasta"],
      ["sale", 25, "g", "sale grosso per l'acqua"]
    ],
    passi: [
      ["Guanciale", "In una padella di ferro o acciaio, senza olio, metti {guanciale} di guanciale a fuoco medio-basso con {peperoncino}, sbriciolato. Lascia sciogliere il grasso finché è dorato fuori e morbido dentro.", 8],
      ["Sfuma", "Versa {vino} di vino e fallo evaporare. Togli il guanciale con una schiumarola e tienilo da parte, così resta croccante. Il grasso resta in padella.", 1],
      ["Sugo", "Schiaccia {pelati} di pelati con una forchetta nel grasso del guanciale e cuoci a fuoco medio finché il sugo si restringe. Assaggia prima di salare.", 15],
      ["Pasta", "Intanto porta a bollore {acqua} d'acqua con {sale} di sale grosso. Cuoci {pasta} di pasta e scolala un paio di minuti prima del tempo indicato, tenendo un mestolo di acqua di cottura.", 10],
      ["Manteca", "Rimetti il guanciale nel sugo, unisci la pasta e falla saltare con un goccio di acqua di cottura. Fuori dal fuoco aggiungi gran parte dei {pecorino} di pecorino e {pepe} di pepe.", 1],
      ["Servi", "Finisci con il pecorino rimasto e una macinata di pepe."]
    ],
    note: ["Ad Amatrice si usano gli spaghetti, a Roma i bucatini.", "Se il guanciale è molto magro, un filo d'olio all'inizio aiuta."],
    dosi: ["Sale dell'acqua: 25 g in 4 litri, come nella gricia, al posto di un cucchiaio senza la quantità d'acqua.", "Il resto torna: la ricetta della Pro Loco di Amatrice dà 125 g di guanciale, 400 g di pelati e 100 g di pecorino per 500 g di pasta. Qui il guanciale è un po' più abbondante."]
  },
  gricia: {
    nome: "Pasta alla gricia", emoji: "🧀", tipo: "Primi", per: 4, unita: ["porzione", "porzioni"], tempo: "30 min",
    intro: "Guanciale, pecorino romano e pepe, legati dall'acqua di cottura.",
    ing: [
      ["pasta", 400, "g", "rigatoni o mezze maniche"],
      ["guanciale", 200, "g", "guanciale"],
      ["pecorino", 100, "g", "pecorino romano DOP grattugiato fine"],
      ["pepe", 2, "cucchiaino", "pepe nero in grani"],
      ["acqua", 4, "l", "acqua per la pasta"],
      ["sale", 25, "g", "sale grosso per l'acqua"]
    ],
    passi: [
      ["Prepara il guanciale", "Togli la cotenna e la parte esterna pepata da {guanciale} di guanciale, poi taglialo a listarelle di circa 1 cm."],
      ["Acqua", "Porta a bollore {acqua} d'acqua con {sale} di sale grosso. Non di più: pecorino e guanciale sono già sapidi."],
      ["Rosola", "Metti il guanciale in una padella larga, a freddo e senza olio, e accendi a fuoco medio-basso, finché il grasso è trasparente e la carne dorata ma morbida. Se il grasso è troppo, togline metà.", 10],
      ["Pepe", "Pesta {pepe} di pepe, tostalo 30 secondi in un pentolino e aggiungi un mestolo di acqua di cottura, per farne un'infusione."],
      ["Pasta", "Cuoci {pasta} di pasta e scolala 2 o 3 minuti prima del tempo indicato. Tieni da parte abbondante acqua di cottura.", 11],
      ["Finisci in padella", "Passa la pasta nella padella con il guanciale, l'infusione di pepe e un mestolo d'acqua. Fuoco vivo finché è al dente e il fondo si è legato.", 2.5],
      ["Manteca", "Spegni e aspetta un minuto. Aggiungi {pecorino} di pecorino poco alla volta, mescolando con energia, con l'acqua di cottura che serve per una crema lucida. Servi subito."]
    ],
    note: ["Se la padella è troppo calda il pecorino fila e fa grumi. In alternativa sbatti prima il pecorino con poca acqua di cottura tiepida e uniscilo a fuoco spento."],
    dosi: []
  },
  onigiri: {
    nome: "Onigiri tonno e maionese", emoji: "🍙", tipo: "Giappone", per: 6, unita: ["onigiri", "onigiri"], tempo: "1 h 15",
    intro: "Il triangolo di riso giapponese, ripieno e avvolto nell'alga nori.",
    ing: [
      ["riso", 300, "g", "riso giapponese a chicco corto"],
      ["acqua", 360, "ml", "acqua per la cottura"],
      ["sale", 1, "cucchiaino", "sale fino, per le mani"],
      ["tonno", 80, "g", "tonno sott'olio sgocciolato"],
      ["maionese", 2, "cucchiaio", "maionese (meglio Kewpie)"],
      ["soia", 1, "cucchiaino", "salsa di soia"],
      ["nori", 2, ["foglio di alga nori, a strisce", "fogli di alga nori, a strisce"], ""]
    ],
    passi: [
      ["Lava il riso", "Sciacqua {riso} di riso in acqua fredda strofinandolo con le mani. Cambia l'acqua 4 o 5 volte, finché è quasi limpida."],
      ["Ammollo", "Scola il riso, mettilo in pentola con {acqua} d'acqua e lascialo in ammollo.", 30],
      ["Cottura", "Porta a bollore a fuoco medio-alto, poi abbassa al minimo, copri e cuoci senza aprire.", 15],
      ["Riposo", "Spegni e lascia riposare coperto.", 10],
      ["Ripieno", "Mescola {tonno} di tonno con {maionese} di maionese e {soia} di salsa di soia."],
      ["Intiepidisci", "Sposta il riso in una ciotola larga e smuovilo con la spatola a tagli, senza schiacciarlo. Deve essere caldo ma maneggiabile.", 5],
      ["Modella", "Bagnati le mani e strofinaci un pizzico di sale. Prendi circa 110 g di riso, fai un incavo, metti un cucchiaio di ripieno e richiudi. Pressa ruotando finché diventa un triangolo compatto. Ribagnati le mani ogni volta."],
      ["Nori", "Avvolgi la base con una striscia di nori. Se li mangi dopo, aggiungila al momento, così resta croccante."]
    ],
    note: ["Il riso deve essere giapponese o da sushi: quello da risotto si sfalda.", "Altri ripieni: salmone grigliato, umeboshi, okaka (katsuobushi con soia).", "Con tonno e maionese non lasciarli più di 2 ore a temperatura ambiente. In frigo si conservano ma il riso indurisce."],
    dosi: ["Riso per pezzo: da 75 a 110 g. Con 300 g di riso crudo ne ottieni circa 660 g cotto, cioè 6 pezzi da 110 g; con 75 g ne sarebbero usciti quasi 9.", "Ripieno per pezzo: da un cucchiaino a un cucchiaio, altrimenti ne avanzava più di metà.", "Conservazione: da \"qualche ora\" fuori frigo a 2 ore al massimo, perché ci sono tonno e maionese."]
  },
  bun: {
    nome: "Bun da hamburger senza impasto", emoji: "🍔", tipo: "Lievitati", per: 8, unita: ["bun", "bun"], tempo: "2 h 45 + raffreddamento",
    intro: "Una ciotola, un cucchiaio, niente planetaria: 15 minuti di lavoro, il resto è attesa. Bun da circa 95 g.",
    ing: [
      ["farina", 400, "g", "farina 0 forte o manitoba (12-13% di proteine)"],
      ["latte", 250, "ml", "latte intero tiepido"],
      ["uovo", 1, ["uovo medio", "uova medie"], ""],
      ["burro", 40, "g", "burro fuso, intiepidito"],
      ["zucchero", 25, "g", "zucchero"],
      ["lievito", 7, "g", "lievito di birra secco"],
      ["sale", 8, "g", "sale fino"],
      ["latte2", 1, "cucchiaio", "latte per spennellare"],
      ["sesamo", 1, "cucchiaio", "semi di sesamo (facoltativi)"]
    ],
    passi: [
      ["Mescola tutto", "In una ciotola grande mescola {latte} di latte, {uovo}, {burro} di burro, {zucchero} di zucchero e {lievito} di lievito. Aggiungi {farina} di farina e {sale} di sale e gira con un cucchiaio 1 o 2 minuti, finché non vedi più farina asciutta. Deve restare appiccicoso: non aggiungere farina."],
      ["Riposo breve", "Copri e lascia riposare.", 15],
      ["Pieghe e lievitazione", "Con le mani bagnate tira i bordi verso il centro 8-10 volte, direttamente nella ciotola. Copri e lascia lievitare fino al raddoppio.", 75],
      ["Forma i bun", "Rovescia su un piano poco infarinato e dividi in pezzi da circa 95 g. Chiudi i lembi sotto, arrotola a palla e schiaccia leggermente. Disponi su carta forno, ben distanziati."],
      ["Seconda lievitazione", "Copri e lascia gonfiare 40-45 minuti. Verso la fine scalda il forno a 190 °C statico.", 45],
      ["Cottura", "Spennella con {latte2} di latte, cospargi con {sesamo} di sesamo e cuoci 15-18 minuti, finché sono dorati (circa 90 °C al cuore).", 16],
      ["Raffreddamento", "Copri con un canovaccio, così la crosta resta morbida, e aspetta prima di tagliare.", 30]
    ],
    note: ["Per il giorno dopo: 3 g di lievito secco ogni 400 g di farina e, dopo le pieghe, ciotola coperta in frigo per 12-18 ore. Poi forma i bun e allunga la seconda lievitazione a 1 h 15 - 1 h 30.", "Si congelano bene, già tagliati, fino a 2 mesi."],
    dosi: ["Dosi invariate. Il tempo totale di 2 h 45 non contava i 30 minuti di raffreddamento."]
  },
  pandoro: {
    nome: "Pandoro fatto in casa", emoji: "🎄", tipo: "Lievitati", per: 10, unita: ["porzione", "porzioni"], tempo: "16-18 h",
    intro: "Con lievito di birra, tre impasti e sfogliatura. Le dosi per 10 porzioni sono per uno stampo a stella da 1 kg.",
    ing: [
      ["lievito", 15, "g", "lievito di birra fresco", "Lievitino"],
      ["farina1", 50, "g", "farina manitoba", "Lievitino"],
      ["acqua", 60, "ml", "acqua tiepida", "Lievitino"],
      ["zucchero1", 5, "g", "zucchero", "Lievitino"],
      ["tuorlo", 1, ["tuorlo", "tuorli"], "", "Lievitino"],
      ["farina2", 150, "g", "farina manitoba", "Primo impasto"],
      ["zucchero2", 20, "g", "zucchero", "Primo impasto"],
      ["uovo", 1, ["uovo intero", "uova intere"], "", "Primo impasto"],
      ["latte", 20, "ml", "latte tiepido", "Primo impasto"],
      ["burro1", 30, "g", "burro morbido", "Primo impasto"],
      ["farina3", 300, "g", "farina manitoba", "Secondo impasto"],
      ["zucchero3", 130, "g", "zucchero", "Secondo impasto"],
      ["uova", 2, ["uovo intero", "uova intere"], "", "Secondo impasto"],
      ["tuorli", 2, ["tuorlo", "tuorli"], "", "Secondo impasto"],
      ["vaniglia", 1, ["bacca di vaniglia, i semi", "bacche di vaniglia, i semi"], "", "Secondo impasto"],
      ["limone", 1, ["limone non trattato, la scorza", "limoni non trattati, la scorza"], "", "Secondo impasto"],
      ["sale", 4, "g", "sale", "Secondo impasto"],
      ["burro2", 170, "g", "burro freddo", "Sfogliatura e finitura"],
      ["burro3", 15, "g", "burro per lo stampo", "Sfogliatura e finitura"],
      ["velo", 30, "g", "zucchero a velo", "Sfogliatura e finitura"]
    ],
    passi: [
      ["Lievitino", "Sciogli {lievito} di lievito in {acqua} d'acqua tiepida con {zucchero1} di zucchero. Aggiungi {tuorlo} e {farina1} di farina e mescola fino a una pastella densa. Copri e lascia raddoppiare a 26-28 °C.", 60],
      ["Primo impasto", "Unisci al lievitino {farina2} di farina, {zucchero2} di zucchero, {uovo} e {latte} di latte. Impasta finché è liscio, poi aggiungi {burro1} di burro poco alla volta. Copri e lascia raddoppiare.", 120],
      ["Secondo impasto", "Aggiungi {farina3} di farina, {uova} e {tuorli} uno alla volta, poi {zucchero3} di zucchero in più riprese, vaniglia, scorza di limone e infine {sale} di sale. Impasta 15-20 minuti in planetaria con il gancio, finché è lucido, elastico e si stacca dalle pareti. Avvolgi nella pellicola e metti in frigo.", 60],
      ["Panetto di burro", "Batti {burro2} di burro freddo tra due fogli di carta forno fino a un quadrato di circa 15 cm, plastico ma freddo. Tienilo in frigo finché l'impasto è pronto."],
      ["Prima piega", "Stendi l'impasto in un quadrato grande il doppio del burro, mettici il burro ruotato di 45° e chiudi i lembi a busta. Stendi in un rettangolo, piega in tre e rimetti in frigo.", 30],
      ["Seconda piega", "Stendi di nuovo a rettangolo, piega in tre e riporta in frigo.", 30],
      ["Terza piega", "Ripeti un'ultima volta stesura e piega a tre, poi ancora frigo.", 30],
      ["Formatura", "Imburra bene lo stampo con {burro3} di burro. Forma una palla tesa ripiegando i bordi sotto e mettila nello stampo con la chiusura verso l'alto: diventerà la base."],
      ["Lievitazione finale", "Copri e lascia lievitare a 24-26 °C (forno spento con la luce accesa) finché la cupola arriva al bordo. Di solito 8-10 ore, ma guarda il volume e non l'orologio.", 540],
      ["Cottura", "Lascia scoperto 15 minuti a temperatura ambiente. Inforna in basso, forno statico a 170 °C per 15 minuti, poi 160 °C per altri 40-45. Se scurisce troppo coprilo con alluminio. È cotto a 92-94 °C al cuore.", 60],
      ["Raffreddamento", "Lascialo intiepidire nello stampo circa un'ora, poi sformalo su una gratella. Il giorno dopo è più buono. Prima di servire spolvera con {velo} di zucchero a velo.", 60]
    ],
    note: ["Il burro della sfogliatura deve avere la stessa consistenza dell'impasto: troppo duro si spezza, troppo morbido viene assorbito e perdi gli strati. Se in cucina fa caldo, allunga i riposi in frigo.", "Se cambi le porzioni cambia anche lo stampo: con uno da 750 g usa 7-8 porzioni e controlla la cottura prima."],
    dosi: ["Liquidi: l'acqua del lievitino passa da 30 a 60 ml e nel primo impasto entrano 20 ml di latte. Con 500 g di farina, 30 ml erano pochi: ricette simili da 1 kg, con le stesse 3 uova intere, ne usano 70-90 ml ogni 450-500 g. Correzione fatta sul confronto, non ancora provata in forno."]
  },
  cioccolata: {
    nome: "Cioccolata calda densa", emoji: "☕", tipo: "Dolci", per: 2, unita: ["tazza", "tazze"], tempo: "15 min",
    intro: "All'italiana, densa e cremosa, con fondente al 70%.",
    ing: [
      ["latte", 500, "ml", "latte intero"],
      ["cioccolato", 100, "g", "cioccolato fondente 70%"],
      ["amido", 15, "g", "amido di mais (maizena)"],
      ["zucchero", 2, "cucchiaio", "zucchero"],
      ["sale", 1, "pizzico", "sale"]
    ],
    passi: [
      ["Trita il cioccolato", "Trita finemente {cioccolato} di cioccolato: a pezzi piccoli si scioglie senza grumi."],
      ["Sciogli l'amido", "In un pentolino, a freddo, mescola {amido} di amido e {zucchero} di zucchero con un paio di cucchiai presi dai {latte} di latte, finché non ci sono grumi. Poi aggiungi il resto del latte e {sale} di sale."],
      ["Scalda il latte", "Fuoco medio-basso, mescolando con la frusta, finché è caldo e inizia a fumare.", 4],
      ["Aggiungi il cioccolato", "Abbassa il fuoco, unisci il cioccolato e mescola finché è sciolto e liscio.", 1],
      ["Fai addensare", "Porta a un leggero sobbollire e mescola senza fermarti, finché vela il cucchiaio. Togli dal fuoco: raffreddandosi si addensa ancora.", 3]
    ],
    note: ["Il 70% è piuttosto amaro: assaggia e aggiusta lo zucchero alla fine.", "Più liquida, stile nordico: niente amido e 300 ml di latte ogni 50 g di cioccolato.", "Un goccio di panna o un pizzico di cannella la rendono più ricca."],
    dosi: ["Amido: da 10 a 15 g. Per 500 ml di latte le ricette di cioccolata densa ne usano 15-20.", "Cottura: ora deve sobbollire piano per 2-3 minuti. Prima non si parlava di bollore, ma l'amido di mais addensa del tutto solo poco sotto i 100 °C."]
  }
};
