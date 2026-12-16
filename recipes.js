// Standard-Rezepte aus deiner persönlichen Rezept-Datenbank (rezepte.md)
// Eigene Rezepte, die du in der App anlegst, werden zusätzlich im Browser (localStorage) gespeichert.

window.DEFAULT_RECIPES = [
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
