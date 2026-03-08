import { useState, useRef, useEffect, useCallback } from "react";

const CASTLE_DATA = {
  title: "Castello Sforzesco",
  subtitle: "Audioguida per studenti",
  info: {
    indirizzo: "Piazza Castello, 20121 Milano MI",
    cortili: "Tutti i giorni 7:00 – 19:30 (ingresso gratuito)",
    musei: "Mar – Dom 10:00 – 17:30 (ultimo ingresso 17:00)",
    chiusura: "Lunedì, 25 dicembre, 1 gennaio, 1 maggio",
    biglietto: "€5 intero · Gratuito under 18",
    gratuito: "1° e 3° martedì dalle 14:00 · 1ª domenica del mese",
    metro: "M1 Cairoli (ingresso principale) · M1/M2 Cadorna · M2 Lanza",
    tram: "Linee 1, 2, 4, 12, 14, 19",
    bus: "Linee 18, 37, 50, 58, 61, 94",
    accessibilità: "Rampe e ascensori disponibili. Percorsi tattili su prenotazione.",
    sito: "milanocastello.it"
  },
  storia: `Il Castello Sforzesco è uno dei più grandi castelli d'Europa e il simbolo storico di Milano. La prima costruzione risale al 1358-1368, quando Galeazzo II Visconti fece erigere il Castello di Porta Giovia come dimora e difesa militare.

Nel 1450, Francesco Sforza, appena divenuto Duca di Milano, ricostruì il castello sui resti viscontei, affidando il progetto all'architetto fiorentino Antonio Averlino, detto il Filarete. Sotto Ludovico il Moro, il castello raggiunse il suo massimo splendore grazie agli interventi di Bramante e Leonardo da Vinci, che affrescò diverse sale tra cui la celebre Sala delle Asse.

Nel Cinquecento passò sotto il dominio spagnolo e divenne cittadella militare, con un nuovo sistema difensivo a stella. Mantenne funzione militare anche sotto austriaci e sotto Napoleone, che nel 1800 ne ordinò la parziale demolizione.

A fine Ottocento, l'architetto Luca Beltrami condusse un grande restauro, ricostruendo tra le altre cose l'iconica Torre del Filarete (distrutta da un'esplosione nel XVI secolo), inaugurata nel 1905. Il Castello fu poi ceduto al Comune di Milano e oggi ospita alcuni dei più importanti musei civici della città.`,
  stops: [
    {
      id: 1,
      title: "Torre del Filarete",
      subtitle: "L'ingresso principale",
      icon: "🏰",
      duration: "4 min",
      description: "La Torre del Filarete è l'ingresso monumentale del Castello, alta circa 70 metri. Prende il nome dall'architetto fiorentino Antonio Averlino, detto il Filarete, che la progettò nel 1452. La torre originale fu distrutta nel XVI secolo dall'esplosione della polvere da sparo che vi era conservata. Quella che vediamo oggi è una ricostruzione in stile neorinascimentale realizzata da Luca Beltrami e inaugurata nel 1905. Sulla sommità campeggia lo stemma degli Sforza con il celebre Biscione, simbolo di Milano.",
      audioText: "Benvenuti al Castello Sforzesco! Ci troviamo davanti alla Torre del Filarete, l'imponente ingresso principale alto circa 70 metri. Guardate in alto: vedrete lo stemma degli Sforza con il Biscione, il serpente che divora un uomo, ancora oggi simbolo di Milano. Questa torre ha una storia affascinante. Fu progettata nel 1452 dall'architetto fiorentino Antonio Averlino, detto il Filarete. Ma la torre originale fu distrutta da un'esplosione: al suo interno era stata depositata della polvere da sparo che prese fuoco. Quella che vedete oggi è una fedele ricostruzione dell'architetto Luca Beltrami, inaugurata nel 1905. Attraversando il portone, entriamo nel cuore di quello che per secoli fu il centro del potere milanese.",
      curiosita: "Secondo una leggenda, dai sotterranei del Castello partirebbe un tunnel segreto che attraversa tutta la città fino alla Chiesa di Santa Maria delle Grazie!"
    },
    {
      id: 2,
      title: "Cortile delle Armi",
      subtitle: "La piazza d'armi",
      icon: "⚔️",
      duration: "3 min",
      description: "Il Cortile delle Armi (o Piazza d'Armi) è il grande spazio aperto centrale del Castello, vasto oltre 17.000 mq. In epoca sforzesca era il luogo dove si svolgevano le esercitazioni militari, le parate e i tornei. Oggi è uno dei luoghi più frequentati dai milanesi e dai turisti, aperto gratuitamente al pubblico. Dalle merlate si gode una vista spettacolare sulla struttura del castello e sul centro di Milano.",
      audioText: "Eccoci nel Cortile delle Armi, un enorme spazio aperto di oltre 17.000 metri quadrati. Provate a immaginarlo nel Quattrocento: soldati in armatura che si esercitano, cavalieri che si sfidano nei tornei, bandiere con lo stemma degli Sforza che sventolano dalle torri. Questo cortile era il cuore militare del castello. Se alzate lo sguardo, potete vedere le merlate che corrono lungo tutto il perimetro. È possibile salirci sopra: da lassù la vista è spettacolare, si vede tutta la struttura del castello e il centro di Milano fino al Duomo. Sulla vostra sinistra vedrete la Rocchetta, il nucleo più fortificato, e davanti a voi la Corte Ducale, dove vivevano i duchi. Proseguiamo verso la Rocchetta.",
      curiosita: "Nel Seicento, sotto il dominio spagnolo, il castello era una delle più grandi cittadelle militari d'Europa e questo cortile poteva ospitare migliaia di soldati."
    },
    {
      id: 3,
      title: "La Rocchetta",
      subtitle: "Il rifugio fortificato",
      icon: "🛡️",
      duration: "3 min",
      description: "La Rocchetta è il nucleo più fortificato del Castello, un edificio nell'edificio progettato come ultimo rifugio in caso di assedio. Ha un cortile proprio, più piccolo e raccolto, circondato da portici su tre lati. Qui si trovavano il tesoro ducale e le stanze più sicure. Le torri angolari (Torre Falconiera e Torre Castellana) rendevano questa zona praticamente inespugnabile.",
      audioText: "Siamo nella Rocchetta, il cuore più segreto e protetto del castello. Guardate attorno a voi: questo cortile più piccolo, circondato da portici su tre lati, era l'ultimo rifugio dei duchi in caso di attacco. Un castello dentro il castello. Qui era custodito il tesoro ducale, e le stanze più importanti erano protette da mura spessissime. Notate le due torri angolari: la Torre Falconiera, dove venivano addestrati i falchi per la caccia, e la Torre Castellana. Rendevano questa zona praticamente inespugnabile. Pensate che quando il castello veniva attaccato, il duca e la sua famiglia si ritiravano proprio qui, con provviste sufficienti per resistere a lungo, anche se il resto del castello fosse caduto.",
      curiosita: "La Torre Falconiera prende il nome dalla falconeria, l'arte di cacciare con i rapaci, molto praticata dai nobili del Rinascimento."
    },
    {
      id: 4,
      title: "Sala delle Asse",
      subtitle: "Il capolavoro di Leonardo",
      icon: "🎨",
      duration: "5 min",
      description: "La Sala delle Asse, al piano terra della Torre Falconiera, è uno dei tesori più preziosi del Castello. Fu affrescata da Leonardo da Vinci nel 1498 su commissione di Ludovico il Moro. La decorazione è straordinaria: un pergolato di 18 alberi di gelso (\"moroni\" in dialetto, gioco di parole con il nome del Moro) i cui rami si intrecciano sulla volta creando un effetto trompe-l'oeil. Al centro dello stemma sforzesco. Sulla parete est si trova il Monocromo, un disegno a carbone che raffigura radici che penetrano negli strati rocciosi.",
      audioText: "Preparatevi a qualcosa di speciale. Siamo nella Sala delle Asse, affrescata da Leonardo da Vinci in persona nel 1498. Alzate lo sguardo verso la volta: vedrete un incredibile pergolato di 18 alberi di gelso i cui rami si intrecciano creando un effetto ottico che sembra trasformare il soffitto in una foresta. Questo effetto si chiama trompe-l'oeil, un'espressione francese che significa ingannare l'occhio. Gli alberi sono gelsi, che in dialetto milanese si chiamano moroni. È un gioco di parole voluto da Leonardo: il committente era Ludovico il Moro! Al centro della volta si trova lo stemma degli Sforza. Ma guardate anche la parete est: c'è il celebre Monocromo, un disegno realizzato da Leonardo a carbone che mostra radici che si insinuano tra le rocce. Simboleggia la forza e la stabilità del ducato. Questa sala è stata recentemente restaurata ed è un'esperienza unica poterla ammirare.",
      curiosita: "Leonardo da Vinci visse a Milano per quasi 20 anni, dal 1482 al 1499, al servizio di Ludovico il Moro. In quel periodo realizzò anche l'Ultima Cena e la Dama con l'ermellino."
    },
    {
      id: 5,
      title: "Museo d'Arte Antica",
      subtitle: "Sculture e capolavori",
      icon: "🗿",
      duration: "4 min",
      description: "Il Museo d'Arte Antica occupa gli spazi della Corte Ducale e ospita una delle più importanti raccolte di scultura medievale e rinascimentale d'Italia. Tra le opere principali: il monumento funebre di Bernabò Visconti (XIV sec.), gli affreschi staccati di diverse chiese milanesi e la celebre Pietà Rondanini di Michelangelo, ultima opera incompiuta del maestro, oggi esposta in un museo dedicato all'interno del Castello.",
      audioText: "Entriamo ora nel Museo d'Arte Antica, che occupa gli spazi dove un tempo vivevano i duchi di Milano. Qui troverete sculture incredibili che raccontano secoli di storia milanese. Il pezzo più importante che vedrete è la Pietà Rondanini di Michelangelo Buonarroti. È la sua ultima opera, lasciata incompiuta: il maestro ci stava lavorando pochi giorni prima di morire, nel 1564, a quasi 89 anni. Osservatela con attenzione: vedrete che le figure sembrano emergere dalla pietra, come se Michelangelo stesse ancora cercando la forma perfetta. È un'opera che trasmette un'emozione fortissima, molto diversa dalla perfezione della Pietà più famosa, quella in San Pietro a Roma. Non perdetevi anche il monumento funebre di Bernabò Visconti, del Trecento: un'enorme statua equestre che mostra la potenza dei signori di Milano.",
      curiosita: "La Pietà Rondanini fu acquistata dal Comune di Milano nel 1952 e da allora è il capolavoro simbolo dei musei del Castello."
    },
    {
      id: 6,
      title: "Cappella Ducale",
      subtitle: "Le decorazioni sforzesche",
      icon: "✝️",
      duration: "3 min",
      description: "La Cappella Ducale, insieme alla Sala dei Ducali e alla Sala delle Colombine, faceva parte degli appartamenti privati del duca e della duchessa. Conserva ancora decorazioni originali di età sforzesca con motivi araldici, stemmi e figure simboliche. La Sala delle Colombine prende il nome dalle colombe con il cartiglio, emblema di Bona di Savoia. Questi ambienti offrono uno sguardo sulla vita quotidiana e sulla raffinatezza della corte milanese.",
      audioText: "Ci troviamo negli appartamenti privati dei duchi. La Cappella Ducale era il luogo di preghiera personale della famiglia Sforza. Guardate le pareti e il soffitto: conservano ancora le decorazioni originali del Quattrocento, con stemmi, figure simboliche e motivi araldici che raccontano la storia della famiglia. Accanto trovate la Sala delle Colombine: il nome deriva dalle colombe dipinte che vedete ovunque, simbolo di Bona di Savoia, moglie del duca. Ogni colomba tiene nel becco un cartiglio con un motto. Questi ambienti ci permettono di immaginare la vita quotidiana di una corte rinascimentale: i duchi vivevano circondati da arte e simboli del loro potere, ogni decorazione aveva un significato preciso e comunicava un messaggio politico.",
      curiosita: "I duchi di Milano avevano una corte raffinatissima: musicisti, poeti, artisti e scienziati vivevano al castello. Leonardo da Vinci era uno di loro."
    },
    {
      id: 7,
      title: "Pinacoteca",
      subtitle: "La galleria dei dipinti",
      icon: "🖼️",
      duration: "4 min",
      description: "La Pinacoteca del Castello Sforzesco raccoglie oltre 1.500 opere dal XIII al XVIII secolo. Tra i capolavori: la Madonna in Gloria di Andrea Mantegna, opere di Giovanni Bellini, Filippo Lippi, Correggio, Tintoretto, Canaletto e molti altri. La raccolta offre un percorso attraverso la grande pittura italiana, dal Medioevo al Settecento, con un focus particolare sulla scuola lombarda.",
      audioText: "Benvenuti nella Pinacoteca, la galleria di dipinti del Castello. Qui sono conservate oltre 1.500 opere che coprono cinque secoli di pittura italiana, dal Duecento al Settecento. Tra i capolavori da non perdere c'è la Madonna in Gloria di Andrea Mantegna, un artista rinascimentale famoso per la sua straordinaria capacità di rappresentare la prospettiva. Troverete anche opere di Giovanni Bellini, Filippo Lippi, Correggio e Tintoretto. Fate attenzione alla scuola lombarda: i pittori di questa regione avevano uno stile particolare, influenzato dalla luce e dall'atmosfera della Pianura Padana, con colori morbidi e sfumati. Se avete poco tempo, concentratevi sulle sale centrali dove sono esposti i capolavori principali.",
      curiosita: "La Pinacoteca del Castello è meno famosa della Pinacoteca di Brera, ma conserva tesori altrettanto importanti e si può visitare con molta più tranquillità!"
    },
    {
      id: 8,
      title: "Parco Sempione",
      subtitle: "Il giardino del Castello",
      icon: "🌳",
      duration: "3 min",
      description: "Uscendo dal retro del Castello si apre il Parco Sempione, il più grande parco di Milano, che si estende fino all'Arco della Pace. Creato nel 1888 su progetto di Emilio Alemagna, sorge sull'area che un tempo era la tenuta di caccia dei duchi. Il parco ospita la Triennale di Milano, la Torre Branca (da cui si gode un panorama a 360°), il Ponte delle Sirenette e l'Arena Civica.",
      audioText: "Usciamo ora dal lato posteriore del Castello e ci troviamo nel Parco Sempione, il polmone verde di Milano. Questo enorme parco si estende davanti a voi fino all'Arco della Pace, che vedete in fondo al viale. Pensate che un tempo tutta quest'area era la riserva di caccia privata dei duchi: cervi, cinghiali e selvaggina vivevano qui dove ora i milanesi fanno jogging e pic-nic. Il parco come lo vediamo oggi fu creato nel 1888, con un progetto paesaggistico all'inglese. Al suo interno trovate diversi punti di interesse: la Triennale di Milano, importante museo di design e architettura; la Torre Branca, da cui si può ammirare Milano dall'alto a 360 gradi; e il romantico Ponte delle Sirenette. È il luogo perfetto per concludere la nostra visita al Castello, riposandosi nel verde.",
      curiosita: "L'Arco della Pace fu iniziato da Napoleone per celebrare le sue vittorie, ma fu completato dagli austriaci che lo dedicarono alla pace europea!"
    }
  ]
};

// --- Audio Player Component ---
function AudioPlayer({ text, title }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const utteranceRef = useRef(null);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const durationRef = useRef(null);

  const estimateDuration = (text, rate) => {
    const words = text.split(/\s+/).length;
    const wordsPerSec = (2.5 * rate);
    return (words / wordsPerSec) * 1000;
  };

  const stopAudio = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setProgress(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  const playAudio = useCallback(() => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "it-IT";
    utterance.rate = speed;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const italianVoice = voices.find(v => v.lang.startsWith("it"));
    if (italianVoice) utterance.voice = italianVoice;

    durationRef.current = estimateDuration(text, speed);
    startTimeRef.current = Date.now();

    utterance.onend = () => {
      setIsPlaying(false);
      setProgress(100);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setProgress(0);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };

    utteranceRef.current = utterance;
    setIsPlaying(true);

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / durationRef.current) * 100, 99);
      setProgress(pct);
    }, 200);

    window.speechSynthesis.speak(utterance);
  }, [isPlaying, text, speed, stopAudio]);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const toggleSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5];
    const idx = speeds.indexOf(speed);
    const next = speeds[(idx + 1) % speeds.length];
    setSpeed(next);
    if (isPlaying) {
      stopAudio();
    }
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
      borderRadius: 16,
      padding: "20px 24px",
      margin: "16px 0",
      border: "1px solid rgba(255,255,255,0.08)"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <button
          onClick={playAudio}
          style={{
            width: 56, height: 56, borderRadius: "50%",
            background: isPlaying
              ? "linear-gradient(135deg, #e74c3c, #c0392b)"
              : "linear-gradient(135deg, #c89b3c, #a67c2e)",
            border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: isPlaying
              ? "0 4px 20px rgba(231,76,60,0.4)"
              : "0 4px 20px rgba(200,155,60,0.4)",
            transition: "all 0.3s ease",
            flexShrink: 0
          }}
        >
          {isPlaying ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <polygon points="6,3 20,12 6,21" />
            </svg>
          )}
        </button>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 13, fontWeight: 600, color: "#c89b3c",
            fontFamily: "'Cormorant Garamond', serif",
            letterSpacing: "0.5px", marginBottom: 8, textTransform: "uppercase"
          }}>
            {isPlaying ? "In riproduzione..." : "Ascolta audioguida"}
          </div>
          <div style={{
            height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 3,
            overflow: "hidden"
          }}>
            <div style={{
              height: "100%",
              width: `${progress}%`,
              background: "linear-gradient(90deg, #c89b3c, #f0d68a)",
              borderRadius: 3,
              transition: "width 0.2s linear"
            }} />
          </div>
        </div>

        <button
          onClick={toggleSpeed}
          style={{
            background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 8, padding: "6px 12px", color: "#c89b3c",
            cursor: "pointer", fontSize: 13, fontWeight: 700,
            fontFamily: "monospace", flexShrink: 0
          }}
        >
          {speed}x
        </button>
      </div>
    </div>
  );
}

// --- Main App ---
export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedStop, setSelectedStop] = useState(null);
  const [expandedInfo, setExpandedInfo] = useState(null);
  const [showStoria, setShowStoria] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Outfit:wght@300;400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const styles = {
    app: {
      minHeight: "100vh",
      background: "#0a0a14",
      color: "#e8e0d0",
      fontFamily: "'Outfit', sans-serif",
      maxWidth: 480,
      margin: "0 auto",
      position: "relative",
      overflow: "hidden"
    },
    header: {
      background: "linear-gradient(180deg, rgba(26,26,46,0.98) 0%, rgba(10,10,20,0.95) 100%)",
      backdropFilter: "blur(20px)",
      padding: "16px 20px",
      position: "sticky",
      top: 0,
      zIndex: 100,
      borderBottom: "1px solid rgba(200,155,60,0.15)"
    },
    nav: {
      display: "flex",
      gap: 0,
      background: "rgba(255,255,255,0.04)",
      borderRadius: 14,
      padding: 4,
      marginTop: 12
    },
    navBtn: (active) => ({
      flex: 1,
      padding: "10px 8px",
      border: "none",
      borderRadius: 11,
      fontSize: 13,
      fontWeight: active ? 600 : 400,
      fontFamily: "'Outfit', sans-serif",
      cursor: "pointer",
      transition: "all 0.3s ease",
      background: active ? "linear-gradient(135deg, #c89b3c, #a67c2e)" : "transparent",
      color: active ? "#0a0a14" : "rgba(232,224,208,0.5)",
      letterSpacing: "0.3px"
    }),
    card: {
      background: "linear-gradient(145deg, rgba(26,26,46,0.8) 0%, rgba(22,33,62,0.6) 100%)",
      border: "1px solid rgba(200,155,60,0.12)",
      borderRadius: 16,
      padding: "20px",
      margin: "0 20px 14px",
      cursor: "pointer",
      transition: "all 0.3s ease"
    }
  };

  // HOME
  const renderHome = () => (
    <div style={{ paddingBottom: 40 }}>
      <div style={{
        padding: "40px 24px 32px",
        background: "linear-gradient(180deg, #1a1a2e 0%, #0a0a14 100%)",
        textAlign: "center",
        position: "relative"
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "radial-gradient(ellipse at 50% 20%, rgba(200,155,60,0.08) 0%, transparent 60%)",
          pointerEvents: "none"
        }} />
        <div style={{
          fontSize: 52, marginBottom: 8, filter: "drop-shadow(0 4px 12px rgba(200,155,60,0.3))"
        }}>🏰</div>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 32, fontWeight: 700,
          background: "linear-gradient(135deg, #f0d68a, #c89b3c, #a67c2e)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          margin: 0, lineHeight: 1.2
        }}>Castello Sforzesco</h1>
        <p style={{
          color: "rgba(232,224,208,0.5)", fontSize: 14, marginTop: 8,
          fontFamily: "'Cormorant Garamond', serif", letterSpacing: "2px",
          textTransform: "uppercase"
        }}>Audioguida per studenti</p>
      </div>

      <div style={{ padding: "0 20px", marginTop: 24 }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(200,155,60,0.15), rgba(200,155,60,0.05))",
          border: "1px solid rgba(200,155,60,0.2)",
          borderRadius: 16, padding: 20, marginBottom: 24
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <span style={{ fontSize: 20 }}>🎧</span>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 18, fontWeight: 600, color: "#f0d68a"
            }}>Come funziona</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(232,224,208,0.7)", margin: 0 }}>
            Segui le <b style={{color:"#c89b3c"}}>8 tappe</b> del percorso. 
            Per ogni tappa puoi ascoltare la <b style={{color:"#c89b3c"}}>spiegazione audio</b>, 
            leggere la descrizione e scoprire curiosità. 
            Usa le cuffie per un'esperienza migliore!
          </p>
        </div>

        <div
          onClick={() => setShowStoria(!showStoria)}
          style={{
            ...styles.card,
            margin: "0 0 14px",
            cursor: "pointer",
            background: showStoria
              ? "linear-gradient(145deg, rgba(200,155,60,0.12) 0%, rgba(22,33,62,0.8) 100%)"
              : styles.card.background
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 24 }}>📜</span>
              <span style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 18, fontWeight: 600, color: "#f0d68a"
              }}>Storia del Castello</span>
            </div>
            <span style={{
              color: "#c89b3c", fontSize: 20,
              transform: showStoria ? "rotate(180deg)" : "rotate(0)",
              transition: "transform 0.3s ease"
            }}>▾</span>
          </div>
          {showStoria && (
            <div style={{
              marginTop: 16, fontSize: 14, lineHeight: 1.8,
              color: "rgba(232,224,208,0.75)", whiteSpace: "pre-line"
            }}>
              {CASTLE_DATA.storia}
            </div>
          )}
        </div>

        <div style={{
          display: "flex", alignItems: "center", gap: 8, marginTop: 28, marginBottom: 16
        }}>
          <div style={{
            width: 4, height: 20, borderRadius: 2,
            background: "linear-gradient(180deg, #c89b3c, #a67c2e)"
          }} />
          <span style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 20, fontWeight: 600, color: "#f0d68a"
          }}>Tappe del percorso</span>
        </div>

        {CASTLE_DATA.stops.map((stop, idx) => (
          <div
            key={stop.id}
            onClick={() => { setSelectedStop(stop); setScreen("stop"); }}
            style={{
              ...styles.card,
              margin: "0 0 12px",
              display: "flex", alignItems: "center", gap: 16,
              position: "relative", overflow: "hidden"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(200,155,60,0.3)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(200,155,60,0.12)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: "linear-gradient(135deg, rgba(200,155,60,0.2), rgba(200,155,60,0.05))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, flexShrink: 0,
              border: "1px solid rgba(200,155,60,0.15)"
            }}>
              {stop.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 17, fontWeight: 600, color: "#f0d68a", marginBottom: 3
              }}>
                <span style={{ color: "rgba(200,155,60,0.4)", fontSize: 13, marginRight: 6 }}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {stop.title}
              </div>
              <div style={{ fontSize: 13, color: "rgba(232,224,208,0.5)" }}>
                {stop.subtitle}
              </div>
            </div>
            <div style={{
              display: "flex", alignItems: "center", gap: 6, flexShrink: 0
            }}>
              <span style={{ fontSize: 11, color: "#c89b3c" }}>🎧 {stop.duration}</span>
              <span style={{ color: "rgba(200,155,60,0.3)", fontSize: 18 }}>›</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // STOP DETAIL
  const renderStop = () => {
    if (!selectedStop) return null;
    const idx = CASTLE_DATA.stops.findIndex(s => s.id === selectedStop.id);
    const prev = idx > 0 ? CASTLE_DATA.stops[idx - 1] : null;
    const next = idx < CASTLE_DATA.stops.length - 1 ? CASTLE_DATA.stops[idx + 1] : null;

    return (
      <div style={{ paddingBottom: 40 }}>
        <div style={{
          padding: "24px 20px",
          background: "linear-gradient(180deg, #1a1a2e 0%, #0a0a14 100%)",
          position: "relative"
        }}>
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
            background: "radial-gradient(ellipse at 30% 30%, rgba(200,155,60,0.06) 0%, transparent 50%)",
            pointerEvents: "none"
          }} />
          <button
            onClick={() => setScreen("home")}
            style={{
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 10, padding: "8px 14px", color: "#c89b3c",
              cursor: "pointer", fontSize: 13, fontFamily: "'Outfit', sans-serif",
              marginBottom: 20, display: "flex", alignItems: "center", gap: 6
            }}
          >
            ← Tutte le tappe
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 8 }}>
            <span style={{
              fontSize: 11, color: "#c89b3c", fontWeight: 600,
              background: "rgba(200,155,60,0.15)", padding: "3px 10px",
              borderRadius: 20, letterSpacing: "1px", textTransform: "uppercase",
              fontFamily: "'Outfit', sans-serif"
            }}>
              Tappa {idx + 1} di {CASTLE_DATA.stops.length}
            </span>
          </div>
          <div style={{ fontSize: 40, marginBottom: 8 }}>{selectedStop.icon}</div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 30, fontWeight: 700, margin: 0,
            background: "linear-gradient(135deg, #f0d68a, #c89b3c)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>{selectedStop.title}</h2>
          <p style={{
            color: "rgba(232,224,208,0.5)", fontSize: 15, margin: "6px 0 0",
            fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic"
          }}>{selectedStop.subtitle}</p>
        </div>

        <div style={{ padding: "0 20px" }}>
          <AudioPlayer text={selectedStop.audioText} title={selectedStop.title} />

          <div style={{ marginTop: 24 }}>
            <h3 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 18, fontWeight: 600, color: "#f0d68a",
              margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8
            }}>
              <span style={{ fontSize: 16 }}>📖</span> Descrizione
            </h3>
            <p style={{
              fontSize: 14, lineHeight: 1.8, color: "rgba(232,224,208,0.75)",
              margin: 0
            }}>{selectedStop.description}</p>
          </div>

          <div style={{
            marginTop: 24,
            background: "linear-gradient(135deg, rgba(200,155,60,0.1), rgba(200,155,60,0.03))",
            border: "1px solid rgba(200,155,60,0.15)",
            borderRadius: 14, padding: 18
          }}>
            <h3 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 16, fontWeight: 600, color: "#f0d68a",
              margin: "0 0 10px", display: "flex", alignItems: "center", gap: 8
            }}>
              <span>💡</span> Curiosità
            </h3>
            <p style={{
              fontSize: 14, lineHeight: 1.7, color: "rgba(232,224,208,0.7)",
              margin: 0, fontStyle: "italic"
            }}>{selectedStop.curiosita}</p>
          </div>

          {/* Testo audioguida */}
          <div style={{ marginTop: 24 }}>
            <h3 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 18, fontWeight: 600, color: "#f0d68a",
              margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8
            }}>
              <span style={{ fontSize: 16 }}>📝</span> Testo audioguida
            </h3>
            <div style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 12, padding: 16,
              fontSize: 13, lineHeight: 1.8, color: "rgba(232,224,208,0.6)",
              maxHeight: 200, overflowY: "auto"
            }}>
              {selectedStop.audioText}
            </div>
          </div>

          {/* Navigation */}
          <div style={{
            display: "flex", gap: 10, marginTop: 28
          }}>
            {prev && (
              <button
                onClick={() => setSelectedStop(prev)}
                style={{
                  flex: 1, padding: "14px 16px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12, cursor: "pointer",
                  textAlign: "left", color: "#e8e0d0",
                  fontFamily: "'Outfit', sans-serif"
                }}
              >
                <div style={{ fontSize: 11, color: "rgba(232,224,208,0.4)", marginBottom: 4 }}>← Precedente</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: "#c89b3c" }}>{prev.icon} {prev.title}</div>
              </button>
            )}
            {next && (
              <button
                onClick={() => setSelectedStop(next)}
                style={{
                  flex: 1, padding: "14px 16px",
                  background: "linear-gradient(135deg, rgba(200,155,60,0.1), rgba(200,155,60,0.03))",
                  border: "1px solid rgba(200,155,60,0.2)",
                  borderRadius: 12, cursor: "pointer",
                  textAlign: "right", color: "#e8e0d0",
                  fontFamily: "'Outfit', sans-serif"
                }}
              >
                <div style={{ fontSize: 11, color: "rgba(232,224,208,0.4)", marginBottom: 4 }}>Successiva →</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: "#c89b3c" }}>{next.icon} {next.title}</div>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // INFO
  const renderInfo = () => (
    <div style={{ padding: "24px 20px 40px" }}>
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>📍</div>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 26, fontWeight: 700, margin: 0,
          background: "linear-gradient(135deg, #f0d68a, #c89b3c)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>Informazioni pratiche</h2>
      </div>

      {Object.entries(CASTLE_DATA.info).map(([key, val]) => {
        const icons = {
          indirizzo: "📍", cortili: "🏛️", musei: "🎨", chiusura: "🚫",
          biglietto: "🎫", gratuito: "🆓", metro: "🚇", tram: "🚋",
          bus: "🚌", accessibilità: "♿", sito: "🌐"
        };
        const labels = {
          indirizzo: "Indirizzo", cortili: "Cortili", musei: "Musei",
          chiusura: "Chiusura", biglietto: "Biglietto", gratuito: "Ingresso gratuito",
          metro: "Metro", tram: "Tram", bus: "Bus",
          accessibilità: "Accessibilità", sito: "Sito web"
        };
        return (
          <div
            key={key}
            onClick={() => setExpandedInfo(expandedInfo === key ? null : key)}
            style={{
              background: expandedInfo === key
                ? "linear-gradient(145deg, rgba(200,155,60,0.1), rgba(22,33,62,0.6))"
                : "rgba(255,255,255,0.03)",
              border: `1px solid ${expandedInfo === key ? "rgba(200,155,60,0.2)" : "rgba(255,255,255,0.06)"}`,
              borderRadius: 14, padding: "16px 18px",
              marginBottom: 8, cursor: "pointer",
              transition: "all 0.2s ease"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 18 }}>{icons[key]}</span>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: 11, color: "rgba(232,224,208,0.4)",
                  fontWeight: 600, letterSpacing: "0.5px",
                  textTransform: "uppercase", marginBottom: 3
                }}>{labels[key]}</div>
                <div style={{
                  fontSize: 14, color: expandedInfo === key ? "#f0d68a" : "rgba(232,224,208,0.75)",
                  fontWeight: expandedInfo === key ? 500 : 400,
                  lineHeight: 1.5
                }}>{val}</div>
              </div>
            </div>
          </div>
        );
      })}

      <div style={{
        marginTop: 24,
        background: "linear-gradient(135deg, rgba(200,155,60,0.1), rgba(200,155,60,0.03))",
        border: "1px solid rgba(200,155,60,0.15)",
        borderRadius: 14, padding: 18, textAlign: "center"
      }}>
        <span style={{ fontSize: 14, color: "rgba(232,224,208,0.6)" }}>
          💡 Consiglio: scarica una mappa offline del Castello prima della visita!
        </span>
      </div>
    </div>
  );

  return (
    <div style={styles.app}>
      <div style={styles.header}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          <div>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 18, fontWeight: 700, color: "#f0d68a",
              letterSpacing: "0.5px"
            }}>
              🏰 Castello Sforzesco
            </div>
          </div>
          <div style={{
            fontSize: 10, color: "rgba(232,224,208,0.3)",
            fontWeight: 500, letterSpacing: "1px", textTransform: "uppercase"
          }}>
            Audioguida
          </div>
        </div>
        <div style={styles.nav}>
          <button
            style={styles.navBtn(screen === "home" || screen === "stop")}
            onClick={() => { setScreen("home"); setSelectedStop(null); }}
          >
            🎧 Percorso
          </button>
          <button
            style={styles.navBtn(screen === "info")}
            onClick={() => setScreen("info")}
          >
            📍 Info pratiche
          </button>
        </div>
      </div>

      {screen === "home" && renderHome()}
      {screen === "stop" && renderStop()}
      {screen === "info" && renderInfo()}
    </div>
  );
}
