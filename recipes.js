// Standard-Rezepte aus deiner persönlichen Rezept-Datenbank (rezepte.md)
// Eigene Rezepte, die du in der App anlegst, werden zusätzlich im Browser (localStorage) gespeichert.

window.DEFAULT_RECIPES = [
  {
    id: "hafer-gemuesecurry-tm6",
    title: "Hafer Gemüsecurry",
    subtitle: "Schnelles cremiges Thai-Curry auf Haferflocken-Basis mit Gemüse nach Wahl (von Janine)",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 20,
    tmTimeMin: 15,
    difficulty: "Einfach",
    tags: ["TM6", "Vegan", "Curry", "Haferflocken", "Kokosmilch", "Schnell"],
    nutrition: {
      scope: "1 Portion (1/4 Topf mit ca. 500 g Gemüse)",
      kcal: 285,
      protein: 6.9,
      carbs: 23.0,
      fat: 16.5,
      fiber: 6.3
    },
    ingredients: [
      { name: "Knoblauchzehen", amount: 3, unit: "Zehen", note: "3–4 Zehen" },
      { name: "Zwiebel", amount: 100, unit: "g" },
      { name: "Natives Olivenöl", amount: 20, unit: "g" },
      { name: "Haferflocken", amount: 100, unit: "g" },
      { name: "Kokosmilch", amount: 200, unit: "g" },
      { name: "Wasser", amount: 650, unit: "g" },
      { name: "Rote Thai-Currypaste", amount: 28, unit: "g", note: "25–30 g (ca. 1,5 EL)" },
      { name: "Gewürzpaste", amount: 2.5, unit: "TL", note: "2–3 TL" },
      { name: "Salz", amount: 0.5, unit: "TL" },
      { name: "Pfeffer", amount: 0.5, unit: "TL" },
      { name: "Gemüse nach Wahl", amount: 500, unit: "g", note: "z. B. Brokkoli, Paprika, Zucchini" }
    ],
    steps: [
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Knoblauchzehen",
        amount: 3,
        unit: "Zehen",
        note: "3–4 Zehen"
      },
      {
        type: "cook",
        label: "Zerkleinern",
        timeSec: 4,
        temp: null,
        speed: "5",
        reverse: false
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Zwiebel",
        amount: 100,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Zerkleinern",
        timeSec: 3,
        temp: null,
        speed: "5",
        reverse: false
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Natives Olivenöl",
        amount: 20,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Andünsten",
        timeSec: 210,
        temp: "120 °C",
        speed: "1,5",
        reverse: true,
        note: "3 Min. 30 Sek. im Linkslauf dünsten."
      },
      {
        type: "add",
        label: "Curry-Basis zugeben",
        ingredient: "Haferflocken, Kokosmilch, Wasser & Gewürze",
        checklist: [
          "100 g Haferflocken",
          "200 g Kokosmilch",
          "650 g Wasser",
          "25–30 g (ca. 1,5 EL) rote Thai-Currypaste",
          "2–3 TL Gewürzpaste",
          "0,5 TL Salz & 0,5 TL Pfeffer"
        ]
      },
      {
        type: "cook",
        label: "Aufkochen",
        timeSec: 300,
        temp: "95 °C",
        speed: "2",
        reverse: true,
        note: "5 Min. bei 95 °C im Linkslauf kochen."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Gemüse nach Wahl (z. B. Brokkoli, Paprika, Zucchini)",
        amount: 500,
        unit: "g",
        note: "Menge nach Geschmack in mundgerechten Stücken",
        scale: true
      },
      {
        type: "cook",
        label: "Fertig garen",
        timeSec: 330,
        temp: "95 °C",
        speed: "2",
        reverse: true,
        note: "5 Min. 30 Sek. bei 95 °C im Linkslauf garen."
      },
      {
        type: "serve",
        label: "Fertig & Servieren",
        instruction: "Hafer Gemüsecurry abschmecken und heiß servieren.",
        note: "Tipp: Super schnell & leicht (ca. 285 kcal/Portion) – für extra Eiweiß einfach Räuchertofu, Kichererbsen oder Hähnchen ergänzen."
      }
    ]
  },
  {
    id: "baerlauchsuppe-broccoli-frischkaese-tm6",
    title: "Schnelle Bärlauchsuppe mit Broccoli und Frischkäse",
    subtitle: "Leuchtend grüne Cremesuppe mit Bärlauch, Erbsen & gebratenen Krabben (von Janine)",
    category: "Suppe",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 30,
    tmTimeMin: 26,
    difficulty: "Einfach",
    tags: ["TM6", "Suppe", "Bärlauch", "Brokkoli", "Krabben", "High-Protein"],
    nutrition: {
      scope: "1 Portion (1/4 inkl. Krabben & Schmand)",
      kcal: 385,
      protein: 26.8,
      carbs: 30.5,
      fat: 15.3,
      fiber: 9.8
    },
    ingredients: [
      { name: "Bärlauch", amount: 15, unit: "g" },
      { name: "Broccoli, geputzt in Stücken", amount: 750, unit: "g" },
      { name: "Kartoffeln, geschält in Stücken", amount: 250, unit: "g" },
      { name: "Wasser (zum Garen)", amount: 200, unit: "ml" },
      { name: "Natron oder Backpulver", amount: 1, unit: "Msp", note: "erhält die leuchtend grüne Farbe" },
      { name: "Gemüsebrühe", amount: 350, unit: "ml" },
      { name: "Milch", amount: 500, unit: "ml" },
      { name: "Frischkäse (gern light)", amount: 120, unit: "g" },
      { name: "Muskat", amount: 2, unit: "Msp" },
      { name: "Zucker", amount: 1, unit: "TL" },
      { name: "Salz & Pfeffer", amount: null, unit: "nach Geschmack" },
      { name: "Erbsen", amount: 200, unit: "g" },
      { name: "Tiefsee- oder Nordseekrabben + Butter/Öl", amount: 200, unit: "g", note: "separat anbraten" },
      { name: "Schmand", amount: 100, unit: "g", note: "zum Servieren" }
    ],
    steps: [
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Bärlauchblätter",
        amount: 15,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Zerkleinern",
        timeSec: 1,
        temp: null,
        speed: "Turbo",
        reverse: false,
        note: "1 Sek. / Turbo zerkleinern."
      },
      {
        type: "pour",
        label: "Umfüllen",
        instruction: "Zerkleinerten Bärlauch aus dem Mixtopf nehmen und beiseitestellen."
      },
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Broccoli, Kartoffeln, Wasser & Natron",
        checklist: [
          "750 g Broccoli, geputzt in Stücken",
          "250 g Kartoffeln, geschält in Stücken",
          "200 ml Wasser",
          "1 Msp Natron oder Backpulver (für leuchtendes Grün)"
        ]
      },
      {
        type: "cook",
        label: "Garen",
        timeSec: 1200,
        temp: "100 °C",
        speed: "1",
        reverse: false,
        note: "20 Min. garen. In der Zwischenzeit die 200 g Krabben in etwas Öl oder Butter in einer Pfanne anbraten."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Gemüsebrühe & Frischkäse",
        checklist: [
          "350 ml Gemüsebrühe",
          "120 g Frischkäse (gern light)"
        ]
      },
      {
        type: "cook",
        label: "Pürieren (aufsteigend)",
        timeSec: 40,
        temp: null,
        speed: "4–8",
        reverse: false,
        note: "40 Sek. aufsteigend von Stufe 4 bis Stufe 8 fein pürieren."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Milch & zerkleinerter Bärlauch",
        amount: 500,
        unit: "ml",
        note: "Milch + beiseitegestellten Bärlauch zugeben (bei Bedarf noch etwas Milch, falls die Suppe zu dick ist).",
        scale: true
      },
      {
        type: "cook",
        label: "Nochmals pürieren",
        timeSec: 20,
        temp: null,
        speed: "8",
        reverse: false,
        note: "20 Sek. auf Stufe 8 cremig aufmixen."
      },
      {
        type: "add",
        label: "Zugeben & Würzen",
        ingredient: "Erbsen & Gewürze",
        checklist: [
          "200 g Erbsen",
          "2 Msp Muskat & 1 TL Zucker",
          "Salz & Pfeffer nach Geschmack"
        ]
      },
      {
        type: "cook",
        label: "Final erhitzen",
        timeSec: 300,
        temp: "100 °C",
        speed: "1",
        reverse: true,
        note: "5 Min. bei 100 °C fertig garen."
      },
      {
        type: "serve",
        label: "Fertig & Servieren",
        instruction: "Mit Pfeffer, Salz und Muskat abschmecken und mit den gebratenen Krabben sowie einem Klecks Schmand servieren."
      }
    ]
  },
  {
    id: "baerlauch-bulgur-salat-feta-tm6",
    title: "Bärlauch-Bulgur-Salat mit Cherry-Tomaten und Feta",
    subtitle: "Frischer mediterraner Bulgursalat mit Granatapfelkernen, Möhren & Bärlauch (von Janine)",
    category: "Salat",
    device: "TM6",
    servings: 6,
    servingsLabel: "6 Portionen",
    totalTimeMin: 60,
    tmTimeMin: 20,
    difficulty: "Einfach",
    tags: ["TM6", "Salat", "Bulgur", "Bärlauch", "Feta", "Granatapfel", "Vegetarisch"],
    nutrition: {
      scope: "1 Portion (1/6 Schüssel)",
      kcal: 279,
      protein: 11.7,
      carbs: 31.0,
      fat: 11.6,
      fiber: 6.5
    },
    ingredients: [
      { name: "Bärlauchblätter, frisch, grob gehackt", amount: 30, unit: "g" },
      { name: "Möhren, in Stücken", amount: 150, unit: "g" },
      { name: "Zwiebel, halbiert", amount: 90, unit: "g" },
      { name: "Olivenöl", amount: 15, unit: "g" },
      { name: "Curry", amount: 1.5, unit: "TL" },
      { name: "Kreuzkümmel (Cumin), gemahlen", amount: 0.5, unit: "TL" },
      { name: "Wasser", amount: 450, unit: "g" },
      { name: "Gewürzpaste für Gemüsebrühe", amount: 1.5, unit: "geh. TL" },
      { name: "Salz", amount: 1.25, unit: "TL" },
      { name: "Bulgur", amount: 180, unit: "g" },
      { name: "Zitronensaft, frisch gepresst", amount: 30, unit: "g" },
      { name: "Cherry-Tomaten, halbiert", amount: 380, unit: "g", note: "Tipp: alternativ halbierte Erdbeeren" },
      { name: "Feta, zerbröselt", amount: 230, unit: "g" },
      { name: "Granatapfelkerne", amount: 150, unit: "g" }
    ],
    steps: [
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Bärlauch, Möhren & Zwiebel",
        checklist: [
          "30 g Bärlauchblätter, grob gehackt",
          "150 g Möhren, in Stücken",
          "90 g Zwiebel, halbiert"
        ]
      },
      {
        type: "cook",
        label: "Zerkleinern",
        timeSec: 7,
        temp: null,
        speed: "5",
        reverse: false
      },
      {
        type: "spatula",
        label: "Nach unten schieben",
        instruction: "Mit dem Spatel nach unten schieben."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Olivenöl, Curry & Kreuzkümmel",
        checklist: [
          "15 g Olivenöl",
          "1,5 TL Curry",
          "0,5 TL Kreuzkümmel (Cumin)"
        ]
      },
      {
        type: "cook",
        label: "Andünsten",
        timeSec: 210,
        temp: "120 °C",
        speed: "1",
        reverse: false,
        note: "3 Min. 30 Sek. bei 120 °C dünsten."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Wasser, Gewürzpaste, Salz, Bulgur & Zitronensaft",
        checklist: [
          "450 g Wasser",
          "1,5 gehäufte TL Gewürzpaste",
          "1,25 TL Salz",
          "180 g Bulgur",
          "30 g Zitronensaft, frisch gepresst"
        ]
      },
      {
        type: "cook",
        label: "Bulgur garen",
        timeSec: 990,
        temp: "100 °C",
        speed: "🥄 Sanftrührstufe",
        reverse: true,
        note: "16 Min. 30 Sek. im Linkslauf auf Sanftrührstufe garen. In dieser Zeit 380 g Cherry-Tomaten halbieren."
      },
      {
        type: "pour",
        label: "Umfüllen & Quellen lassen",
        instruction: "Die Bulgur-Mischung in eine große Schüssel umfüllen und ca. 20 Minuten abkühlen und quellen lassen."
      },
      {
        type: "serve",
        label: "Fertigstellen & Servieren",
        instruction: "Schüssel auf den Mixtopfdeckel stellen, 380 g halbierte Cherry-Tomaten, 230 g zerbröselten Feta und 150 g Granatapfelkerne einwiegen, vermischen, abschmecken und servieren.",
        note: "Tipp: Statt der Cherry-Tomaten kannst du auch halbierte Erdbeeren verwenden!"
      }
    ]
  },
  {
    id: "spinat-suesskartoffel-salat-walnusspesto-tm6",
    title: "Spinat-Süßkartoffel-Salat mit Walnuss-Pesto",
    subtitle: "Lauwarmer Power-Salat mit Kichererbsen, Avocado, Feta & hausgemachtem Walnuss-Pesto (von Janine)",
    category: "Salat",
    device: "TM6",
    servings: 2,
    servingsLabel: "2 große Portionen (oder 3–4 Beilagen)",
    totalTimeMin: 30,
    tmTimeMin: 15,
    difficulty: "Einfach",
    tags: ["TM6", "Salat", "Süßkartoffel", "Spinat", "Kichererbsen", "Walnuss", "Pesto", "Avocado", "Feta"],
    nutrition: {
      scope: "1 große Portion (1/2 Rezept)",
      kcal: 1184,
      protein: 34.5,
      carbs: 61.0,
      fat: 91.5,
      fiber: 20.5
    },
    ingredients: [
      { name: "Parmesan, in Stücken", amount: 45, unit: "g" },
      { name: "Walnusshälften", amount: 45, unit: "g" },
      { name: "Getrocknete Tomaten in Öl, abgetropft", amount: 40, unit: "g", note: "ca. 6 Stück" },
      { name: "Zitronensaft", amount: 40, unit: "g" },
      { name: "Öl", amount: 75, unit: "g", note: "60 g fürs Pesto + 15 g für Süßkartoffel" },
      { name: "Wasser", amount: 30, unit: "g" },
      { name: "Salz", amount: 0.75, unit: "TL" },
      { name: "Pfeffer", amount: 3, unit: "Prisen" },
      { name: "Süßkartoffel, in Würfeln (1–2 cm)", amount: 230, unit: "g" },
      { name: "Avocados, klein, reif", amount: 1.5, unit: "Stück" },
      { name: "Feta", amount: 120, unit: "g" },
      { name: "Cherry-Tomaten", amount: 120, unit: "g" },
      { name: "Babyspinat", amount: 75, unit: "g" },
      { name: "Kichererbsen (Dose), abgetropft", amount: 190, unit: "g" }
    ],
    steps: [
      {
        type: "add",
        label: "Pesto-Basis in den Mixtopf",
        ingredient: "Parmesan, Walnüsse & getrocknete Tomaten",
        checklist: [
          "45 g Parmesan, in Stücken",
          "45 g Walnusshälften",
          "6 getrocknete Tomaten in Öl, abgetropft (ca. 40 g)"
        ]
      },
      {
        type: "cook",
        label: "Zerkleinern",
        timeSec: 9,
        temp: null,
        speed: "8",
        reverse: false
      },
      {
        type: "spatula",
        label: "Nach unten schieben",
        instruction: "Mit dem Spatel nach unten schieben."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Zitronensaft, Öl, Wasser, Salz & Pfeffer",
        checklist: [
          "40 g Zitronensaft",
          "60 g Öl",
          "30 g Wasser",
          "3/4 TL Salz & 3 Prisen Pfeffer"
        ]
      },
      {
        type: "cook",
        label: "Pesto mixen",
        timeSec: 15,
        temp: null,
        speed: "8",
        reverse: false
      },
      {
        type: "pour",
        label: "Umfüllen & Spülen",
        instruction: "Walnuss-Pesto umfüllen und den Mixtopf kurz spülen."
      },
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Süßkartoffelwürfel & 15 g Öl",
        checklist: [
          "230 g Süßkartoffel, in Würfeln (1–2 cm)",
          "15 g Öl"
        ]
      },
      {
        type: "cook",
        label: "Süßkartoffel dünsten",
        timeSec: 870,
        temp: "120 °C",
        speed: "🥄 Sanftrührstufe",
        reverse: true,
        note: "14 Min. 30 Sek. im Linkslauf dünsten. Währenddessen 1,5 Avocados & 120 g Feta würfeln (1,5 cm), 120 g Cherry-Tomaten halbieren und mit 75 g Babyspinat & 190 g Kichererbsen in eine Salatschüssel geben."
      },
      {
        type: "serve",
        label: "Vermischen & Servieren",
        instruction: "Warme Süßkartoffeln und das Walnuss-Pesto in die Salatschüssel geben, alles vermischen, abschmecken und servieren.",
        note: "Kalorien-Hinweis: Sehr energiereich (1/2 = ca. 1.184 kcal). Für 700–800 kcal einfach auf 3 Portionen aufteilen oder im Pesto 30 g statt 60 g Öl + etwas mehr Wasser nutzen!"
      }
    ]
  },
  {
    id: "osternester-hefeteig-tm6",
    title: "Osternester",
    subtitle: "Fluffige Quark-Hefeteig-Nester mit Zitronenabrieb (von Janine)",
    category: "Backen",
    device: "TM6",
    servings: 20,
    servingsLabel: "20 Stück",
    totalTimeMin: 70,
    tmTimeMin: 6,
    difficulty: "Einfach",
    tags: ["TM6", "Backen", "Hefeteig", "Quark", "Ostern", "Gebäck"],
    nutrition: {
      scope: "1 Osternest (1/20)",
      kcal: 180,
      protein: 4.4,
      carbs: 24.8,
      fat: 6.5,
      fiber: 1.0
    },
    ingredients: [
      { name: "Milch", amount: 125, unit: "g" },
      { name: "Frische Hefe", amount: 1, unit: "Würfel" },
      { name: "Zucker", amount: 125, unit: "g" },
      { name: "Vanillezucker, selbst gemacht", amount: 1, unit: "TL" },
      { name: "Mehl (+ etwas zum Bearbeiten)", amount: 500, unit: "g" },
      { name: "Salz", amount: 1, unit: "Prise" },
      { name: "Zitronenabrieb", amount: 1, unit: "TL" },
      { name: "Eier", amount: 2, unit: "Stück" },
      { name: "Butter, in Stücken", amount: 125, unit: "g" },
      { name: "Magerquark", amount: 125, unit: "g" },
      { name: "Eigelb + etwas Milch (zum Bestreichen)", amount: 1, unit: "Stück" }
    ],
    steps: [
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Milch, zerbröselte Hefe & Vanillezucker",
        checklist: [
          "125 g Milch",
          "1 Würfel frische Hefe, zerbröselt",
          "1 TL Vanillezucker"
        ]
      },
      {
        type: "cook",
        label: "Erwärmen & Auflösen",
        timeSec: 60,
        temp: "50 °C",
        speed: "1",
        reverse: false,
        note: "1 Min. bei 50 °C erwärmen, bis sich die Hefe auflöst."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Butter, in Stücken",
        amount: 125,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Butter schmelzen",
        timeSec: 240,
        temp: "50 °C",
        speed: "1",
        reverse: false,
        note: "4 Min. bei 50 °C schmelzen. Danach 10 Minuten gehen lassen."
      },
      {
        type: "add",
        label: "Teigzutaten zugeben",
        ingredient: "Mehl, Salz, Zitronenabrieb, Zucker, Quark & Eier",
        checklist: [
          "500 g Mehl",
          "1 Prise Salz & 1 TL Zitronenabrieb",
          "125 g Zucker",
          "125 g Magerquark",
          "2 Eier"
        ]
      },
      {
        type: "cook",
        label: "Teig kneten (🌾 Teigstufe)",
        timeSec: 60,
        temp: null,
        speed: "🌾 Teig",
        reverse: false,
        note: "1 Min. auf der Teigknetstufe verkneten."
      },
      {
        type: "lid",
        label: "Gehzeit (30 Min.)",
        instruction: "Den Teig 30 Minuten an einem warmen Ort gehen lassen. Backofen auf 200 °C vorheizen und 2 Backbleche mit Backpapier belegen."
      },
      {
        type: "pour",
        label: "Nester formen",
        instruction: "Teig in ca. 20 Portionen à 50 g teilen, zu Strängen rollen und auf den Blechen zu Nestern legen. In die Mitte jeweils eine halbe mit Butter gefettete Eierschale setzen. Mit Eigelb-Milch-Mischung bestreichen und nochmals kurz gehen lassen."
      },
      {
        type: "serve",
        label: "Backen (180 °C · ca. 15 Min.)",
        instruction: "Die Bleche nacheinander bei 180 °C ca. 15 Minuten goldbraun backen."
      }
    ]
  },
  {
    id: "lavendel-zitronen-vanille-muffins-tm6",
    title: "Lavendel-Zitronen-Vanille Muffins",
    subtitle: "Aromatische Zitronen-Muffins mit Lavendelblüten, Mohn & Limoncello-Sirup (von Janine)",
    category: "Backen",
    device: "TM6",
    servings: 16,
    servingsLabel: "16 Muffins",
    totalTimeMin: 60,
    tmTimeMin: 5,
    difficulty: "Mittel",
    tags: ["TM6", "Backen", "Muffins", "Lavendel", "Zitrone", "Limoncello", "Süß"],
    nutrition: {
      scope: "1 Muffin (1/16 inkl. Sirup & Guss)",
      kcal: 300,
      protein: 3.8,
      carbs: 40.3,
      fat: 11.8,
      fiber: 0.7
    },
    ingredients: [
      { name: "Butter", amount: 200, unit: "g" },
      { name: "Eier", amount: 3, unit: "Stück" },
      { name: "Zucker (Teig)", amount: 220, unit: "g" },
      { name: "Vanillezucker", amount: 1, unit: "Päckchen" },
      { name: "Bio-Zitrone (Abrieb & Saft)", amount: 1, unit: "Stück" },
      { name: "Limoncello-Likör (Teig)", amount: 50, unit: "ml" },
      { name: "Mehl", amount: 300, unit: "g" },
      { name: "Backpulver", amount: 3, unit: "TL" },
      { name: "Mohn", amount: 1, unit: "TL" },
      { name: "Lavendelblüten (essbar)", amount: 3, unit: "TL" },
      { name: "Buttermilch", amount: 150, unit: "g" },
      { name: "Joghurt", amount: 80, unit: "g" },
      { name: "Vanilleextrakt", amount: 2, unit: "TL" },
      { name: "Sirup: 50 g Zucker + 50 ml Limoncello + 50 ml Wasser", amount: 1, unit: "Portion" },
      { name: "Guss: 125 g Puderzucker + 3 EL Zitronensaft", amount: 1, unit: "Portion" }
    ],
    steps: [
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Butter",
        amount: 200,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Butter erwärmen",
        timeSec: 120,
        temp: "65 °C",
        speed: "1",
        reverse: false,
        note: "Erwärmen bei 65 °C, bis die Butter schön weich ist."
      },
      {
        type: "lid",
        label: "Rühraufsatz einsetzen",
        instruction: "Rühraufsatz (Schmetterling) einsetzen."
      },
      {
        type: "cook",
        label: "Butter schaumig rühren",
        timeSec: 60,
        temp: null,
        speed: "4",
        reverse: false,
        note: "1 Min. / Stufe 4 schaumig rühren."
      },
      {
        type: "cook",
        label: "Eier einarbeiten (🌾 Teigstufe)",
        timeSec: 120,
        temp: null,
        speed: "🌾 Teig",
        reverse: false,
        note: "2 Min. laufen lassen und dabei 3 Eier nach und nach hinzugeben."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Zucker, Vanillezucker, Zitronenabrieb & Limoncello",
        checklist: [
          "220 g Zucker",
          "1 Päckchen Vanillezucker",
          "Abrieb von 1 Bio-Zitrone",
          "50 ml Limoncello-Likör"
        ]
      },
      {
        type: "add",
        label: "Trockene Zutaten zugeben",
        ingredient: "Mehl, Backpulver, Mohn & Lavendelblüten",
        checklist: [
          "300 g Mehl",
          "3 TL Backpulver",
          "1 TL Mohn",
          "3 TL Lavendelblüten"
        ]
      },
      {
        type: "add",
        label: "Flüssige Zutaten zugeben & unterrühren",
        ingredient: "Buttermilch, Joghurt & Vanilleextrakt",
        checklist: [
          "150 g Buttermilch",
          "80 g Joghurt",
          "1–2 TL Vanilleextrakt"
        ],
        note: "Kurz zu einem glatten Muffinteig verrühren und in 16 Muffinförmchen füllen."
      },
      {
        type: "serve",
        label: "Backen & Sirup / Guss",
        instruction: "Im vorgeheizten Backofen bei 180 °C Umluft ca. 20 Minuten backen.",
        note: "Sirup aus 50 g Zucker, 50 ml Limoncello & 50 ml Wasser kurz aufkochen und die warmen Muffins tränken. Nach dem Abkühlen mit Guss aus 125 g Puderzucker & 3 EL Zitronensaft glasieren und mit Lavendelblüten dekorieren."
      }
    ]
  },
  {
    id: "gewuerz-birnenkompott-schokomousse-tm6",
    title: "Gewürz-Birnenkompott mit Schokomousse und Sahne",
    subtitle: "Festliches Schichtdessert im Glas mit Zartbitter-Mousse, Gewürzbirnen & Amarettini (von Janine)",
    category: "Dessert",
    device: "TM6",
    servings: 8,
    servingsLabel: "8 Gläser",
    totalTimeMin: 160,
    tmTimeMin: 35,
    difficulty: "Mittel",
    tags: ["TM6", "Dessert", "Schokomousse", "Birnen", "Weihnachten", "Gäste", "Süß"],
    nutrition: {
      scope: "1 Glas (1/8 Rezept)",
      kcal: 681,
      protein: 9.1,
      carbs: 41.9,
      fat: 45.3,
      fiber: 6.0
    },
    ingredients: [
      { name: "Zartbitter-Schokolade (70 % Kakao), in Stücken", amount: 250, unit: "g" },
      { name: "Eier", amount: 5, unit: "Stück" },
      { name: "Birnengeist (Mousse)", amount: 65, unit: "g" },
      { name: "Butter, in Stücken", amount: 65, unit: "g" },
      { name: "Sahne (Mousse)", amount: 320, unit: "g" },
      { name: "Weißwein, trocken (alt. Wasser/Birnensaft)", amount: 250, unit: "g" },
      { name: "Birnengeist (Kompott)", amount: 40, unit: "g" },
      { name: "Zucker", amount: 65, unit: "g" },
      { name: "Safran", amount: 1, unit: "Prise" },
      { name: "Zimtstange", amount: 1.5, unit: "Stück" },
      { name: "Sternanis", amount: 2.5, unit: "Stück" },
      { name: "Kardamomkapseln", amount: 2.5, unit: "Stück" },
      { name: "Birnen, geschält in Stücken (2 cm)", amount: 750, unit: "g" },
      { name: "Amarettini", amount: 50, unit: "g" },
      { name: "Sahne (Topping)", amount: 250, unit: "g" },
      { name: "Vanillezucker, selbst gemacht", amount: 25, unit: "g" }
    ],
    steps: [
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Zartbitter-Schokolade (70 %)",
        amount: 250,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Schokolade zerkleinern",
        timeSec: 10,
        temp: null,
        speed: "10",
        reverse: false
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Eier & Birnengeist",
        checklist: [
          "5 Eier",
          "65 g Birnengeist"
        ]
      },
      {
        type: "cook",
        label: "Warm aufschlagen",
        timeSec: 270,
        temp: "75 °C",
        speed: "4",
        reverse: false,
        note: "4 Min. 30 Sek. bei 75 °C / Stufe 4 vermischen."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Butter, in Stücken",
        amount: 65,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Untermischen",
        timeSec: 15,
        temp: null,
        speed: "3",
        reverse: false,
        note: "15 Sek. / Stufe 3 untermischen."
      },
      {
        type: "pour",
        label: "Abkühlen & Spülen",
        instruction: "Schokoladenmischung umfüllen und im Kühlschrank abkühlen lassen. Mixtopf gründlich spülen und abkühlen lassen."
      },
      {
        type: "lid",
        label: "Sahne schlagen (Mousse)",
        instruction: "Rühraufsatz einsetzen, 320 g Sahne in den kalten Mixtopf geben und ohne Zeiteinstellung auf Stufe 3 bis zur gewünschten Festigkeit steif schlagen. Rühraufsatz entfernen."
      },
      {
        type: "pour",
        label: "Mousse kaltstellen",
        instruction: "Sahne unter die kalte Schokoladenmischung heben, in 8 Gläser füllen und ca. 2 Stunden in den Kühlschrank stellen. Mixtopf spülen."
      },
      {
        type: "add",
        label: "Gewürzsud ansetzen",
        ingredient: "Weißwein, Birnengeist, Zucker & Gewürze",
        checklist: [
          "250 g Weißwein (alt. Wasser oder Birnensaft)",
          "40 g Birnengeist",
          "65 g Zucker",
          "1 Prise Safran, 1,5 Zimtstangen",
          "2,5 Sternanis & 2,5 Kardamomkapseln"
        ]
      },
      {
        type: "cook",
        label: "Sud einkochen",
        timeSec: 930,
        temp: "Varoma",
        speed: "1",
        reverse: true,
        note: "15 Min. 30 Sek. / Varoma / Linkslauf / Stufe 1 einkochen."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Birnen, geschält in Stücken (2 cm)",
        amount: 750,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Birnenkompott kochen",
        timeSec: 630,
        temp: "Varoma",
        speed: "🥄 Sanftrührstufe",
        reverse: true,
        note: "10 Min. 30 Sek. / Varoma / Linkslauf / Sanftrührstufe kochen. Danach umfüllen, Gewürze entfernen, abkühlen lassen & Mixtopf spülen."
      },
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Amarettini",
        amount: 50,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Amarettini zerkleinern",
        timeSec: 4,
        temp: null,
        speed: "4",
        reverse: false,
        note: "4 Sek. / Stufe 4 zerkleinern und umfüllen."
      },
      {
        type: "serve",
        label: "Topping schlagen & Servieren",
        instruction: "Rühraufsatz einsetzen, 250 g Sahne & 25 g Vanillezucker ohne Zeiteinstellung auf Stufe 3 steif schlagen. Abgekühltes Kompott und Schlagsahne auf die Schokomousse verteilen, mit Amarettini bestreuen und servieren.",
        note: "Tipp: Statt Weißwein kannst du auch Wasser oder Birnensaft verwenden."
      }
    ]
  },
  {
    id: "cremiges-gemuesecurry-suesskartoffeln-tm6",
    title: "Cremiges Gemüsecurry mit Süßkartoffeln",
    subtitle: "Kokos-Gemüsecurry mit Räuchertofu, Spargel, Brokkoli & Dinkelreis (von Janine)",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 55,
    tmTimeMin: 52,
    difficulty: "Einfach",
    tags: ["TM6", "Vegan", "Curry", "Süßkartoffel", "Räuchertofu", "Dinkelreis", "Kokosmilch", "Meal-Prep"],
    nutrition: {
      scope: "1 Portion (1/4 Topf inkl. Dinkelreis)",
      kcal: 699,
      protein: 25.6,
      carbs: 75.1,
      fat: 30.3,
      fiber: 15.0
    },
    ingredients: [
      { name: "Wasser (für den Dinkelreis)", amount: 1200, unit: "g" },
      { name: "Dinkelreis", amount: 200, unit: "g" },
      { name: "Salz (für den Reis)", amount: 1, unit: "TL" },
      { name: "Zwiebeln", amount: 140, unit: "g" },
      { name: "Olivenöl", amount: 20, unit: "g" },
      { name: "Stückige Tomaten", amount: 400, unit: "g", note: "1 Dose" },
      { name: "Kokosmilch", amount: 400, unit: "ml", note: "1 Dose" },
      { name: "Wasser (für das Curry)", amount: 150, unit: "g" },
      { name: "Sojasoße", amount: 15, unit: "g" },
      { name: "Zitronensaft", amount: 10, unit: "g" },
      { name: "Kurkuma", amount: 2, unit: "TL", note: "1,5–2 TL" },
      { name: "Salz", amount: 0.5, unit: "TL" },
      { name: "Pfeffer", amount: 0.5, unit: "TL" },
      { name: "Gewürzpaste (Gemüsebrühe)", amount: 2.5, unit: "gehäufte TL", note: "2–3 gehäufte TL" },
      { name: "Cayennepfeffer", amount: 0.5, unit: "TL" },
      { name: "Süßkartoffeln, in Stücken", amount: 400, unit: "g" },
      { name: "Spargel, in Stücken", amount: 225, unit: "g", note: "200–250 g" },
      { name: "Räuchertofu, gewürfelt", amount: 200, unit: "g" },
      { name: "Paprika, in Stücken", amount: 210, unit: "g", note: "200–220 g" },
      { name: "Brokkoliröschen", amount: 200, unit: "g" },
      { name: "TK-Erbsen, aufgetaut", amount: 165, unit: "g", note: "150–180 g" }
    ],
    steps: [
      {
        type: "add",
        label: "Reis vorbereiten",
        ingredient: "Wasser in den Mixtopf geben",
        amount: 1200,
        unit: "g",
        note: "Danach Gareinsatz einhängen.",
        scale: true
      },
      {
        type: "add",
        label: "In den Gareinsatz einwiegen",
        ingredient: "Dinkelreis + 1 TL Salz",
        amount: 200,
        unit: "g",
        note: "Mit Hilfe des Spatels im Gareinsatz gut vermischen.",
        scale: true
      },
      {
        type: "cook",
        label: "Dinkelreis garen (TM Friend / TM6)",
        timeSec: 1680,
        temp: "100 °C",
        speed: "1",
        reverse: false,
        note: "28 Min. im TM Friend parallel garen (oder vorab im TM6 garen, dann Gareinsatz entnehmen & Mixtopf leeren)."
      },
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Zwiebeln",
        amount: 140,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Zerkleinern",
        timeSec: 5,
        temp: null,
        speed: "5",
        reverse: false,
        note: "Zwiebeln zerkleinern."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Olivenöl",
        amount: 20,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Andünsten",
        timeSec: 180,
        temp: "120 °C",
        speed: "1",
        reverse: true,
        note: "3 Min. im Linkslauf andünsten."
      },
      {
        type: "add",
        label: "Curry-Basis zugeben",
        ingredient: "Tomaten, Kokosmilch, Wasser & Süßkartoffeln",
        checklist: [
          "1 Dose stückige Tomaten (400 g)",
          "1 Dose Kokosmilch (400 ml)",
          "150 g Wasser",
          "400 g Süßkartoffeln, in Stücken"
        ]
      },
      {
        type: "add",
        label: "Würzen",
        ingredient: "Flüssige & trockene Gewürze",
        checklist: [
          "15 g Sojasoße",
          "10 g Zitronensaft",
          "1,5–2 TL Kurkuma",
          "0,5 TL Pfeffer & 0,5 TL Salz",
          "2–3 gehäufte TL Gewürzpaste",
          "0,5 TL Cayennepfeffer"
        ]
      },
      {
        type: "cook",
        label: "Süßkartoffeln ankochen",
        timeSec: 360,
        temp: "105 °C",
        speed: "1",
        reverse: true,
        note: "6 Min. bei 105 °C im Linkslauf kochen."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Spargel, in Stücken",
        amount: 225,
        unit: "g",
        note: "200–250 g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Räuchertofu, gewürfelt",
        amount: 200,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Weiter garen",
        timeSec: 480,
        temp: "105 °C",
        speed: "1",
        reverse: true,
        note: "8 Min. bei 105 °C im Linkslauf garen."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Paprika, in Stücken",
        amount: 210,
        unit: "g",
        note: "200–220 g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Brokkoliröschen",
        amount: 200,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Gemüse fertig garen",
        timeSec: 390,
        temp: "95 °C",
        speed: "2",
        reverse: true,
        note: "6 Min. 30 Sek. bei 95 °C im Linkslauf garen."
      },
      {
        type: "add",
        label: "Unterheben",
        ingredient: "Aufgetaute TK-Erbsen",
        amount: 165,
        unit: "g",
        note: "150–180 g zugeben und mit dem Spatel unterheben.",
        scale: true
      },
      {
        type: "serve",
        label: "Fertig & Servieren",
        instruction: "Cremiges Gemüsecurry mit dem gegarten Dinkelreis anrichten.",
        note: "Pro Portion (inkl. Dinkelreis): ca. 699 kcal · 25,6 g Eiweiß · 15,0 g Ballaststoffe. Tipp: Mit Kokosmilch light sparst du ca. 115 kcal pro Portion."
      }
    ]
  },
  {
    id: "rotes-thai-style-gemuese-curry-tm6",
    title: "Rotes Thai-Style Gemüse-Curry mit Blumenkohl & Brokkoli",
    subtitle: "Aromatisches Varoma-Curry mit Kokosmilch, Süßkartoffel, Limette & Sambal Oelek (von Janine)",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 40,
    tmTimeMin: 30,
    difficulty: "Einfach",
    tags: ["TM6", "Varoma", "Vegan", "Curry", "Thai", "Blumenkohl", "Brokkoli", "Süßkartoffel"],
    nutrition: {
      scope: "1 Portion (1/4 ohne Beilage)",
      kcal: 406,
      protein: 9.5,
      carbs: 35.0,
      fat: 24.1,
      fiber: 9.5
    },
    ingredients: [
      { name: "Blumenkohl, in Röschen", amount: 350, unit: "g", note: "für den Varoma (unten)" },
      { name: "Brokkoli, in Röschen", amount: 300, unit: "g", note: "für den Varoma (oben)" },
      { name: "Zwiebeln, halbiert", amount: 2, unit: "Stück" },
      { name: "Große Süßkartoffel, in Stücken", amount: 350, unit: "g", note: "ca. 300–400 g" },
      { name: "Kokosmilch", amount: 400, unit: "ml", note: "1 Dose" },
      { name: "Stückige Tomaten", amount: 400, unit: "g", note: "1 Dose" },
      { name: "Limette (Saft)", amount: 1, unit: "Stück" },
      { name: "Sambal Oelek", amount: 1, unit: "TL–EL", note: "je nach gewünschter Schärfe" },
      { name: "Tomatenmark", amount: 30, unit: "g" },
      { name: "Öl", amount: 20, unit: "g" },
      { name: "Gemüsebrühpaste", amount: 2, unit: "TL" },
      { name: "Salz", amount: 1, unit: "TL" },
      { name: "Pfeffer", amount: 0.5, unit: "TL" }
    ],
    steps: [
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Zwiebeln, halbiert",
        amount: 2,
        unit: "Stück"
      },
      {
        type: "cook",
        label: "Zerkleinern",
        timeSec: 5,
        temp: null,
        speed: "5",
        reverse: false,
        note: "Zwiebeln zerkleinern."
      },
      {
        type: "spatula",
        label: "Nach unten schieben",
        instruction: "Mit dem Spatel nach unten schieben."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Öl",
        amount: 20,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Andünsten",
        timeSec: 180,
        temp: "120 °C",
        speed: "1",
        reverse: true,
        note: "3 Min. bei 120 °C im Linkslauf andünsten."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Tomatenmark & Sambal Oelek",
        checklist: [
          "ca. 30 g Tomatenmark",
          "ca. 1 TL – 1 EL Sambal Oelek (je nach Schärfe)"
        ]
      },
      {
        type: "cook",
        label: "Anrösten",
        timeSec: 120,
        temp: "120 °C",
        speed: "1",
        reverse: true,
        note: "2 Min. bei 120 °C im Linkslauf anrösten."
      },
      {
        type: "add",
        label: "Curry-Zutaten zugeben",
        ingredient: "Süßkartoffel, Kokosmilch, Tomaten & Gewürze",
        checklist: [
          "1 große Süßkartoffel (ca. 300–400 g), in Stücken",
          "1 Dose Kokosmilch (400 ml)",
          "1 Dose stückige Tomaten (400 g)",
          "Saft von 1 Limette",
          "2 TL Gemüsebrühpaste",
          "1 TL Salz & 1/2 TL Pfeffer"
        ]
      },
      {
        type: "basket",
        label: "Varoma aufsetzen",
        instruction: "Den gefüllten Varoma (Blumenkohl unten, Brokkoli oben) auf den Mixtopfdeckel setzen."
      },
      {
        type: "cook",
        label: "Curry & Varoma garen",
        timeSec: 1500,
        temp: "Varoma",
        speed: "1",
        reverse: true,
        note: "25 Min. auf Varoma im Linkslauf garen."
      },
      {
        type: "serve",
        label: "Fertig & Servieren",
        instruction: "Varoma-Gemüse (Blumenkohl & Brokkoli) mit dem heißen Thai-Curry anrichten.",
        note: "Pro Portion (ohne Beilage): ca. 406 kcal · 9,5 g Eiweiß. Tipp für mehr Eiweiß: mit Kichererbsennudeln, Tofu oder Hähnchen kombinieren!"
      }
    ]
  },
  {
    id: "dinkelvollkornbrot-hafer-tm6",
    title: "Dinkelvollkornbrot mit Hafer",
    subtitle: "Saftiges Vollkornbrot mit frisch gemahlenem Dinkel & Roggen, Kichererbsenmehl & Quellstück (von Janine)",
    category: "Backen",
    device: "TM6",
    servings: 20,
    servingsLabel: "20 Scheiben (1 Kastenbrot)",
    totalTimeMin: 185,
    tmTimeMin: 7,
    difficulty: "Mittel",
    tags: ["TM6", "Backen", "Brot", "Vollkorn", "Dinkel", "Roggen", "Hafer", "Kichererbsenmehl", "High-Fiber"],
    nutrition: {
      scope: "1 Scheibe (1/20 Brot, ca. 62 g)",
      kcal: 142,
      protein: 5.5,
      carbs: 19.9,
      fat: 3.8,
      fiber: 3.9
    },
    ingredients: [
      { name: "Dinkelkörner", amount: 250, unit: "g", note: "175 g + 75 g zum Mahlen" },
      { name: "Roggenkörner", amount: 100, unit: "g" },
      { name: "Kernige Haferflocken", amount: 175, unit: "g", note: "für das Quellstück" },
      { name: "Kichererbsenmehl", amount: 100, unit: "g" },
      { name: "Sonnenblumenkerne", amount: 75, unit: "g", note: "für das Quellstück" },
      { name: "Wasser (heiß, fürs Quellstück)", amount: 300, unit: "g" },
      { name: "Warmes Wasser (für die Hefe)", amount: 50, unit: "g" },
      { name: "Frische Hefe", amount: 20, unit: "g", note: "1/2 Würfel" },
      { name: "Zuckerrübensirup", amount: 1, unit: "EL" },
      { name: "Salz", amount: 2, unit: "TL" },
      { name: "Wasser (lauwarm, Hauptteig)", amount: 250, unit: "g" },
      { name: "Sesam", amount: 25, unit: "g", note: "zum Bestreuen" }
    ],
    steps: [
      {
        type: "add",
        label: "Vorbereiten",
        ingredient: "Kernige Haferflocken abwiegen",
        amount: 175,
        unit: "g",
        note: "Für das Quellstück beiseitestellen.",
        scale: true
      },
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Dinkelkörner (1. Portion)",
        amount: 175,
        unit: "g",
        scale: true
      },
      {
        type: "cook",
        label: "Dinkel mahlen",
        timeSec: 15,
        temp: null,
        speed: "10",
        reverse: false,
        note: "15 Sek. auf Stufe 10 zu feinem Vollkornmehl mahlen."
      },
      {
        type: "pour",
        label: "Umfüllen",
        instruction: "Das gemahlene Dinkelmehl in eine Schüssel umfüllen."
      },
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Roggenkörner & restliche Dinkelkörner",
        checklist: [
          "100 g Roggenkörner",
          "75 g Dinkelkörner"
        ]
      },
      {
        type: "cook",
        label: "Mahlen",
        timeSec: 15,
        temp: null,
        speed: "10",
        reverse: false,
        note: "15 Sek. auf Stufe 10 zu Mehl mahlen."
      },
      {
        type: "pour",
        label: "Umfüllen & Mischen",
        instruction: "100 g Kichererbsenmehl abwiegen und zusammen mit dem gemahlenen Roggen-/Dinkelmehl zum umgefüllten Mehl geben."
      },
      {
        type: "add",
        label: "Quellstück ansetzen",
        ingredient: "Haferflocken, Kerne & heißes Wasser",
        checklist: [
          "175 g kernige Haferflocken in den Mixtopf geben",
          "75 g Sonnenblumenkerne zugeben",
          "Mit 300 g heißem Wasser übergießen & gut umrühren"
        ],
        note: "Abgedeckt ca. 15 Minuten quellen lassen."
      },
      {
        type: "lid",
        label: "Hefemischung (während es quillt)",
        instruction: "1/2 Würfel frische Hefe (ca. 20 g) zerbröseln und mit 1 EL Zuckerrübensirup, 2 TL Salz und 50 g warmem Wasser in einer Tasse mit der Gabel verrühren."
      },
      {
        type: "add",
        label: "Hauptteig zusammensetzen",
        ingredient: "Mehl, Hefemischung & warmes Wasser zum Quellstück geben",
        checklist: [
          "Frisch gemahlenes Dinkel-/Roggenmehl + Kichererbsenmehl",
          "Hefemischung aus der Tasse",
          "250 g warmes Wasser"
        ]
      },
      {
        type: "cook",
        label: "Teig kneten (🌾 Teigstufe)",
        timeSec: 360,
        temp: null,
        speed: "🌾 Teig",
        reverse: false,
        note: "6 Min. auf der Teigknetstufe zu einem weichen Teig verkneten."
      },
      {
        type: "lid",
        label: "1. Gehzeit (60 Min.)",
        instruction: "Den Teig für 1 Stunde im geschlossenen Mixtopf gehen lassen."
      },
      {
        type: "pour",
        label: "Formen & 2. Gehzeit (30 Min.)",
        instruction: "Kastenform (ca. 30 cm) mit Backpapier auslegen (oder fetten/bemehlen). Teig einfüllen, glattstreichen, rautenförmig einschneiden, mit 25 g Sesam bestreuen und abgedeckt 30 Min. gehen lassen."
      },
      {
        type: "serve",
        label: "Backen (Ofen: 230 °C → 200 °C)",
        instruction: "Im vorgeheizten Ofen (230 °C Ober-/Unterhitze, Tasse mit heißem Wasser auf dem Ofenboden) 15 Min. anbacken, dann auf 200 °C reduzieren und weitere 45 Min. fertig backen.",
        note: "Kurz in der Form ruhen lassen, dann auf einem Kuchengitter vollständig auskühlen lassen. Pro Scheibe (1/20): ca. 142 kcal · 5,5 g Eiweiß · 3,9 g Ballaststoffe."
      }
    ]
  },
  {
    id: "soja-suesskartoffel-chili-tm6",
    title: "Soja Süßkartoffel Chili",
    subtitle: "Würzig-cremiges veganes High-Protein Chili mit Erdnussmus, Currypaste & viel Gemüse (von Janine)",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 40,
    tmTimeMin: 28,
    difficulty: "Einfach",
    tags: ["TM6", "Vegan", "High-Protein", "High-Fiber", "Meal-Prep", "Sojagranulat", "Süßkartoffel", "Chili"],
    nutrition: {
      scope: "1 Portion (1/4 Topf)",
      kcal: 334,
      protein: 22.5,
      carbs: 40.8,
      fat: 5.6,
      fiber: 14.7,
      totalPot: {
        kcal: 1335,
        protein: 90.1,
        carbs: 163.0,
        fat: 22.3,
        fiber: 58.7
      }
    },
    ingredients: [
      { name: "Zwiebeln, gehackt", amount: 100, unit: "g" },
      { name: "Olivenöl", amount: 5, unit: "g" },
      { name: "Karotten, in Scheiben", amount: 200, unit: "g" },
      { name: "Süßkartoffel, in Stücken", amount: 225, unit: "g", note: "200–250 g" },
      { name: "Sojagranulat", amount: 100, unit: "g" },
      { name: "Passierte Tomaten", amount: 120, unit: "g" },
      { name: "Stückige Tomaten", amount: 400, unit: "g", note: "1 Dose" },
      { name: "Wasser", amount: 300, unit: "g" },
      { name: "Tomatenmark", amount: 70, unit: "g" },
      { name: "Rote oder gelbe Currypaste", amount: 25, unit: "g" },
      { name: "Gemüsebrühe", amount: 3, unit: "gehäufte TL" },
      { name: "Erdnussmus", amount: 20, unit: "g" },
      { name: "Pfeffer", amount: 0.5, unit: "TL" },
      { name: "Sojasauce", amount: 15, unit: "g" },
      { name: "Zitronensaft", amount: 25, unit: "g" },
      { name: "Kurkuma", amount: 1, unit: "TL" },
      { name: "Geräuchertes Paprikapulver", amount: 1, unit: "gehäufter TL" },
      { name: "Zucchini, in Stücken", amount: 225, unit: "g", note: "200–250 g" },
      { name: "Paprika, in Stücken", amount: 165, unit: "g", note: "150–180 g" },
      { name: "Kidney Bohnen, abgetropft", amount: 125, unit: "g", note: "Halbe Dose" }
    ],
    steps: [
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Zwiebeln, gehackt",
        amount: 100,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Olivenöl",
        amount: 5,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Karotten, in Scheiben",
        amount: 200,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Süßkartoffel, in Stücken",
        amount: 225,
        unit: "g",
        note: "ca. 200–250 g in mundgerechten Stücken",
        scale: true
      },
      {
        type: "lid",
        label: "Vorbereiten",
        instruction: "Messbecher in den Mixtopfdeckel einsetzen."
      },
      {
        type: "cook",
        label: "Andünsten",
        timeSec: 210,
        temp: "120 °C",
        speed: "2",
        reverse: true,
        note: "3 Min. 30 Sek. bei 120 °C im Linkslauf andünsten."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Sojagranulat",
        amount: 100,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Passierte Tomaten",
        amount: 120,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Stückige Tomaten",
        amount: 400,
        unit: "g",
        note: "1 Dose",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Wasser",
        amount: 300,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Tomatenmark",
        amount: 70,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Rote oder gelbe Currypaste",
        amount: 25,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Erdnussmus",
        amount: 20,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Würzen",
        ingredient: "Flüssige & trockene Gewürze",
        checklist: [
          "3 gehäufte TL Gemüsebrühe",
          "1/2 TL Pfeffer",
          "15 g Sojasauce",
          "25 g Zitronensaft",
          "1 TL Kurkuma",
          "1 gehäufter TL geräuchertes Paprikapulver"
        ]
      },
      {
        type: "basket",
        label: "Spritzschutz",
        instruction: "Gareinsatz als Spritzschutz auf den Mixtopfdeckel stellen."
      },
      {
        type: "cook",
        label: "Chili kochen",
        timeSec: 1020,
        temp: "98 °C",
        speed: "2",
        reverse: true,
        note: "17 Min. bei 98 °C im Linkslauf köcheln lassen."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Zucchini, in Stücken",
        amount: 225,
        unit: "g",
        note: "ca. 200–250 g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Paprika, in Stücken",
        amount: 165,
        unit: "g",
        note: "ca. 150–180 g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Kidney Bohnen, abgetropft",
        amount: 125,
        unit: "g",
        note: "Halbe Dose",
        scale: true
      },
      {
        type: "basket",
        label: "Spritzschutz",
        instruction: "Gareinsatz wieder als Spritzschutz aufsetzen."
      },
      {
        type: "cook",
        label: "Fertig garen",
        timeSec: 420,
        temp: "100 °C",
        speed: "1,5",
        reverse: true,
        note: "7 Min. bei 100 °C im Linkslauf fertig garen."
      },
      {
        type: "serve",
        label: "Fertig & Servieren",
        instruction: "Soja Süßkartoffel Chili abschmecken und heiß servieren!",
        note: "1 Portion (1/4 Topf): ca. 334 kcal · 22,5 g Eiweiß · 14,7 g Ballaststoffe. Perfekt mit einem Klecks Skyr/Joghurt oder Reis/Brot als vollwertiges Mittagessen."
      }
    ]
  },
  {
    id: "thunfisch-soja-sosse-tm6",
    title: "Proteinreiche Thunfisch-Soja-Soße",
    subtitle: "Herzhafte High-Protein Nudelsoße mit Kichererbsennudeln & Parmesan",
    category: "Hauptgericht",
    device: "TM6",
    servings: 3,
    servingsLabel: "3–4 Portionen (ca. 1.525 g Soße)",
    totalTimeMin: 35,
    tmTimeMin: 26,
    difficulty: "Einfach",
    tags: ["TM6", "High-Protein", "High-Fiber", "Meal-Prep", "Thunfisch", "Sojagranulat"],
    nutrition: {
      scope: "1/3 Soße + 145 g gek. Kichererbsennudeln + 20 g Parmesan",
      kcal: 746,
      protein: 56.9,
      carbs: 71.3,
      fat: 20.1,
      fiber: 24.9,
      sauceTotal: {
        kcal: 1127,
        protein: 99.0,
        carbs: 92.2,
        fat: 29.3,
        fiber: 45.6
      }
    },
    ingredients: [
      { name: "Knoblauchzehen", amount: 3, unit: "Zehen", note: "3–4 Zehen (ca. 12 g)" },
      { name: "Karotten, in Stücken", amount: 275, unit: "g", note: "250–300 g" },
      { name: "Olivenöl", amount: 10, unit: "g" },
      { name: "Zwiebeln, fein gewürfelt", amount: 100, unit: "g", note: "von Hand geschnitten" },
      { name: "Sojagranulat, trocken", amount: 70, unit: "g" },
      { name: "Wasser", amount: 250, unit: "g", note: "bei Bedarf +50 g nachgießen" },
      { name: "Stückige Tomaten (Mutti)", amount: 400, unit: "g", note: "1 Dose" },
      { name: "Passierte Tomaten", amount: 150, unit: "g" },
      { name: "Tomatenmark, 3-fach konzentriert", amount: 50, unit: "g" },
      { name: "Grüne Erbsen (TK)", amount: 175, unit: "g", note: "150–200 g" },
      { name: "Salz", amount: 1, unit: "TL" },
      { name: "Hefeflocken", amount: 3, unit: "TL", note: "ca. 9 g" },
      { name: "Pfeffer", amount: 0.5, unit: "TL" },
      { name: "Geräuchertes Paprikapulver (spanisch)", amount: 2, unit: "TL", note: "1,5–2 TL" },
      { name: "Basilikum, getrocknet", amount: 3, unit: "TL" },
      { name: "Majoran, getrocknet", amount: 2, unit: "TL" },
      { name: "Oregano, getrocknet", amount: 1, unit: "kl. TL" },
      { name: "Lorbeerblatt", amount: 1, unit: "Stück" },
      { name: "Thunfisch in Öl, abgetropft", amount: 140, unit: "g", note: "1 Dose Abtropfgewicht" }
    ],
    steps: [
      {
        type: "add",
        label: "In den Mixtopf geben",
        ingredient: "Knoblauchzehen",
        amount: 3,
        unit: "Zehen",
        note: "3–4 geschälte Zehen (ca. 12 g)"
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Karotten, in Stücken",
        amount: 275,
        unit: "g",
        note: "ca. 250–300 g grob gestückelt",
        scale: true
      },
      {
        type: "lid",
        label: "Vorbereiten",
        instruction: "Messbecher in den Mixtopfdeckel einsetzen."
      },
      {
        type: "cook",
        label: "Zerkleinern",
        timeSec: 5,
        temp: null,
        speed: "5",
        reverse: false,
        note: "Karotten & Knoblauch fein zerkleinern."
      },
      {
        type: "spatula",
        label: "Nach unten schieben",
        instruction: "Alles mit dem Spatel vom Rand nach unten schieben."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Olivenöl",
        amount: 10,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Zwiebeln, fein gewürfelt",
        amount: 100,
        unit: "g",
        note: "von Hand in kleine Würfel geschnitten",
        scale: true
      },
      {
        type: "lid",
        label: "Vorbereiten",
        instruction: "Messbecher in den Mixtopfdeckel einsetzen."
      },
      {
        type: "cook",
        label: "Andünsten",
        timeSec: 210,
        temp: "110 °C",
        speed: "1,5",
        reverse: true,
        note: "3 Min. 30 Sek. im Linkslauf glasig andünsten."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Sojagranulat (trocken)",
        amount: 70,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Wasser",
        amount: 250,
        unit: "g",
        note: "Startmenge; falls es später zu dick wird, +50 g nachgießen",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Stückige Tomaten (Mutti)",
        amount: 400,
        unit: "g",
        note: "1 Dose",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Passierte Tomaten",
        amount: 150,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Tomatenmark, 3-fach konzentriert",
        amount: 50,
        unit: "g",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Grüne Erbsen (TK)",
        amount: 175,
        unit: "g",
        note: "ca. 150–200 g",
        scale: true
      },
      {
        type: "add",
        label: "Würzen",
        ingredient: "Gewürzmischung & Lorbeerblatt",
        checklist: [
          "1 TL Salz",
          "3 TL Hefeflocken",
          "0,5 TL Pfeffer",
          "1,5–2 TL geräuchertes Paprikapulver (spanisch)",
          "3 TL Basilikum (getrocknet)",
          "2 TL Majoran (getrocknet)",
          "1 kl. TL Oregano (getrocknet)",
          "1 Lorbeerblatt"
        ]
      },
      {
        type: "basket",
        label: "Spritzschutz",
        instruction: "Gareinsatz als Spritzschutz auf den Mixtopfdeckel stellen."
      },
      {
        type: "cook",
        label: "Soße kochen",
        timeSec: 960,
        temp: "105 °C",
        speed: "1,5",
        reverse: true,
        note: "16 Min. im Linkslauf köcheln lassen, damit das Sojagranulat gut durchzieht."
      },
      {
        type: "add",
        label: "Zugeben",
        ingredient: "Thunfisch in Öl, abgetropft",
        amount: 140,
        unit: "g",
        note: "1 Dose Abtropfgewicht",
        scale: true
      },
      {
        type: "basket",
        label: "Spritzschutz",
        instruction: "Gareinsatz wieder als Spritzschutz auf den Mixtopfdeckel stellen."
      },
      {
        type: "cook",
        label: "Fertig garen",
        timeSec: 360,
        temp: "100 °C",
        speed: "1,5",
        reverse: true,
        note: "Konsistenz prüfen und bei Bedarf noch einen kleinen Schuss Wasser zugeben."
      },
      {
        type: "serve",
        label: "Fertig & Servieren",
        instruction: "Lorbeerblatt entfernen und mit Kichererbsennudeln & Parmesan servieren.",
        note: "Mittagessen-Richtwert (ca. 746 kcal | 56,9 g Eiweiß): 1/3 Soße (ca. 500 g) + 145 g gekochte Kichererbsennudeln + 20 g Parmesan. Tipp: Frische Petersilie oder kleiner Beilagensalat dazu!"
      }
    ]
  },
  {
    id: "standard-fruehstueck-light",
    title: "Standard Frühstück Light",
    subtitle: "High-Protein Skyr-Quark-Bowl mit Beeren & Protein Crispies",
    category: "Frühstück",
    device: "Ohne TM6",
    servings: 1,
    servingsLabel: "1 Portion",
    totalTimeMin: 5,
    tmTimeMin: 0,
    difficulty: "Blitzschnell",
    tags: ["Frühstück", "Defizit", "High-Protein", "Skyr", "Beeren"],
    nutrition: {
      scope: "1 Portion",
      kcal: 560,
      protein: 48.5,
      carbs: 58.0,
      fat: 10.4,
      fiber: 18.8
    },
    ingredients: [
      { name: "Skyr natur", amount: 125, unit: "g", note: "alt. Naturjoghurt 1,5 %" },
      { name: "Magerquark", amount: 125, unit: "g" },
      { name: "Wasser", amount: 50, unit: "ml", note: "zum Cremigrühren" },
      { name: "Haferflocken", amount: 50, unit: "g" },
      { name: "Leinsamen, frisch geschrotet", amount: 5, unit: "g" },
      { name: "Chiasamen", amount: 5, unit: "g" },
      { name: "Bourbon-Vanille, gemahlen", amount: 1, unit: "g" },
      { name: "Ceylon-Zimt", amount: 2, unit: "g" },
      { name: "Kakaopulver, schwach entölt", amount: 8, unit: "g" },
      { name: "Wildheidelbeeren (Bio)", amount: 100, unit: "g" },
      { name: "Beerenmischung", amount: 50, unit: "g" },
      { name: "KoRo Soja Protein Crispies", amount: 15, unit: "g" }
    ],
    steps: [
      {
        type: "add",
        label: "Basis anrühren",
        ingredient: "Skyr, Magerquark & Wasser",
        checklist: [
          "125 g Skyr natur",
          "125 g Magerquark",
          "50 ml Wasser (cremig rühren)"
        ]
      },
      {
        type: "add",
        label: "Trockene Zutaten einrühren",
        ingredient: "Flocken, Samen & Gewürze",
        checklist: [
          "50 g Haferflocken",
          "5 g Leinsamen, frisch geschrotet",
          "5 g Chiasamen",
          "1 g Bourbon-Vanille & ca. 2 g Ceylon-Zimt",
          "8 g Kakaopulver (schwach entölt)"
        ]
      },
      {
        type: "serve",
        label: "Toppen & Genießen",
        instruction: "100 g Wildheidelbeeren, 50 g Beerenmischung und 15 g Soja Protein Crispies darübergeben.",
        note: "ca. 560 kcal · 48,5 g Eiweiß · 10,4 g Fett · 18,8 g Ballaststoffe."
      }
    ]
  }
];
