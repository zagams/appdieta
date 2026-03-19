import React, { useState } from "react";

// --- IL DATABASE COMPLETO DEL DR. ZURLO ---
const db = {
  colazione: [
    {
      id: "c1",
      nome: "200g Yogurt Greco 0% + 50g cereali + 15g burro arachidi",
      kcal: 400,
      pro: 30,
      carbo: 45,
      grassi: 12,
    },
    {
      id: "c2",
      nome: "250g Latte High Protein + 45g cereali + 15g burro",
      kcal: 400,
      pro: 30,
      carbo: 45,
      grassi: 12,
    },
    {
      id: "c3",
      nome: "100g Pane integrale + 2 Uova + 100g Albume",
      kcal: 400,
      pro: 30,
      carbo: 45,
      grassi: 12,
    },
    {
      id: "c4",
      nome: "110g Pane int. + 100g Salmone affumicato",
      kcal: 400,
      pro: 30,
      carbo: 45,
      grassi: 12,
    },
    {
      id: "c5",
      nome: "100g Pane int. + 120g Affettato magro + 10g burro",
      kcal: 400,
      pro: 30,
      carbo: 45,
      grassi: 12,
    },
    {
      id: "c6",
      nome: "Porridge (200g yogurt, 30g avena, 100g banana)",
      kcal: 400,
      pro: 30,
      carbo: 45,
      grassi: 12,
    },
    {
      id: "c7",
      nome: "Pancakes (40g farina, 1 uovo, 150g albume)",
      kcal: 400,
      pro: 30,
      carbo: 45,
      grassi: 12,
    },
  ],
  spuntini: [
    {
      id: "s1",
      nome: "Shake (200ml latte + 20g pro + 100g frutta)",
      kcal: 200,
      pro: 20,
      carbo: 20,
      grassi: 3,
    },
    {
      id: "s2",
      nome: "50g Pane integrale + 100g Affettato magro",
      kcal: 200,
      pro: 20,
      carbo: 25,
      grassi: 5,
    },
    {
      id: "s3",
      nome: "50g Grana/Parmigiano",
      kcal: 195,
      pro: 16,
      carbo: 0,
      grassi: 14,
    },
    {
      id: "s4",
      nome: "Barretta proteica (max 200 kcal)",
      kcal: 200,
      pro: 20,
      carbo: 15,
      grassi: 6,
    },
    {
      id: "s5",
      nome: "200g Yogurt greco 0% + 25g cereali soffiati",
      kcal: 200,
      pro: 20,
      carbo: 25,
      grassi: 0,
    },
    {
      id: "s6",
      nome: "Cheesecake/Banana bread proteico (1/2 porz)",
      kcal: 200,
      pro: 20,
      carbo: 20,
      grassi: 5,
    },
  ],
  carbo: [
    {
      id: "cb1",
      nome: "Pasta / Riso / Cereali",
      grammiBase: 70,
      kcal: 250,
      pro: 8,
      carbo: 50,
      grassi: 1,
    },
    {
      id: "cb2",
      nome: "Patate",
      grammiBase: 320,
      kcal: 250,
      pro: 6,
      carbo: 55,
      grassi: 0,
    },
    {
      id: "cb3",
      nome: "Gnocchi di patate",
      grammiBase: 160,
      kcal: 240,
      pro: 6,
      carbo: 55,
      grassi: 1,
    },
    {
      id: "cb4",
      nome: "Pane integrale",
      grammiBase: 115,
      kcal: 250,
      pro: 9,
      carbo: 50,
      grassi: 2,
    },
    {
      id: "cb5",
      nome: "Gallette / Fette biscottate",
      grammiBase: 60,
      kcal: 230,
      pro: 6,
      carbo: 48,
      grassi: 1,
    },
    {
      id: "cb6",
      nome: "Piadina (max 250 kcal)",
      grammiBase: 1,
      kcal: 250,
      pro: 6,
      carbo: 40,
      grassi: 7,
    },
    {
      id: "cb7",
      nome: "Farina di polenta",
      grammiBase: 70,
      kcal: 245,
      pro: 5,
      carbo: 53,
      grassi: 1,
    },
    {
      id: "cb8",
      nome: "Pasta di farina di legumi",
      grammiBase: 120,
      kcal: 420,
      pro: 25,
      carbo: 70,
      grassi: 3,
    },
  ],
  proteine: [
    {
      id: "p1",
      nome: "Carne bianca magra (Pollo/Tacchino)",
      grammiBase: 150,
      kcal: 165,
      pro: 33,
      carbo: 0,
      grassi: 3,
    },
    {
      id: "p2",
      nome: "Carne rossa magra",
      grammiBase: 150,
      kcal: 180,
      pro: 31,
      carbo: 0,
      grassi: 5,
    },
    {
      id: "p3",
      nome: "Tonno al naturale",
      grammiBase: 150,
      kcal: 150,
      pro: 35,
      carbo: 0,
      grassi: 1,
    },
    {
      id: "p4",
      nome: "Salmone selvaggio",
      grammiBase: 150,
      kcal: 210,
      pro: 30,
      carbo: 0,
      grassi: 10,
    },
    {
      id: "p5",
      nome: "Pesce bianco magro (Merluzzo)",
      grammiBase: 180,
      kcal: 140,
      pro: 32,
      carbo: 0,
      grassi: 1,
    },
    {
      id: "p6",
      nome: "Affettato magro (Fesa/Bresaola)",
      grammiBase: 120,
      kcal: 145,
      pro: 28,
      carbo: 1,
      grassi: 3,
    },
    {
      id: "p7",
      nome: "Mozzarella high protein",
      grammiBase: 150,
      kcal: 240,
      pro: 30,
      carbo: 2,
      grassi: 12,
    },
    {
      id: "p8",
      nome: "Fiocchi di latte light",
      grammiBase: 200,
      kcal: 150,
      pro: 25,
      carbo: 6,
      grassi: 2,
    },
    {
      id: "p9",
      nome: "Ricotta proteica",
      grammiBase: 250,
      kcal: 225,
      pro: 28,
      carbo: 8,
      grassi: 9,
    },
    {
      id: "p10",
      nome: "Crostacei e molluschi",
      grammiBase: 200,
      kcal: 140,
      pro: 30,
      carbo: 2,
      grassi: 1,
    },
    {
      id: "p11",
      nome: "2 Uova + 100g Albume",
      grammiBase: 1,
      kcal: 190,
      pro: 25,
      carbo: 1,
      grassi: 10,
    },
    {
      id: "p12",
      nome: "300g Albume",
      grammiBase: 300,
      kcal: 140,
      pro: 32,
      carbo: 2,
      grassi: 0,
    },
    {
      id: "p13",
      nome: "Tofu al naturale",
      grammiBase: 150,
      kcal: 180,
      pro: 24,
      carbo: 4,
      grassi: 9,
    },
    {
      id: "p14",
      nome: "Seitan",
      grammiBase: 150,
      kcal: 210,
      pro: 30,
      carbo: 10,
      grassi: 2,
    },
    {
      id: "p15",
      nome: "Tempeh",
      grammiBase: 150,
      kcal: 240,
      pro: 26,
      carbo: 12,
      grassi: 10,
    },
    {
      id: "p16",
      nome: "Burgers vegetali",
      grammiBase: 150,
      kcal: 280,
      pro: 24,
      carbo: 15,
      grassi: 10,
    },
  ],
  grassi: [
    {
      id: "g1",
      nome: "Olio EVO",
      grammiBase: 10,
      kcal: 90,
      pro: 0,
      carbo: 0,
      grassi: 10,
    },
    {
      id: "g2",
      nome: "Grana/Parmigiano",
      grammiBase: 20,
      kcal: 78,
      pro: 6,
      carbo: 0,
      grassi: 6,
    },
    {
      id: "g3",
      nome: "Avocado",
      grammiBase: 40,
      kcal: 64,
      pro: 1,
      carbo: 3,
      grassi: 6,
    },
    {
      id: "g4",
      nome: "Olive",
      grammiBase: 60,
      kcal: 87,
      pro: 1,
      carbo: 4,
      grassi: 9,
    },
  ],
};

const BUDGET_TOTALE = { kcal: 1910, pro: 150, carbo: 210, grassi: 52 };
const extraVuoto = { nome: "", kcal: 0, pro: 0, carbo: 0, grassi: 0 };

// --- COMPONENTI UI ESTERNI CON INTEGRAZIONE IA ---
const ModuloFuoriLista = ({ extra, setExtra }) => {
  const [visibile, setVisibile] = useState(false);
  const [loadingIA, setLoadingIA] = useState(false);
  const [testoLibero, setTestoLibero] = useState("");

  // --- FUNZIONE IA (Da collegare alle tue API in produzione) ---
  const chiediAllIA = async () => {
    if (!testoLibero) return;
    setLoadingIA(true);

    /* QUI IN FUTURO FARAI LA CHIAMATA VERA A OPENAI O GEMINI.
      Per ora nel sandbox simuliamo l'attesa di 1.5 secondi dell'IA
      e una risposta fittizia per farti vedere l'effetto "WOW" sulla UI.
    */
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulazione del JSON che ti restituirà l'IA:
    const mockRispostaIA = {
      nome:
        testoLibero.charAt(0).toUpperCase() + testoLibero.slice(1) + " (IA)",
      kcal: 280, // Valori finti per la simulazione
      pro: 6,
      carbo: 35,
      grassi: 14,
    };

    // Popoliamo i campi automaticamente!
    setExtra({
      nome: mockRispostaIA.nome,
      kcal: mockRispostaIA.kcal,
      pro: mockRispostaIA.pro,
      carbo: mockRispostaIA.carbo,
      grassi: mockRispostaIA.grassi,
    });

    setLoadingIA(false);
    setTestoLibero(""); // Svuoto la barra di ricerca
  };

  if (!visibile)
    return (
      <div style={{ textAlign: "right", marginTop: "10px" }}>
        <span
          style={{
            fontSize: "13px",
            color: "#e67e22",
            cursor: "pointer",
            fontWeight: "bold",
          }}
          onClick={() => setVisibile(true)}
        >
          + Aggiungi alimento fuori lista
        </span>
      </div>
    );

  return (
    <div
      style={{
        background: "#fdf2e9",
        padding: "12px",
        borderRadius: "8px",
        marginTop: "10px",
        border: "1px dashed #e67e22",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "12px",
          fontSize: "14px",
          fontWeight: "bold",
          color: "#d35400",
        }}
      >
        <span>🍔 Fuori Lista / Sgarro</span>
        <span
          style={{ cursor: "pointer", color: "#c0392b" }}
          onClick={() => {
            setVisibile(false);
            setExtra({ nome: "", kcal: 0, pro: 0, carbo: 0, grassi: 0 });
          }}
        >
          ❌ Rimuovi
        </span>
      </div>

      {/* NUOVA SEZIONE IA */}
      <div style={{ display: "flex", gap: "5px", marginBottom: "12px" }}>
        <input
          style={{
            flex: 1,
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #e67e22",
            backgroundColor: "#fff",
          }}
          placeholder="Es. 1 cornetto alla crema..."
          value={testoLibero}
          onChange={(e) => setTestoLibero(e.target.value)}
        />
        <button
          onClick={chiediAllIA}
          disabled={loadingIA}
          style={{
            padding: "8px 12px",
            background: loadingIA ? "#bdc3c7" : "#e67e22",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: loadingIA ? "not-allowed" : "pointer",
            fontWeight: "bold",
            transition: "0.2s",
          }}
        >
          {loadingIA ? "⏳ Calcolo..." : "✨ Trova Macro"}
        </button>
      </div>

      <div style={{ borderTop: "1px solid #fad7a1", margin: "10px 0" }}></div>

      {/* CAMPI CLASSICI */}
      <input
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "8px",
          borderRadius: "5px",
          border: "1px solid #ddd",
          boxSizing: "border-box",
        }}
        placeholder="Nome alimento"
        value={extra.nome}
        onChange={(e) => setExtra({ ...extra, nome: e.target.value })}
      />
      <div style={{ display: "flex", gap: "5px" }}>
        <input
          type="number"
          placeholder="Kcal"
          style={{
            width: "25%",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ddd",
          }}
          value={extra.kcal || ""}
          onChange={(e) => setExtra({ ...extra, kcal: e.target.value })}
        />
        <input
          type="number"
          placeholder="Pro"
          style={{
            width: "25%",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ddd",
          }}
          value={extra.pro || ""}
          onChange={(e) => setExtra({ ...extra, pro: e.target.value })}
        />
        <input
          type="number"
          placeholder="Carbo"
          style={{
            width: "25%",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ddd",
          }}
          value={extra.carbo || ""}
          onChange={(e) => setExtra({ ...extra, carbo: e.target.value })}
        />
        <input
          type="number"
          placeholder="Gra"
          style={{
            width: "25%",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ddd",
          }}
          value={extra.grassi || ""}
          onChange={(e) => setExtra({ ...extra, grassi: e.target.value })}
        />
      </div>
    </div>
  );
};

const RisultatoIA = ({ pastoNome, ricettaIA }) => {
  if (ricettaIA.pastoTarget === pastoNome) {
    return (
      <div
        style={{
          background: "#f5eef8",
          padding: "15px",
          borderRadius: "10px",
          border: "1px solid #d2b4de",
          marginTop: "15px",
          whiteSpace: "pre-line",
          fontSize: "15px",
          color: "#5b2c6f",
        }}
      >
        {ricettaIA.testo}
      </div>
    );
  }
  return null;
};

// --- APP PRINCIPALE ---
export default function App() {
  // 1. Inizializzazione: prova a leggere dalla memoria del telefono, altrimenti usa il default
  const [giornata, setGiornata] = useState(() => {
    const salvataggio = localStorage.getItem("dieta_paolo_v1");
    if (salvataggio) {
      try {
        return JSON.parse(salvataggio);
      } catch (e) {
        console.error("Errore nel caricamento dati", e);
      }
    }
    // Default se la memoria è vuota
    return {
      colazione: { base: db.colazione[0], extra: { ...extraVuoto } },
      spuntino1: { base: db.spuntini[0], extra: { ...extraVuoto } },
      spuntino2: { base: db.spuntini[1], extra: { ...extraVuoto } },
      pranzo: {
        carbo: { item: db.carbo[0], grammi: db.carbo[0].grammiBase },
        pro: { item: db.proteine[0], grammi: db.proteine[0].grammiBase },
        grassi: { item: db.grassi[0], grammi: db.grassi[0].grammiBase },
        extra: { ...extraVuoto },
      },
      cena: {
        carbo: { item: db.carbo[0], grammi: 80 },
        pro: { item: db.proteine[0], grammi: db.proteine[0].grammiBase },
        grassi: { item: db.grassi[0], grammi: db.grassi[0].grammiBase },
        extra: { ...extraVuoto },
      },
    };
  });

  // 2. Salvataggio automatico: ogni volta che cambi un alimento o un grammo, salva tutto
  React.useEffect(() => {
    localStorage.setItem("dieta_paolo_v1", JSON.stringify(giornata));
  }, [giornata]);

  // Funzione opzionale per resettare tutto (puoi chiamarla con un tasto se vuoi)
  const resetGiornata = () => {
    if (window.confirm("Vuoi azzerare i dati di oggi?")) {
      localStorage.removeItem("dieta_paolo_v1");
      window.location.reload();
    }
  };

  const [ricettaIA, setRicettaIA] = useState({ pastoTarget: "", testo: "" });

  // --- MOTORE MATEMATICO ---
  const calcPastoFisso = (pasto) => ({
    kcal: pasto.base.kcal + (Number(pasto.extra.kcal) || 0),
    pro: pasto.base.pro + (Number(pasto.extra.pro) || 0),
    carbo: pasto.base.carbo + (Number(pasto.extra.carbo) || 0),
    grassi: pasto.base.grassi + (Number(pasto.extra.grassi) || 0),
  });

  const calcIngrediente = (item, grammi) => ({
    kcal: (item.kcal / item.grammiBase) * grammi,
    pro: (item.pro / item.grammiBase) * grammi,
    carbo: (item.carbo / item.grammiBase) * grammi,
    grassi: (item.grassi / item.grammiBase) * grammi,
  });

  const calcPastoDinamico = (pasto) => {
    const mCarbo = calcIngrediente(pasto.carbo.item, pasto.carbo.grammi);
    const mPro = calcIngrediente(pasto.pro.item, pasto.pro.grammi);
    const mGrassi = calcIngrediente(pasto.grassi.item, pasto.grassi.grammi);
    return {
      kcal:
        mCarbo.kcal +
        mPro.kcal +
        mGrassi.kcal +
        (Number(pasto.extra.kcal) || 0),
      pro: mCarbo.pro + mPro.pro + mGrassi.pro + (Number(pasto.extra.pro) || 0),
      carbo:
        mCarbo.carbo +
        mPro.carbo +
        mGrassi.carbo +
        (Number(pasto.extra.carbo) || 0),
      grassi:
        mCarbo.grassi +
        mPro.grassi +
        mGrassi.grassi +
        (Number(pasto.extra.grassi) || 0),
    };
  };

  const macroColazione = calcPastoFisso(giornata.colazione);
  const macroSpuntino1 = calcPastoFisso(giornata.spuntino1);
  const macroSpuntino2 = calcPastoFisso(giornata.spuntino2);
  const macroPranzo = calcPastoDinamico(giornata.pranzo);
  const macroCena = calcPastoDinamico(giornata.cena);

  const consumatoFinoAlPomeriggio = {
    kcal:
      macroColazione.kcal +
      macroSpuntino1.kcal +
      macroSpuntino2.kcal +
      macroPranzo.kcal,
    pro:
      macroColazione.pro +
      macroSpuntino1.pro +
      macroSpuntino2.pro +
      macroPranzo.pro,
    carbo:
      macroColazione.carbo +
      macroSpuntino1.carbo +
      macroSpuntino2.carbo +
      macroPranzo.carbo,
    grassi:
      macroColazione.grassi +
      macroSpuntino1.grassi +
      macroSpuntino2.grassi +
      macroPranzo.grassi,
  };

  const totGiornata = {
    kcal: Math.round(consumatoFinoAlPomeriggio.kcal + macroCena.kcal),
    pro: Math.round(consumatoFinoAlPomeriggio.pro + macroCena.pro),
    carbo: Math.round(consumatoFinoAlPomeriggio.carbo + macroCena.carbo),
    grassi: Math.round(consumatoFinoAlPomeriggio.grassi + macroCena.grassi),
  };

  const rimanenzaCena = {
    carbo: Math.max(0, BUDGET_TOTALE.carbo - consumatoFinoAlPomeriggio.carbo),
    pro: Math.max(0, BUDGET_TOTALE.pro - consumatoFinoAlPomeriggio.pro),
    grassi: Math.max(
      0,
      BUDGET_TOTALE.grassi - consumatoFinoAlPomeriggio.grassi
    ),
  };

  const consigliCena = {
    carbo:
      Math.round(
        (rimanenzaCena.carbo / giornata.cena.carbo.item.carbo) *
          giornata.cena.carbo.item.grammiBase
      ) || 0,
    pro:
      Math.round(
        (rimanenzaCena.pro / giornata.cena.pro.item.pro) *
          giornata.cena.pro.item.grammiBase
      ) || 0,
    grassi:
      Math.round(
        (rimanenzaCena.grassi / giornata.cena.grassi.item.grassi) *
          giornata.cena.grassi.item.grammiBase
      ) || 0,
  };

  // --- LOGICA COLORI INTELLIGENTI ---
  const getColore = (valore, target) => {
    if (valore > target) return "#ff6b81"; // Rosso se in eccesso
    if (valore >= target * 0.9) return "#ffffff"; // Bianco se in target
    return "#feca57"; // Giallo se sotto
  };

  // --- IA CON GENERATORE VARIANTI ---
  const chiediIA = (nomePasto, datiPasto) => {
    let ricette = [];
    if (typeof datiPasto === "string") {
      ricette = [
        `🤖 Chef IA: Rendi [${datiPasto}] più sfizioso con una spolverata di cannella Ceylon.`,
        `🤖 Chef IA: Voglia di fresco? Prendi [${datiPasto}], frulla tutto se possibile, o mettilo in frigo per 20 min prima di mangiarlo!`,
        `🤖 Chef IA: Gustati [${datiPasto}] accompagnato da una tisana calda depurativa senza zuccheri.`,
      ];
    } else {
      ricette = [
        `🤖 Chef IA - Stile Padella: \nScotta ${datiPasto.pro.grammi}g di ${datiPasto.pro.item.nome} con rosmarino. Aggiungi ${datiPasto.carbo.grammi}g di ${datiPasto.carbo.item.nome} e condisci alla fine con ${datiPasto.grassi.grammi}g di ${datiPasto.grassi.item.nome}.`,
        `🤖 Chef IA - Stile Forno: \nMetti in teglia ${datiPasto.pro.grammi}g di ${datiPasto.pro.item.nome} e ${datiPasto.carbo.grammi}g di ${datiPasto.carbo.item.nome}. Spennella con ${datiPasto.grassi.grammi}g di ${datiPasto.grassi.item.nome}, spezie e cuoci a 200°!`,
        `🤖 Chef IA - Stile Veloce: \nCuoci ${datiPasto.pro.grammi}g di ${datiPasto.pro.item.nome} a striscioline in padella. Salta a fuoco vivo aggiungendo ${datiPasto.carbo.grammi}g di ${datiPasto.carbo.item.nome} e condisci a crudo con ${datiPasto.grassi.grammi}g di ${datiPasto.grassi.item.nome}.`,
      ];
    }
    const ricettaCasuale = ricette[Math.floor(Math.random() * ricette.length)];
    setRicettaIA({ pastoTarget: nomePasto, testo: ricettaCasuale });
  };

  const stili = {
    card: {
      background: "white",
      padding: "20px",
      borderRadius: "16px",
      marginBottom: "20px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      border: "1px solid #f0f0f0",
    },
    select: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ddd",
      backgroundColor: "#f9f9f9",
      fontSize: "14px",
      cursor: "pointer",
    },
    bottoneIA: {
      width: "100%",
      padding: "12px",
      background: "linear-gradient(135deg, #8e44ad, #9b59b6)",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      marginTop: "10px",
      fontWeight: "bold",
    },
  };

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        padding: "20px",
        maxWidth: "600px",
        margin: "auto",
        color: "#2c3e50",
        backgroundColor: "#f4f7f6",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "5px" }}>
        Piano Paolo Enrico
      </h1>
      <p
        style={{
          textAlign: "center",
          color: "#7f8c8d",
          fontSize: "14px",
          marginBottom: "20px",
        }}
      >
        Monitoraggio Completo 🎯
      </p>

      {/* CRUSCOTTO TOTALI */}
      <div
        style={{
          background: "#2c3e50",
          padding: "15px",
          borderRadius: "12px",
          marginBottom: "20px",
          display: "flex",
          justifyContent: "space-between",
          textAlign: "center",
          boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
        }}
      >
        <div>
          <span
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: getColore(totGiornata.kcal, BUDGET_TOTALE.kcal),
            }}
          >
            {totGiornata.kcal}
          </span>{" "}
          <span style={{ color: "#7f8c8d" }}>/ {BUDGET_TOTALE.kcal}</span>
          <br />
          <span style={{ fontSize: "12px", color: "#bdc3c7" }}>KCAL</span>
        </div>
        <div>
          <span
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: getColore(totGiornata.pro, BUDGET_TOTALE.pro),
            }}
          >
            {totGiornata.pro}
          </span>{" "}
          <span style={{ color: "#7f8c8d" }}>/ {BUDGET_TOTALE.pro}g</span>
          <br />
          <span style={{ fontSize: "12px", color: "#bdc3c7" }}>PRO</span>
        </div>
        <div>
          <span
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: getColore(totGiornata.carbo, BUDGET_TOTALE.carbo),
            }}
          >
            {totGiornata.carbo}
          </span>{" "}
          <span style={{ color: "#7f8c8d" }}>/ {BUDGET_TOTALE.carbo}g</span>
          <br />
          <span style={{ fontSize: "12px", color: "#bdc3c7" }}>CARBO</span>
        </div>
        <div>
          <span
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: getColore(totGiornata.grassi, BUDGET_TOTALE.grassi),
            }}
          >
            {totGiornata.grassi}
          </span>{" "}
          <span style={{ color: "#7f8c8d" }}>/ {BUDGET_TOTALE.grassi}g</span>
          <br />
          <span style={{ fontSize: "12px", color: "#bdc3c7" }}>GRASSI</span>
        </div>
      </div>

      {/* 1. COLAZIONE */}
      <div style={stili.card}>
        <h3 style={{ margin: "0 0 10px 0" }}>
          ☕ Colazione{" "}
          <span style={{ float: "right", color: "#27ae60", fontSize: "16px" }}>
            {Math.round(macroColazione.kcal)} kcal
          </span>
        </h3>
        <select
          style={stili.select}
          value={giornata.colazione.base.id}
          onChange={(e) =>
            setGiornata({
              ...giornata,
              colazione: {
                ...giornata.colazione,
                base: db.colazione.find((i) => i.id === e.target.value),
              },
            })
          }
        >
          {db.colazione.map((o) => (
            <option key={o.id} value={o.id}>
              {o.nome}
            </option>
          ))}
        </select>
        <ModuloFuoriLista
          extra={giornata.colazione.extra}
          setExtra={(val) =>
            setGiornata({
              ...giornata,
              colazione: { ...giornata.colazione, extra: val },
            })
          }
        />
        <button
          onClick={() => chiediIA("Colazione", giornata.colazione.base.nome)}
          style={stili.bottoneIA}
        >
          {ricettaIA.pastoTarget === "Colazione"
            ? "🔄 Altra Idea IA"
            : "✨ Consigli IA"}
        </button>
        <RisultatoIA pastoNome="Colazione" ricettaIA={ricettaIA} />
      </div>

      {/* 2. SPUNTINO MATTINA */}
      <div style={stili.card}>
        <h3 style={{ margin: "0 0 10px 0" }}>
          🍏 Spuntino Mattina{" "}
          <span style={{ float: "right", color: "#27ae60", fontSize: "16px" }}>
            {Math.round(macroSpuntino1.kcal)} kcal
          </span>
        </h3>
        <select
          style={stili.select}
          value={giornata.spuntino1.base.id}
          onChange={(e) =>
            setGiornata({
              ...giornata,
              spuntino1: {
                ...giornata.spuntino1,
                base: db.spuntini.find((i) => i.id === e.target.value),
              },
            })
          }
        >
          {db.spuntini.map((o) => (
            <option key={o.id} value={o.id}>
              {o.nome}
            </option>
          ))}
        </select>
        <ModuloFuoriLista
          extra={giornata.spuntino1.extra}
          setExtra={(val) =>
            setGiornata({
              ...giornata,
              spuntino1: { ...giornata.spuntino1, extra: val },
            })
          }
        />
        <button
          onClick={() => chiediIA("Spuntino1", giornata.spuntino1.base.nome)}
          style={stili.bottoneIA}
        >
          {ricettaIA.pastoTarget === "Spuntino1"
            ? "🔄 Altra Idea IA"
            : "✨ Consigli IA"}
        </button>
        <RisultatoIA pastoNome="Spuntino1" ricettaIA={ricettaIA} />
      </div>

      {/* 3. PRANZO */}
      <div style={stili.card}>
        <h3 style={{ margin: "0 0 15px 0" }}>
          🍝 Pranzo{" "}
          <span style={{ float: "right", color: "#27ae60" }}>
            {Math.round(macroPranzo.kcal)} kcal
          </span>
        </h3>
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "10px",
            alignItems: "center",
          }}
        >
          <select
            style={{ flex: "1", padding: "10px", borderRadius: "8px" }}
            value={giornata.pranzo.carbo.item.id}
            onChange={(e) =>
              setGiornata({
                ...giornata,
                pranzo: {
                  ...giornata.pranzo,
                  carbo: {
                    item: db.carbo.find((i) => i.id === e.target.value),
                    grammi: db.carbo.find((i) => i.id === e.target.value)
                      .grammiBase,
                  },
                },
              })
            }
          >
            {db.carbo.map((o) => (
              <option key={o.id} value={o.id}>
                {o.nome}
              </option>
            ))}
          </select>
          <input
            type="number"
            style={{
              width: "60px",
              padding: "10px",
              borderRadius: "8px",
              textAlign: "center",
            }}
            value={giornata.pranzo.carbo.grammi}
            onChange={(e) =>
              setGiornata({
                ...giornata,
                pranzo: {
                  ...giornata.pranzo,
                  carbo: {
                    ...giornata.pranzo.carbo,
                    grammi: Number(e.target.value),
                  },
                },
              })
            }
          />{" "}
          <span style={{ fontSize: "14px" }}>g</span>
        </div>
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "10px",
            alignItems: "center",
          }}
        >
          <select
            style={{ flex: "1", padding: "10px", borderRadius: "8px" }}
            value={giornata.pranzo.pro.item.id}
            onChange={(e) =>
              setGiornata({
                ...giornata,
                pranzo: {
                  ...giornata.pranzo,
                  pro: {
                    item: db.proteine.find((i) => i.id === e.target.value),
                    grammi: db.proteine.find((i) => i.id === e.target.value)
                      .grammiBase,
                  },
                },
              })
            }
          >
            {db.proteine.map((o) => (
              <option key={o.id} value={o.id}>
                {o.nome}
              </option>
            ))}
          </select>
          <input
            type="number"
            style={{
              width: "60px",
              padding: "10px",
              borderRadius: "8px",
              textAlign: "center",
            }}
            value={giornata.pranzo.pro.grammi}
            onChange={(e) =>
              setGiornata({
                ...giornata,
                pranzo: {
                  ...giornata.pranzo,
                  pro: {
                    ...giornata.pranzo.pro,
                    grammi: Number(e.target.value),
                  },
                },
              })
            }
          />{" "}
          <span style={{ fontSize: "14px" }}>g</span>
        </div>
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "10px",
            alignItems: "center",
          }}
        >
          <select
            style={{ flex: "1", padding: "10px", borderRadius: "8px" }}
            value={giornata.pranzo.grassi.item.id}
            onChange={(e) =>
              setGiornata({
                ...giornata,
                pranzo: {
                  ...giornata.pranzo,
                  grassi: {
                    item: db.grassi.find((i) => i.id === e.target.value),
                    grammi: db.grassi.find((i) => i.id === e.target.value)
                      .grammiBase,
                  },
                },
              })
            }
          >
            {db.grassi.map((o) => (
              <option key={o.id} value={o.id}>
                {o.nome}
              </option>
            ))}
          </select>
          <input
            type="number"
            style={{
              width: "60px",
              padding: "10px",
              borderRadius: "8px",
              textAlign: "center",
            }}
            value={giornata.pranzo.grassi.grammi}
            onChange={(e) =>
              setGiornata({
                ...giornata,
                pranzo: {
                  ...giornata.pranzo,
                  grassi: {
                    ...giornata.pranzo.grassi,
                    grammi: Number(e.target.value),
                  },
                },
              })
            }
          />{" "}
          <span style={{ fontSize: "14px" }}>g</span>
        </div>
        <ModuloFuoriLista
          extra={giornata.pranzo.extra}
          setExtra={(val) =>
            setGiornata({
              ...giornata,
              pranzo: { ...giornata.pranzo, extra: val },
            })
          }
        />
        <button
          onClick={() => chiediIA("Pranzo", giornata.pranzo)}
          style={stili.bottoneIA}
        >
          {ricettaIA.pastoTarget === "Pranzo"
            ? "🔄 Altra Ricetta IA"
            : "✨ Ricetta IA"}
        </button>
        <RisultatoIA pastoNome="Pranzo" ricettaIA={ricettaIA} />
      </div>

      {/* 4. SPUNTINO POMERIGGIO */}
      <div style={stili.card}>
        <h3 style={{ margin: "0 0 10px 0" }}>
          🍌 Spuntino Pomeriggio{" "}
          <span style={{ float: "right", color: "#27ae60", fontSize: "16px" }}>
            {Math.round(macroSpuntino2.kcal)} kcal
          </span>
        </h3>
        <select
          style={stili.select}
          value={giornata.spuntino2.base.id}
          onChange={(e) =>
            setGiornata({
              ...giornata,
              spuntino2: {
                ...giornata.spuntino2,
                base: db.spuntini.find((i) => i.id === e.target.value),
              },
            })
          }
        >
          {db.spuntini.map((o) => (
            <option key={o.id} value={o.id}>
              {o.nome}
            </option>
          ))}
        </select>
        <ModuloFuoriLista
          extra={giornata.spuntino2.extra}
          setExtra={(val) =>
            setGiornata({
              ...giornata,
              spuntino2: { ...giornata.spuntino2, extra: val },
            })
          }
        />
        <button
          onClick={() => chiediIA("Spuntino2", giornata.spuntino2.base.nome)}
          style={stili.bottoneIA}
        >
          {ricettaIA.pastoTarget === "Spuntino2"
            ? "🔄 Altra Idea IA"
            : "✨ Consigli IA"}
        </button>
        <RisultatoIA pastoNome="Spuntino2" ricettaIA={ricettaIA} />
      </div>

      {/* 5. CENA */}
      <div style={{ ...stili.card, border: "2px solid #3498db" }}>
        <h3 style={{ margin: "0 0 15px 0" }}>
          🌙 Cena (Compensata){" "}
          <span style={{ float: "right", color: "#3498db" }}>
            {Math.round(macroCena.kcal)} kcal
          </span>
        </h3>
        <p style={{ fontSize: "12px", color: "#7f8c8d", marginTop: "-10px" }}>
          *Guarda le quantità "Max" per rispettare i tuoi macro di oggi.
        </p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "10px",
            alignItems: "center",
          }}
        >
          <select
            style={{ flex: "1", padding: "10px", borderRadius: "8px" }}
            value={giornata.cena.carbo.item.id}
            onChange={(e) =>
              setGiornata({
                ...giornata,
                cena: {
                  ...giornata.cena,
                  carbo: {
                    item: db.carbo.find((i) => i.id === e.target.value),
                    grammi: consigliCena.carbo,
                  },
                },
              })
            }
          >
            {db.carbo.map((o) => (
              <option key={o.id} value={o.id}>
                {o.nome}
              </option>
            ))}
          </select>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <input
                type="number"
                style={{
                  width: "60px",
                  padding: "10px",
                  borderRadius: "8px",
                  textAlign: "center",
                  border:
                    giornata.cena.carbo.grammi > consigliCena.carbo
                      ? "2px solid #e74c3c"
                      : "1px solid #ddd",
                }}
                value={giornata.cena.carbo.grammi}
                onChange={(e) =>
                  setGiornata({
                    ...giornata,
                    cena: {
                      ...giornata.cena,
                      carbo: {
                        ...giornata.cena.carbo,
                        grammi: Number(e.target.value),
                      },
                    },
                  })
                }
              />{" "}
              <span style={{ fontSize: "14px", marginLeft: "5px" }}>g</span>
            </div>
            <span
              style={{ fontSize: "10px", color: "#3498db", fontWeight: "bold" }}
            >
              Max: {consigliCena.carbo}g
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "10px",
            alignItems: "center",
          }}
        >
          <select
            style={{ flex: "1", padding: "10px", borderRadius: "8px" }}
            value={giornata.cena.pro.item.id}
            onChange={(e) =>
              setGiornata({
                ...giornata,
                cena: {
                  ...giornata.cena,
                  pro: {
                    item: db.proteine.find((i) => i.id === e.target.value),
                    grammi: consigliCena.pro,
                  },
                },
              })
            }
          >
            {db.proteine.map((o) => (
              <option key={o.id} value={o.id}>
                {o.nome}
              </option>
            ))}
          </select>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <input
                type="number"
                style={{
                  width: "60px",
                  padding: "10px",
                  borderRadius: "8px",
                  textAlign: "center",
                  border:
                    giornata.cena.pro.grammi > consigliCena.pro
                      ? "2px solid #e74c3c"
                      : "1px solid #ddd",
                }}
                value={giornata.cena.pro.grammi}
                onChange={(e) =>
                  setGiornata({
                    ...giornata,
                    cena: {
                      ...giornata.cena,
                      pro: {
                        ...giornata.cena.pro,
                        grammi: Number(e.target.value),
                      },
                    },
                  })
                }
              />{" "}
              <span style={{ fontSize: "14px", marginLeft: "5px" }}>g</span>
            </div>
            <span
              style={{ fontSize: "10px", color: "#3498db", fontWeight: "bold" }}
            >
              Max: {consigliCena.pro}g
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "10px",
            alignItems: "center",
          }}
        >
          <select
            style={{ flex: "1", padding: "10px", borderRadius: "8px" }}
            value={giornata.cena.grassi.item.id}
            onChange={(e) =>
              setGiornata({
                ...giornata,
                cena: {
                  ...giornata.cena,
                  grassi: {
                    item: db.grassi.find((i) => i.id === e.target.value),
                    grammi: consigliCena.grassi,
                  },
                },
              })
            }
          >
            {db.grassi.map((o) => (
              <option key={o.id} value={o.id}>
                {o.nome}
              </option>
            ))}
          </select>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <input
                type="number"
                style={{
                  width: "60px",
                  padding: "10px",
                  borderRadius: "8px",
                  textAlign: "center",
                  border:
                    giornata.cena.grassi.grammi > consigliCena.grassi
                      ? "2px solid #e74c3c"
                      : "1px solid #ddd",
                }}
                value={giornata.cena.grassi.grammi}
                onChange={(e) =>
                  setGiornata({
                    ...giornata,
                    cena: {
                      ...giornata.cena,
                      grassi: {
                        ...giornata.cena.grassi,
                        grammi: Number(e.target.value),
                      },
                    },
                  })
                }
              />{" "}
              <span style={{ fontSize: "14px", marginLeft: "5px" }}>g</span>
            </div>
            <span
              style={{ fontSize: "10px", color: "#3498db", fontWeight: "bold" }}
            >
              Max: {consigliCena.grassi}g
            </span>
          </div>
        </div>

        <ModuloFuoriLista
          extra={giornata.cena.extra}
          setExtra={(val) =>
            setGiornata({ ...giornata, cena: { ...giornata.cena, extra: val } })
          }
        />
        <button
          onClick={() => chiediIA("Cena", giornata.cena)}
          style={stili.bottoneIA}
        >
          {ricettaIA.pastoTarget === "Cena"
            ? "🔄 Altra Ricetta IA"
            : "✨ Ricetta IA"}
        </button>
        <RisultatoIA pastoNome="Cena" ricettaIA={ricettaIA} />
      </div>
    </div>
  );
}
