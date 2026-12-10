const prodotti = [
  {
    id: "SOIN-FAS-CLA-01",
    nome: "Fasciatoio Classico",
    categoria: "Fasciatoi",
    descrizione: "Fasciatoio classico Sogniintrecciati realizzato a mano con base in legno naturale di pioppo di Categoria A e corda in cotone riciclata certificata Oeko-Tex Standard 100 di classe 1. Include materassino in gommapiuma sfoderabile, lavabile e anallergico (altezza 3cm) prodotto in Italia. Targhetta in legno con incisione del nome in omaggio. Realizzabile con o senza manici. Spedizione in tutta Italia a 8€.",
    colori: "Fino a 3 colori",
    dimensioni: "70x35cm (altezza 12/13cm)",
    prezzo: 130,
    immagine: "SOIN-FAS-CLA-01.jpg"
  },
  {
    id: "SOIN-FAS-CLA-02",
    nome: "Fasciatoio Classico",
    categoria: "Fasciatoi",
    descrizione: "Fasciatoio classico Sogniintrecciati realizzato a mano con base in legno naturale di pioppo di Categoria A e corda in cotone riciclata certificata Oeko-Tex Standard 100 di classe 1. Include materassino in gommapiuma sfoderabile, lavabile e anallergico (altezza 3cm) prodotto in Italia. Targhetta in legno con incisione del nome in omaggio. Realizzabile con o senza manici. Spedizione in tutta Italia a 8€.",
    colori: "Fino a 3 colori",
    dimensioni: "70x40cm (altezza 12/13cm)",
    prezzo: 140,
    immagine: "SOIN-FAS-CLA-02.jpg"
  },
  {
    id: "SOIN-FAS-CLA-03",
    nome: "Fasciatoio Classico",
    categoria: "Fasciatoi",
    descrizione: "Fasciatoio classico Sogniintrecciati realizzato a mano con base in legno naturale di pioppo di Categoria A e corda in cotone riciclata certificata Oeko-Tex Standard 100 di classe 1. Include materassino in gommapiuma sfoderabile, lavabile e anallergico (altezza 3cm) prodotto in Italia. Targhetta in legno con incisione del nome in omaggio. Realizzabile con o senza manici. Spedizione in tutta Italia a 8€.",
    colori: "Fino a 3 colori",
    dimensioni: "80x40cm (altezza 12/13cm)",
    prezzo: 150,
    immagine: "SOIN-FAS-CLA-03.jpg"
  },
  {
    id: "SOIN-FAS-COM-01",
    nome: "Fasciatoio Comodo",
    categoria: "Fasciatoi",
    descrizione: "Fasciatoio modello Comodo con piedini, intrecciato a mano con base in legno di pioppo Cat. A e corda in cotone riciclata Oeko-Tex. Include materassino in gommapiuma sfoderabile e anallergico (h 3cm) e targhetta in legno con incisione nome in omaggio. Realizzabile con o senza manici. Spedizione in tutta Italia 8€.",
    colori: "Fino a 2 colori",
    dimensioni: "70x35cm (altezza ai piedini 6cm)",
    prezzo: 130,
    immagine: "SOIN-FAS-COM-01.jpg"
  },
  {
    id: "SOIN-FAS-COM-02",
    nome: "Fasciatoio Comodo",
    categoria: "Fasciatoi",
    descrizione: "Fasciatoio modello Comodo con piedini, intrecciato a mano con base in legno di pioppo Cat. A e corda in cotone riciclata Oeko-Tex. Include materassino in gommapiuma sfoderabile e anallergico (h 3cm) e targhetta in legno con incisione nome in omaggio. Realizzabile con o senza manici. Spedizione in tutta Italia 8€.",
    colori: "Fino a 2 colori",
    dimensioni: "70x40cm (altezza ai piedini 6cm)",
    prezzo: 140,
    immagine: "SOIN-FAS-COM-02.jpg"
  },
  {
    id: "SOIN-FAS-COM-03",
    nome: "Fasciatoio Comodo",
    categoria: "Fasciatoi",
    descrizione: "Fasciatoio modello Comodo con piedini, intrecciato a mano con base in legno di pioppo Cat. A e corda in cotone riciclata Oeko-Tex. Include materassino in gommapiuma sfoderabile e anallergico (h 3cm) e targhetta in legno con incisione nome in omaggio. Realizzabile con o senza manici. Spedizione in tutta Italia 8€.",
    colori: "Fino a 2 colori",
    dimensioni: "80x40cm (altezza ai piedini 6cm)",
    prezzo: 150,
    immagine: "SOIN-FAS-COM-03.jpg"
  },
  {
    id: "SOIN-FAS-VAS-01",
    nome: "Fasciatoio a Vassoio",
    categoria: "Fasciatoi",
    descrizione: "Fasciatoio a vassoio compatto ed elegante, perfetto per ogni superficie. Realizzato a mano con base in legno di pioppo Cat. A e corda in cotone certificata Oeko-Tex. Include materasso in gommapiuma da 3cm anallergico e targhetta con nome in omaggio. Spedizione in tutta Italia 8€.",
    colori: "Fino a 2 colori",
    dimensioni: "Vassoio 70x35cm (altezza 6cm)",
    prezzo: 85,
    immagine: "SOIN-FAS-VAS-01.jpg"
  },
  {
    id: "SOIN-FAS-VAS-02",
    nome: "Fasciatoio a Vassoio",
    categoria: "Fasciatoi",
    descrizione: "Fasciatoio a vassoio compatto ed elegante, perfetto per ogni superficie. Realizzato a mano con base in legno di pioppo Cat. A e corda in cotone certificata Oeko-Tex. Include materasso in gommapiuma da 3cm anallergico e targhetta con nome in omaggio. Spedizione in tutta Italia 8€.",
    colori: "Fino a 2 colori",
    dimensioni: "Vassoio 70x40cm (altezza 6cm)",
    prezzo: 95,
    immagine: "SOIN-FAS-VAS-02.jpg"
  },
  {
    id: "SOIN-FAS-VAS-03",
    nome: "Fasciatoio a Vassoio",
    categoria: "Fasciatoi",
    descrizione: "Fasciatoio a vassoio compatto ed elegante, perfetto per ogni superficie. Realizzato a mano con base in legno di pioppo Cat. A e corda in cotone certificata Oeko-Tex. Include materasso in gommapiuma da 3cm anallergico e targhetta con nome in omaggio. Spedizione in tutta Italia 8€.",
    colori: "Fino a 2 colori",
    dimensioni: "Vassoio 80x40cm (altezza 6cm)",
    prezzo: 110,
    immagine: "SOIN-FAS-VAS-03.jpg"
  },
  {
    id: "SOIN-CUL-CLA-01",
    nome: "Culla Classica",
    categoria: "Culle",
    descrizione: "Splendida culla classica per neonato intrecciata a mano in corda di cotone riciclata Oeko-Tex Standard 100 e solida base in legno di pioppo Categoria A. Include materasso in gommapiuma sfoderabile, lavabile e anallergico. Targhetta in legno con nome in omaggio. Realizzabile con o senza manici. Spedizione inclusa nel prezzo (OMAGGIO). Accessori extra abbinabili: Supporto a dondolo (+35€), Nappina (+4€), Nome in rilievo (+10€).",
    colori: "Fino a 3 colori",
    dimensioni: "Culla 70x35cm",
    prezzo: 200,
    immagine: "SOIN-CUL-CLA-01.jpg"
  },
  {
    id: "SOIN-CUL-CLA-02",
    nome: "Culla Classica",
    categoria: "Culle",
    descrizione: "Splendida culla classica per neonato intrecciata a mano in corda di cotone riciclata Oeko-Tex Standard 100 e solida base in legno di pioppo Categoria A. Include materasso in gommapiuma sfoderabile, lavabile e anallergico. Targhetta in legno con nome in omaggio. Realizzabile con o senza manici. Spedizione inclusa nel prezzo (OMAGGIO). Accessori extra abbinabili: Supporto a dondolo (+35€), Nappina (+4€), Nome in rilievo (+10€).",
    colori: "Fino a 3 colori",
    dimensioni: "Culla 80x35cm",
    prezzo: 250,
    immagine: "SOIN-CUL-CLA-02.jpg"
  },
  {
    id: "SOIN-CUL-CAP-01",
    nome: "Culla con Cappotta",
    categoria: "Culle",
    descrizione: "Elegante culla artigianale dotata di cappottina protettiva, intrecciata a mano in corda di cotone Oeko-Tex e base in legno di pioppo Cat. A. Comprensiva di materasso in gommapiuma anallergico, targhetta in legno con incisione del nome e Nappa grande in OMAGGIO. Realizzabile con o senza manici, ed opzione treccia sulla cappottina. Spedizione OMAGGIO. Accessori extra: Supporto a dondolo (+35€), Nome in rilievo (+10€).",
    colori: "Fino a 3 colori",
    dimensioni: "Culla 70x35cm",
    prezzo: 240,
    immagine: "SOIN-CUL-CAP-01.jpg"
  },
  {
    id: "SOIN-CUL-CAP-02",
    nome: "Culla con Cappotta",
    categoria: "Culle",
    descrizione: "Elegante culla artigianale dotata di cappottina protettiva, intrecciata a mano in corda di cotone Oeko-Tex e base in legno di pioppo Cat. A. Comprensiva di materasso in gommapiuma anallergico, targhetta in legno con incisione del nome e Nappa grande in OMAGGIO. Realizzabile con o senza manici, ed opzione treccia sulla cappottina. Spedizione OMAGGIO. Accessori extra: Supporto a dondolo (+35€), Nome in rilievo (+10€).",
    colori: "Fino a 3 colori",
    dimensioni: "Culla 80x35cm",
    prezzo: 280,
    immagine: "SOIN-CUL-CAP-02.jpg"
  },
  {
    id: "SOIN-CES-TOQ-01",
    nome: "Cestino Tondo / Quadrato",
    categoria: "Cestini",
    descrizione: "Cestino svuotatasche o portaoggetti artigianale, modello Tondo o Quadrato. Base in legno di pioppo Cat. A e corda in cotone riciclata certificata Oeko-Tex. Con o senza manici. Spedizione 8€. Possibilità di aggiungere: Targhetta nome (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "10cm (o 10x10cm)",
    prezzo: 15,
    immagine: "SOIN-CES-TOQ-01.jpg"
  },
  {
    id: "SOIN-CES-TOQ-02",
    nome: "Cestino Tondo / Quadrato",
    categoria: "Cestini",
    descrizione: "Cestino svuotatasche o portaoggetti artigianale, modello Tondo o Quadrato. Base in legno di pioppo Cat. A e corda in cotone riciclata certificata Oeko-Tex. Con o senza manici. Spedizione 8€. Possibilità di aggiungere: Targhetta nome (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "15cm (o 15x15cm)",
    prezzo: 20,
    immagine: "SOIN-CES-TOQ-02.jpg"
  },
  {
    id: "SOIN-CES-TOQ-03",
    nome: "Cestino Tondo / Quadrato",
    categoria: "Cestini",
    descrizione: "Cestino svuotatasche o portaoggetti artigianale, modello Tondo o Quadrato. Base in legno di pioppo Cat. A e corda in cotone riciclata certificata Oeko-Tex. Con o senza manici. Spedizione 8€. Possibilità di aggiungere: Targhetta nome (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "20cm (o 20x20cm)",
    prezzo: 25,
    immagine: "SOIN-CES-TOQ-03.jpg"
  },
  {
    id: "SOIN-CES-TOQ-04",
    nome: "Cestino Tondo / Quadrato",
    categoria: "Cestini",
    descrizione: "Cestino portaoggetti artigianale, modello Tondo o Quadrato. Base in legno di pioppo Cat. A e corda Oeko-Tex. Consigliato l'accessorio Nome in rilievo per questa misura. Spedizione 8€. Accessori: Targhetta (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "25cm (o 25x25cm)",
    prezzo: 35,
    immagine: "SOIN-CES-TOQ-04.jpg"
  },
  {
    id: "SOIN-CES-TOQ-05",
    nome: "Cestino Tondo / Quadrato",
    categoria: "Cestini",
    descrizione: "Cestino portaoggetti artigianale, modello Tondo o Quadrato. Base in legno di pioppo Cat. A e corda Oeko-Tex. Consigliato l'accessorio Nome in rilievo per questa misura. Spedizione 8€. Accessori: Targhetta (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "30cm (o 30x30cm)",
    prezzo: 45,
    immagine: "SOIN-CES-TOQ-05.jpg"
  },
  {
    id: "SOIN-CES-TOQ-06",
    nome: "Cestino Tondo / Quadrato",
    categoria: "Cestini",
    descrizione: "Cestino portaoggetti artigianale, modello Tondo o Quadrato. Base in legno di pioppo Cat. A e corda Oeko-Tex. Consigliato l'accessorio Nome in rilievo per questa misura. Spedizione 8€. Accessori: Targhetta (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "35cm (o 35x35cm)",
    prezzo: 55,
    immagine: "SOIN-CES-TOQ-06.jpg"
  },
  {
    id: "SOIN-CES-TOQ-07",
    nome: "Cestino Tondo / Quadrato",
    categoria: "Cestini",
    descrizione: "Cestino grande portaoggetti artigianale, modello Tondo o Quadrato. Ideale per l'organizzazione della cameretta. Base in legno di pioppo Cat. A e corda cotone Oeko-Tex. Spedizione 8€. Extra: Targhetta (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "40cm (o 40x40cm)",
    prezzo: 60,
    immagine: "SOIN-CES-TOQ-07.jpg"
  },
  {
    id: "SOIN-CES-OVA-01",
    nome: "Cestino Ovale",
    categoria: "Cestini",
    descrizione: "Cestino portaoggetti di forma ovale, realizzato a mano in corda di cotone riciclata certificata Oeko-Tex con base in legno naturale di pioppo. Pratico e decorativo. Spedizione 8€. Extra: Targhetta nome (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "18x12cm",
    prezzo: 24,
    immagine: "SOIN-CES-OVA-01.jpg"
  },
  {
    id: "SOIN-CES-OVA-02",
    nome: "Cestino Ovale",
    categoria: "Cestini",
    descrizione: "Cestino portaoggetti di forma ovale, realizzato a mano in corda di cotone riciclata certificata Oeko-Tex con base in legno naturale di pioppo. Pratico e decorativo. Spedizione 8€. Extra: Targhetta nome (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "24x16cm",
    prezzo: 32,
    immagine: "SOIN-CES-OVA-02.jpg"
  },
  {
    id: "SOIN-CES-OVA-03",
    nome: "Cestino Ovale",
    categoria: "Cestini",
    descrizione: "Cestino portaoggetti di forma ovale, realizzato a mano in corda di cotone riciclata certificata Oeko-Tex con base in legno naturale di pioppo. Pratico e decorativo. Spedizione 8€. Extra: Targhetta nome (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "30x20cm",
    prezzo: 38,
    immagine: "SOIN-CES-OVA-03.jpg"
  },
  {
    id: "SOIN-CES-RET-01",
    nome: "Cestino Rettangolare",
    categoria: "Cestini",
    descrizione: "Cestino portaoggetti di forma rettangolare, intrecciato finemente a mano. Base in legno naturale di pioppo Cat. A e corda in cotone certificata Oeko-Tex. Spedizione 8€. Extra disp.: Targhetta nome (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "22x14cm",
    prezzo: 24,
    immagine: "SOIN-CES-RET-01.jpg"
  },
  {
    id: "SOIN-CES-RET-02",
    nome: "Cestino Rettangolare (Portapannolini)",
    categoria: "Cestini",
    descrizione: "Cestino rettangolare intrecciato a mano, ideale e vivamente consigliato come elegante portapannolini da tenere sul fasciatoio. Base in legno e corda di cotone Oeko-Tex. Spedizione 8€. Extra disp.: Targhetta (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "24x17cm",
    prezzo: 32,
    immagine: "SOIN-CES-RET-02.jpg"
  },
  {
    id: "SOIN-CES-RET-03",
    nome: "Cestino Rettangolare",
    categoria: "Cestini",
    descrizione: "Cestino portaoggetti rettangolare grande, capiente e robusto per l'organizzazione dei prodotti del bebè. Base in legno di pioppo Cat. A e corda cotone Oeko-Tex. Spedizione 8€. Extra: Targhetta (+5€), Arcobaleno (+6€), Nome in rilievo (+10€), Fiocchetto (Gratis).",
    colori: "Uno o più colori",
    dimensioni: "30x20cm",
    prezzo: 38,
    immagine: "SOIN-CES-RET-03.jpg"
  },
  {
    id: "SOIN-CES-LBU-01",
    nome: "Little Bunny (Cestino da appendere)",
    categoria: "Cestini",
    descrizione: "Simpatico cestino organizer da appendere a forma di coniglietto 'Little Bunny', realizzato interamente a mano in corda di cotone Oeko-Tex di classe 1. Lavabile comodamente in lavatrice con programma delicato. Spedizione 8€. Extra: Targhetta (+5€), Arcobaleno (+6€).",
    colori: "Uno o più colori",
    dimensioni: "15x15cm circa",
    prezzo: 25,
    immagine: "SOIN-CES-LBU-01.jpg"
  },
  {
    id: "SOIN-CES-LBU-02",
    nome: "Little Bunny (Cestino da appendere)",
    categoria: "Cestini",
    descrizione: "Simpatico cestino organizer da appendere a forma di coniglietto 'Little Bunny', realizzato interamente a mano in corda di cotone Oeko-Tex di classe 1. Lavabile comodamente in lavatrice con programma delicato. Spedizione 8€. Extra: Targhetta (+5€), Arcobaleno (+6€).",
    colori: "Uno o più colori",
    dimensioni: "18x18cm circa",
    prezzo: 30,
    immagine: "SOIN-CES-LBU-02.jpg"
  },
  {
    id: "SOIN-CNC-TON-01",
    nome: "Cesta Nascita / Porta Confettate Tonda",
    categoria: "Ceste Nascita e Confettate",
    descrizione: "Elegante cesta tonda (altezza 15cm) ideale come porta confettate o cesta nascita regalo. Realizzata a mano con base in legno di pioppo Cat. A e corda cotone Oeko-Tex. Targhetta con incisione nome inclusa in OMAGGIO. Il prezzo INCLUDE la spedizione. Extra: Arcobaleno (+6€), Nome in rilievo (+10€).",
    colori: "Uno o più colori",
    dimensioni: "35cm (altezza 15cm)",
    prezzo: 65,
    immagine: "SOIN-CNC-TON-01.jpg"
  },
  {
    id: "SOIN-CNC-TON-02",
    nome: "Cesta Nascita / Porta Confettate Tonda",
    categoria: "Ceste Nascita e Confettate",
    descrizione: "Elegante cesta tonda (altezza 15cm) ideale come porta confettate o cesta nascita regalo. Realizzata a mano con base in legno di pioppo Cat. A e corda cotone Oeko-Tex. Targhetta con incisione nome inclusa in OMAGGIO. Il prezzo INCLUDE la spedizione. Extra: Arcobaleno (+6€), Nome in rilievo (+10€).",
    colori: "Uno o più colori",
    dimensioni: "40cm (altezza 15cm)",
    prezzo: 70,
    immagine: "SOIN-CNC-TON-02.jpg"
  },
  {
    id: "SOIN-CNC-TON-03",
    nome: "Cesta Nascita / Porta Confettate Tonda",
    categoria: "Ceste Nascita e Confettate",
    descrizione: "Elegante cesta tonda (altezza 15cm) ideale come porta confettate o cesta nascita regalo. Realizzata a mano con base in legno di pioppo Cat. A e corda cotone Oeko-Tex. Targhetta con incisione nome inclusa in OMAGGIO. Il prezzo INCLUDE la spedizione. Extra: Arcobaleno (+6€), Nome in rilievo (+10€).",
    colori: "Uno o più colori",
    dimensioni: "45cm (altezza 15cm)",
    prezzo: 75,
    immagine: "SOIN-CNC-TON-03.jpg"
  },
  {
    id: "SOIN-CNC-TON-04",
    nome: "Cesta Nascita / Porta Confettate Tonda",
    categoria: "Ceste Nascita e Confettate",
    descrizione: "Elegante cesta tonda grande (altezza 15cm) ideale per confettate importanti o come contenitore nascita. Base in legno e corda cotone Oeko-Tex. Targhetta nome in OMAGGIO. Il prezzo INCLUDE la spedizione. Extra: Arcobaleno (+6€), Nome in rilievo (+10€).",
    colori: "Uno o più colori",
    dimensioni: "50cm (altezza 15cm)",
    prezzo: 85,
    immagine: "SOIN-CNC-TON-04.jpg"
  },
  {
    id: "SOIN-CNC-OVA-01",
    nome: "Cesta Nascita / Porta Confettate Ovale",
    categoria: "Ceste Nascita e Confettate",
    descrizione: "Cesta nascita o porta confettate di forma ovale (altezza 15cm) intrecciata interamente a mano in Italia. Base in legno di pioppo Cat. A e corda cotone Oeko-Tex. Nel prezzo è INCLUSA la spedizione e la targhetta nome in OMAGGIO. Extra: Arcobaleno (+6€), Nome in rilievo (+10€).",
    colori: "Uno o più colori",
    dimensioni: "40x30cm (altezza 15cm)",
    prezzo: 65,
    immagine: "SOIN-CNC-OVA-01.jpg"
  },
  {
    id: "SOIN-CNC-OVA-02",
    nome: "Cesta Nascita / Porta Confettate Ovale",
    categoria: "Ceste Nascita e Confettate",
    descrizione: "Cesta nascita o porta confettate di forma ovale (altezza 15cm) intrecciata interamente a mano in Italia. Base in legno di pioppo Cat. A e corda cotone Oeko-Tex. Nel prezzo è INCLUSA la spedizione e la targhetta nome in OMAGGIO. Extra: Arcobaleno (+6€), Nome in rilievo (+10€).",
    colori: "Uno o più colori",
    dimensioni: "50x30cm (altezza 15cm)",
    prezzo: 70,
    immagine: "SOIN-CNC-OVA-02.jpg"
  },
  {
    id: "SOIN-CPG-TON-01",
    nome: "Cesta Porta Giochi Tonda",
    categoria: "Ceste Porta Giochi",
    descrizione: "Capiente cesta porta giochi tonda per tenere in ordine la cameretta con stile ed eleganza. Intrecciata a mano in corda di cotone riciclata certificata Oeko-Tex con base in legno di pioppo Categoria A. Targhetta con nome in OMAGGIO. Il prezzo INCLUDE la spedizione in tutta Italia. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "35cm (altezza 25cm)",
    prezzo: 85,
    immagine: "SOIN-CPG-TON-01.jpg"
  },
  {
    id: "SOIN-CPG-TON-02",
    nome: "Cesta Porta Giochi Tonda",
    categoria: "Ceste Porta Giochi",
    descrizione: "Capiente cesta porta giochi tonda per tenere in ordine la cameretta con stile ed eleganza. Intrecciata a mano in corda di cotone riciclata certificata Oeko-Tex con base in legno di pioppo Categoria A. Targhetta con nome in OMAGGIO. Il prezzo INCLUDE la spedizione in tutta Italia. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "35cm (altezza 40cm)",
    prezzo: 140,
    immagine: "SOIN-CPG-TON-02.jpg"
  },
  {
    id: "SOIN-CPG-TON-03",
    nome: "Cesta Porta Giochi Tonda",
    categoria: "Ceste Porta Giochi",
    descrizione: "Capiente cesta porta giochi tonda per tenere in ordine la cameretta con stile ed eleganza. Intrecciata a mano in corda di cotone riciclata certificata Oeko-Tex con base in legno di pioppo Categoria A. Targhetta con nome in OMAGGIO. Il prezzo INCLUDE la spedizione in tutta Italia. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "40cm (altezza 25cm)",
    prezzo: 100,
    immagine: "SOIN-CPG-TON-03.jpg"
  },
  {
    id: "SOIN-CPG-TON-04",
    nome: "Cesta Porta Giochi Tonda",
    categoria: "Ceste Porta Giochi",
    descrizione: "Capiente cesta porta giochi tonda per tenere in ordine la cameretta con stile ed eleganza. Intrecciata a mano in corda di cotone riciclata certificata Oeko-Tex con base in legno di pioppo Categoria A. Targhetta con nome in OMAGGIO. Il prezzo INCLUDE la spedizione in tutta Italia. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "40cm (altezza 40cm)",
    prezzo: 160,
    immagine: "SOIN-CPG-TON-04.jpg"
  },
  {
    id: "SOIN-CPG-TON-05",
    nome: "Cesta Porta Giochi Tonda",
    categoria: "Ceste Porta Giochi",
    descrizione: "Capiente cesta porta giochi tonda per tenere in ordine la cameretta con stile ed eleganza. Intrecciata a mano in corda di cotone riciclata certificata Oeko-Tex con base in legno di pioppo Categoria A. Targhetta con nome in OMAGGIO. Il prezzo INCLUDE la spedizione in tutta Italia. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "50cm (altezza 25cm)",
    prezzo: 120,
    immagine: "SOIN-CPG-TON-05.jpg"
  },
  {
    id: "SOIN-CPG-TON-06",
    nome: "Cesta Porta Giochi Tonda",
    categoria: "Ceste Porta Giochi",
    descrizione: "Capiente cesta porta giochi tonda per tenere in ordine la cameretta con stile ed eleganza. Intrecciata a mano in corda di cotone riciclata certificata Oeko-Tex con base in legno di pioppo Categoria A. Targhetta con nome in OMAGGIO. Il prezzo INCLUDE la spedizione in tutta Italia. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "50cm (altezza 40cm)",
    prezzo: 200,
    immagine: "SOIN-CPG-TON-06.jpg"
  },
  {
    id: "SOIN-CPG-OVA-01",
    nome: "Cesta Porta Giochi Ovale",
    categoria: "Ceste Porta Giochi",
    descrizione: "Grande cesta porta giochi di forma ovale, intrecciata a mano in resistente corda di cotone Oeko-Tex e base in legno Cat. A. Un complemento d'arredo utile e raffinato per la camera dei bambini. Spedizione INCLUSA e targhetta nome in OMAGGIO. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "40x30cm (altezza 25cm)",
    prezzo: 85,
    immagine: "SOIN-CPG-OVA-01.jpg"
  },
  {
    id: "SOIN-CPG-OVA-02",
    nome: "Cesta Porta Giochi Ovale",
    categoria: "Ceste Porta Giochi",
    descrizione: "Grande cesta porta giochi di forma ovale, intrecciata a mano in resistente corda di cotone Oeko-Tex e base in legno Cat. A. Un complemento d'arredo utile e raffinato per la camera dei bambini. Spedizione INCLUSA e targhetta nome in OMAGGIO. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "40x30cm (altezza 40cm)",
    prezzo: 140,
    immagine: "SOIN-CPG-OVA-02.jpg"
  },
  {
    id: "SOIN-CPG-OVA-03",
    nome: "Cesta Porta Giochi Ovale",
    categoria: "Ceste Porta Giochi",
    descrizione: "Grande cesta porta giochi di forma ovale, intrecciata a mano in resistente corda di cotone Oeko-Tex e base in legno Cat. A. Un complemento d'arredo utile e raffinato per la camera dei bambini. Spedizione INCLUSA e targhetta nome in OMAGGIO. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "50x30cm (altezza 25cm)",
    prezzo: 100,
    immagine: "SOIN-CPG-OVA-03.jpg"
  },
  {
    id: "SOIN-CPG-OVA-04",
    nome: "Cesta Porta Giochi Ovale",
    categoria: "Ceste Porta Giochi",
    descrizione: "Grande cesta porta giochi di forma ovale, intrecciata a mano in resistente corda di cotone Oeko-Tex e base in legno Cat. A. Un complemento d'arredo utile e raffinato per la camera dei bambini. Spedizione INCLUSA e targhetta nome in OMAGGIO. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "50x30cm (altezza 40cm)",
    prezzo: 160,
    immagine: "SOIN-CPG-OVA-04.jpg"
  },
  {
    id: "SOIN-CPG-OVA-05",
    nome: "Cesta Porta Giochi Ovale",
    categoria: "Ceste Porta Giochi",
    descrizione: "Grande cesta porta giochi di forma ovale, intrecciata a mano in resistente corda di cotone Oeko-Tex e base in legno Cat. A. Un complemento d'arredo utile e raffinato per la camera dei bambini. Spedizione INCLUSA e targhetta nome in OMAGGIO. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "60x30cm (altezza 25cm)",
    prezzo: 110,
    immagine: "SOIN-CPG-OVA-05.jpg"
  },
  {
    id: "SOIN-CPG-OVA-06",
    nome: "Cesta Porta Giochi Ovale",
    categoria: "Ceste Porta Giochi",
    descrizione: "Grande cesta porta giochi di forma ovale, intrecciata a mano in resistente corda di cotone Oeko-Tex e base in legno Cat. A. Un complemento d'arredo utile e raffinato per la camera dei bambini. Spedizione INCLUSA e targhetta nome in OMAGGIO. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "60x30cm (altezza 40cm)",
    prezzo: 175,
    immagine: "SOIN-CPG-OVA-06.jpg"
  },
  {
    id: "SOIN-CPG-OVA-07",
    nome: "Cesta Porta Giochi Ovale",
    categoria: "Ceste Porta Giochi",
    descrizione: "Grande cesta porta giochi di forma ovale, intrecciata a mano in resistente corda di cotone Oeko-Tex e base in legno Cat. A. Un complemento d'arredo utile e raffinato per la camera dei bambini. Spedizione INCLUSA e targhetta nome in OMAGGIO. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "60x40cm (altezza 25cm)",
    prezzo: 120,
    immagine: "SOIN-CPG-OVA-07.jpg"
  },
  {
    id: "SOIN-CPG-OVA-08",
    nome: "Cesta Porta Giochi Ovale",
    categoria: "Ceste Porta Giochi",
    descrizione: "Grande cesta porta giochi di forma ovale, intrecciata a mano in resistente corda di cotone Oeko-Tex e base in legno Cat. A. Un complemento d'arredo utile e raffinato per la camera dei bambini. Spedizione INCLUSA e targhetta nome in OMAGGIO. Extra: Arcobaleno (+6€), Nome in rilievo (+10€), Nappa grande (+6€).",
    colori: "Uno o più colori",
    dimensioni: "60x40cm (altezza 40cm)",
    prezzo: 200,
    immagine: "SOIN-CPG-OVA-08.jpg"
  },
  {
    id: "SOIN-SPE-ORS-01",
    nome: "Specchio Orsetto",
    categoria: "Specchi",
    descrizione: "Grazioso specchio a forma di orsetto per la cameretta dei bambini, con cornice cucita a mano in corda di cotone riciclata certificata Oeko-Tex. Diametro specchio 20cm. Spedizione in tutta Italia a 8€.",
    colori: "Uno o più colori",
    dimensioni: "20cm (Specchio) / 30cm (Totale)",
    prezzo: 32,
    immagine: "SOIN-SPE-ORS-01.jpg"
  },
  {
    id: "SOIN-SPE-ORS-02",
    nome: "Specchio Orsetto",
    categoria: "Specchi",
    descrizione: "Grazioso specchio a forma di orsetto per la cameretta dei bambini, con cornice cucita a mano in corda di cotone riciclata certificata Oeko-Tex. Diametro specchio 30cm. Spedizione in tutta Italia a 8€.",
    colori: "Uno o più colori",
    dimensioni: "30cm (Specchio) / 40cm (Totale)",
    prezzo: 42,
    immagine: "SOIN-SPE-ORS-02.jpg"
  },
  {
    id: "SOIN-SPE-LEO-01",
    nome: "Specchio Leone",
    categoria: "Specchi",
    descrizione: "Simpatico e vivace specchio a forma di leoncino con criniera in corda di cotone riciclata e certificata Oeko-Tex Standard 100. Diametro interno specchio 20cm. Spedizione in tutta Italia a 8€.",
    colori: "Uno o più colori",
    dimensioni: "20cm (Specchio) / 30cm (Totale)",
    prezzo: 35,
    immagine: "SOIN-SPE-LEO-01.jpg"
  },
  {
    id: "SOIN-SPE-LEO-02",
    nome: "Specchio Leone",
    categoria: "Specchi",
    descrizione: "Simpatico e vivace specchio a forma di leoncino con criniera in corda di cotone riciclata e certificata Oeko-Tex Standard 100. Diametro interno specchio 30cm. Spedizione in tutta Italia a 8€.",
    colori: "Uno o più colori",
    dimensioni: "30cm (Specchio) / 40cm (Totale)",
    prezzo: 45,
    immagine: "SOIN-SPE-LEO-02.jpg"
  },
  {
    id: "SOIN-SPE-CUS-01",
    nome: "Specchio Cuore / Stella",
    categoria: "Specchi",
    descrizione: "Dolcissimo specchio artigianale a forma di Cuore o di Stella, perfetto come decorazione per le pareti della stanza dei più piccoli. Cornice in corda cotone Oeko-Tex fatta a mano. Spedizione 8€.",
    colori: "Uno o più colori",
    dimensioni: "20cm",
    prezzo: 25,
    immagine: "SOIN-SPE-CUS-01.jpg"
  },
  {
    id: "SOIN-ACC-PAL-01",
    nome: "Palestrina (Struttura + 4 Giochini)",
    categoria: "Accessori",
    descrizione: "Palestrina neonato per lo sviluppo sensoriale. Struttura in legno naturale dotata di 4 giochini pendenti realizzati in silicone alimentare sicuro e/o legno naturale non trattato. Spedizione in tutta Italia a 8€.",
    colori: "Disponibile in più colori",
    dimensioni: "Standard (4 giochini)",
    prezzo: 75,
    immagine: "SOIN-ACC-PAL-01.jpg"
  },
  {
    id: "SOIN-ACC-PAL-02",
    nome: "Palestrina con Cestino",
    categoria: "Accessori",
    descrizione: "Palestrina neonato in legno naturale completa di 4 giochini pendenti in silicone alimentare e l'esclusivo cestino da appendere coordinato modello Little Bunny (misure 18x18cm). Spedizione in tutta Italia a 8€.",
    colori: "Disponibile in più colori",
    dimensioni: "Struttura + Cestino 18x18cm",
    prezzo: 100,
    immagine: "SOIN-ACC-PAL-02.jpg"
  },
  {
    id: "SOIN-ACC-GIO-01",
    nome: "Giostrina Letto Standard",
    categoria: "Accessori",
    descrizione: "Giostrina da lettino sospesa composta da un cerchio in legno con 4 pendenti decorativi realizzati a mano in legno naturale, feltro e corda di cotone certificati. Spedizione in tutta Italia a 8€.",
    colori: "Disponibile in più colori",
    dimensioni: "4 pendenti",
    prezzo: 38,
    immagine: "SOIN-ACC-GIO-01.jpg"
  },
  {
    id: "SOIN-ACC-GIO-02",
    nome: "Giostrina Letto con Supporto",
    categoria: "Accessori",
    descrizione: "Giostrina da lettino sospesa composta da un cerchio in legno con 4 pendenti in legno naturale, feltro e corda, completa di solido supporto in legno per il fissaggio al lettino. Spedizione 8€.",
    colori: "Disponibile in più colori",
    dimensioni: "4 pendenti + Supporto",
    prezzo: 50,
    immagine: "SOIN-ACC-GIO-02.jpg"
  },
  {
    id: "SOIN-ACC-CIU-01",
    nome: "Catenella Portaciuccio in Legno/Silicone",
    categoria: "Accessori",
    descrizione: "Pratica catenella portaciuccio realizzata in legno naturale di faggio e silicone alimentare BPA FREE. Personalizzabile con o senza il nome del bimbo. Spedizione con Posta 1 a 4€.",
    colori: "Vari colori",
    dimensioni: "Standard",
    prezzo: 20,
    immagine: "SOIN-ACC-CIU-01.jpg"
  },
  {
    id: "SOIN-ACC-CIU-02",
    nome: "Pacchetto Nascita Catenella + Pochette",
    categoria: "Accessori",
    descrizione: "Esclusivo pacchetto nascita composto da catenella portaciuccio in legno/silicone e una dolcissima pochette portaciuccio coordinata a forma di orsacchiotto in silicone alimentare (colori: Rosa, Rosa antico, Azzurro, Beige, Sabbia). Spedizione con Posta 1 a 4€.",
    colori: "Vari colori",
    dimensioni: "Catenella + Pochette",
    prezzo: 30,
    immagine: "SOIN-ACC-CIU-02.jpg"
  },
  {
    id: "SOIN-ACC-CIU-03",
    nome: "Catenella Portaciuccio in Cotone",
    categoria: "Accessori",
    descrizione: "Romantica catenella portaciuccio in cotone intrecciato a mano con un grazioso fiocchetto. Possibilità di aggiungere il nome del neonato. Spedizione in tutta Italia con Posta 1 a 4€.",
    colori: "Vari colori",
    dimensioni: "Standard",
    prezzo: 12,
    immagine: "SOIN-ACC-CIU-03.jpg"
  },
  {
    id: "SOIN-ACC-DEN-01",
    nome: "Anellino Dentizione",
    categoria: "Accessori",
    descrizione: "Massaggiagengive e anellino da dentizione in legno di faggio liscio e inserti in corda di cotone certificata Oeko-Tex Standard 100. Disponibile in versione semplice o a forma di coniglietto. Spedizione con Posta 1 a 4€.",
    colori: "Vari colori",
    dimensioni: "Standard",
    prezzo: 16,
    immagine: "SOIN-ACC-DEN-01.jpg"
  },
  {
    id: "SOIN-ACC-FIO-01",
    nome: "Fiocco Nascita Artigianale",
    categoria: "Accessori",
    descrizione: "Splendido e poetico fiocco nascita realizzato a mano in corda, feltro e legno. Disponibile in tre forme diverse a scelta: Nuvoletta, Cuore o Cerchio. Il prezzo COMPRENDE già la personalizzazione del nome in morbido TRICOTIN. Spedizione in tutta Italia a 8€.",
    colori: "Vari colori",
    dimensioni: "Forma a scelta",
    prezzo: 38,
    immagine: "SOIN-ACC-FIO-01.jpg"
  }
];

