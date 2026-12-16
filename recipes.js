// Standard-Rezepte aus deiner persönlichen Rezept-Datenbank (rezepte.md)
// Eigene Rezepte, die du in der App anlegst, werden zusätzlich im Browser (localStorage) gespeichert.

window.DEFAULT_RECIPES = [
  {
    id: "blumenkohlcremesuppe-brokkoli-tm6",
    title: "Blumenkohlcremesuppe mit Brokkoli",
    subtitle: "Feine cremige Blumenkohlsuppe mit Varoma-Brokkoliröschen & Zitronennote",
    category: "Suppe",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 45,
    tmTimeMin: 29,
    difficulty: "Einfach",
    tags: ["TM6", "Varoma", "Suppe", "Vegetarisch", "Blumenkohl", "Brokkoli"],
    nutrition: { scope: "1 Portion (1/4)", kcal: 218, protein: 5.0, carbs: 9.0, fat: 16.0, fiber: 3.5 },
    ingredients: [
      { name: "Zwiebel, halbiert", amount: 1, unit: "Stück" },
      { name: "Knoblauchzehe", amount: 1, unit: "Stück" },
      { name: "Butter, weich", amount: 1.5, unit: "EL" },
      { name: "Blumenkohl, in kleinen Röschen", amount: 300, unit: "g" },
      { name: "Festkochende Kartoffeln", amount: 100, unit: "g" },
      { name: "Gemüsebrühe", amount: 700, unit: "g" },
      { name: "Sahne", amount: 150, unit: "g" },
      { name: "Brokkoli, in Röschen", amount: 120, unit: "g" },
      { name: "Salz", amount: 1, unit: "TL" },
      { name: "Pfeffer", amount: 4, unit: "Prisen" },
      { name: "Cayenne-Pfeffer", amount: 1, unit: "Prise" },
      { name: "Bio-Zitrone (1 Streifen Schale + 1 EL Saft)", amount: 1, unit: "Stück" },
      { name: "Kerbel, abgezupft", amount: 8, unit: "Stängel" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "1 Zwiebel (halbiert) & 1 Knoblauchzehe" },
      { type: "cook", label: "Zerkleinern", timeSec: 5, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Mit dem Spatel nach unten schieben." },
      { type: "add", label: "Zugeben", ingredient: "Butter, weich", amount: 1.5, unit: "EL" },
      { type: "cook", label: "Andünsten (ohne Messbecher)", timeSec: 240, temp: "120 °C", speed: "1", reverse: false, note: "Ohne Messbecher dünsten." },
      { type: "add", label: "Zugeben", ingredient: "Blumenkohl & Kartoffeln", checklist: ["300 g Blumenkohl, in kleinen Röschen", "100 g festkochende Kartoffeln"] },
      { type: "cook", label: "Andünsten", timeSec: 240, temp: "120 °C", speed: "1", reverse: false },
      { type: "add", label: "Zugeben & Varoma aufsetzen", ingredient: "Gemüsebrühe, Sahne & Brokkoli im Varoma", checklist: ["700 g Gemüsebrühe", "150 g Sahne", "Varoma-Behälter aufsetzen, 120 g Brokkoliröschen einwiegen & verschließen"] },
      { type: "cook", label: "Suppe & Varoma garen", timeSec: 1200, temp: "Varoma", speed: "1", reverse: false },
      { type: "add", label: "Würzen", ingredient: "Varoma absetzen & Gewürze zugeben", checklist: ["Varoma absetzen und auf einen Teller stellen", "1 TL Salz, 4 Prisen Pfeffer, 1 Prise Cayenne-Pfeffer", "1 Streifen Bio-Zitronenschale & 1 EL Zitronensaft"] },
      { type: "cook", label: "Pürieren (aufsteigend)", timeSec: 45, temp: null, speed: "5–9", reverse: false, note: "45 Sek. schrittweise von Stufe 5 bis 9 ansteigend pürieren." },
      { type: "serve", label: "Anrichten", instruction: "Suppe auf 4 Teller anrichten, Brokkoliröschen darauf verteilen und mit Kerbel bestreut servieren." }
    ]
  },
  {
    id: "aioli-klassisch-tm6",
    title: "Aioli, klassisch",
    subtitle: "Blitzschnelle hausgemachte Knoblauch-Aioli – perfekt zum Grillen & Dippen",
    category: "Dips & Basis",
    device: "TM6",
    servings: 6,
    servingsLabel: "6 Portionen",
    totalTimeMin: 10,
    tmTimeMin: 2,
    difficulty: "Einfach",
    tags: ["TM6", "Dip", "Aioli", "Knoblauch", "Grillen", "Vegetarisch"],
    nutrition: { scope: "1 Portion (1/6)", kcal: 381, protein: 1.0, carbs: 0.0, fat: 42.0, fiber: 0.0 },
    ingredients: [
      { name: "Sonnenblumenöl (alt. Olivenöl)", amount: 250, unit: "g" },
      { name: "Knoblauchzehen", amount: 2, unit: "Stück", note: "1–2 nach Geschmack" },
      { name: "Ei (zimmerwarm)", amount: 1, unit: "Stück" },
      { name: "Zitronensaft (alt. 1 TL Essig)", amount: 1, unit: "TL" },
      { name: "Pfeffer", amount: 1, unit: "Prise" },
      { name: "Salz", amount: 0.5, unit: "TL" }
    ],
    steps: [
      { type: "add", label: "Öl abwiegen", ingredient: "Sonnenblumenöl (oder Olivenöl) in eine Kanne einwiegen", amount: 250, unit: "g", note: "Kanne auf den Mixtopfdeckel stellen, Öl einwiegen und beiseitestellen. Tipp: Alle Zutaten & Mixtopf sollten zimmerwarm sein!", scale: true },
      { type: "add", label: "In den Mixtopf geben", ingredient: "Knoblauchzehen", amount: 2, unit: "Stück", note: "1–2 Zehen nach Geschmack" },
      { type: "cook", label: "Zerkleinern", timeSec: 3, temp: null, speed: "8", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Mit dem Spatel nach unten schieben." },
      { type: "add", label: "Zugeben", ingredient: "Ei, Zitronensaft, Pfeffer & Salz", checklist: ["1 Ei (zimmerwarm)", "1 TL Zitronensaft (alt. Essig)", "1 Prise Pfeffer & 1/2 TL Salz"] },
      { type: "cook", label: "Emulgieren (Öl langsam auf Deckel gießen)", timeSec: 90, temp: null, speed: "4", reverse: false, note: "1 Min. 30 Sek. / Stufe 4 laufen lassen und dabei das Öl langsam auf den Mixtopfdeckel (mit eingesetztem Messbecher) gießen, sodass es am Messbecher vorbei aufs laufende Messer rinnt." },
      { type: "serve", label: "Umfüllen & Servieren", instruction: "Aioli in eine Schüssel umfüllen und sofort servieren." }
    ]
  },
  {
    id: "hackfleischrisotto-tm6",
    title: "Hackfleischrisotto",
    subtitle: "Herzhaftes italienisches Tomaten-Risotto mit Rinderhackfleisch & Parmesan",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 40,
    tmTimeMin: 35,
    difficulty: "Einfach",
    tags: ["TM6", "Risotto", "Hackfleisch", "Italienisch", "Alltag"],
    nutrition: { scope: "1 Portion (1/4)", kcal: 573, protein: 24.0, carbs: 58.0, fat: 27.0, fiber: 2.1 },
    ingredients: [
      { name: "Parmesan, in Stücken", amount: 100, unit: "g" },
      { name: "Rinderhackfleisch", amount: 250, unit: "g" },
      { name: "Öl", amount: 2, unit: "EL" },
      { name: "Möhre, in Stücken", amount: 1, unit: "Stück" },
      { name: "Staudensellerie-Stange (alt. grüne Paprika)", amount: 1, unit: "Stange" },
      { name: "Schalotte", amount: 1, unit: "Stück" },
      { name: "Risottoreis", amount: 250, unit: "g" },
      { name: "Wasser", amount: 450, unit: "g" },
      { name: "Gewürzpaste für Gemüsebrühe", amount: 1, unit: "geh. TL" },
      { name: "Passierte Tomaten", amount: 300, unit: "g" },
      { name: "Lorbeerblatt, getrocknet", amount: 1, unit: "Stück" },
      { name: "Salz", amount: 1, unit: "TL" },
      { name: "Pfeffer", amount: 0.5, unit: "TL" },
      { name: "Butter", amount: 15, unit: "g" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "Parmesan, in Stücken", amount: 100, unit: "g", scale: true },
      { type: "cook", label: "Parmesan reiben", timeSec: 10, temp: null, speed: "10", reverse: false },
      { type: "pour", label: "Umfüllen & Spülen", instruction: "Parmesan umfüllen und Mixtopf spülen." },
      { type: "add", label: "In den Mixtopf geben", ingredient: "250 g Rinderhackfleisch & 1 EL Öl" },
      { type: "cook", label: "Hackfleisch dünsten", timeSec: 270, temp: "120 °C", speed: "1", reverse: true, note: "4 Min. 30 Sek. dünsten, danach umfüllen." },
      { type: "add", label: "In den Mixtopf geben", ingredient: "1 Möhre, 1 Stange Staudensellerie & 1 Schalotte" },
      { type: "cook", label: "Zerkleinern", timeSec: 5, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Mit dem Spatel nach unten schieben und 1 EL Öl zugeben." },
      { type: "cook", label: "Andünsten", timeSec: 180, temp: "120 °C", speed: "1", reverse: true },
      { type: "add", label: "Zugeben", ingredient: "Risottoreis", amount: 250, unit: "g", scale: true },
      { type: "cook", label: "Reis andünsten", timeSec: 180, temp: "100 °C", speed: "1", reverse: true },
      { type: "add", label: "Zugeben", ingredient: "Flüssigkeit & Gewürze", checklist: ["450 g Wasser & 300 g passierte Tomaten", "1 geh. TL Gewürzpaste", "1 Lorbeerblatt, 1 TL Salz, 1/2 TL Pfeffer"], note: "Mit dem Spatel über den Mixtopfboden fahren, um den Reis zu lösen." },
      { type: "cook", label: "Risotto garen", timeSec: 1320, temp: "100 °C", speed: "1", reverse: true, note: "22 Min. im Linkslauf garen." },
      { type: "serve", label: "Fertigstellen & Servieren", instruction: "Lorbeerblatt entfernen, gedünstetes Hackfleisch, 70 g Parmesan und 15 g Butter mit dem Spatel unterrühren. Sofort mit restlichem Parmesan servieren." }
    ]
  },
  {
    id: "hummus-klassisch-tm6",
    title: "Hummus",
    subtitle: "Cremiger orientalischer Kichererbsen-Dip mit Tahin, Zitrone & Olivenöl",
    category: "Dips & Basis",
    device: "TM6",
    servings: 10,
    servingsLabel: "10 Portionen",
    totalTimeMin: 10,
    tmTimeMin: 1,
    difficulty: "Einfach",
    tags: ["TM6", "Vegan", "Dip", "Hummus", "Kichererbsen", "Tahin", "Snack"],
    nutrition: { scope: "1 Portion (1/10)", kcal: 138, protein: 3.6, carbs: 6.0, fat: 10.8, fiber: 2.3 },
    ingredients: [
      { name: "Kichererbsen (Dose, Abtropfgew.)", amount: 265, unit: "g", note: "1 Dose – Flüssigkeit auffangen!" },
      { name: "Knoblauchzehe, mittelgroß", amount: 1, unit: "Stück" },
      { name: "Olivenöl", amount: 70, unit: "g" },
      { name: "Zitronensaft", amount: 30, unit: "g" },
      { name: "Salz", amount: 1, unit: "TL" },
      { name: "Cayenne-Pfeffer", amount: 0.25, unit: "TL" },
      { name: "Kreuzkümmel (optional)", amount: 0.5, unit: "TL" },
      { name: "Tahin (Sesammus)", amount: 65, unit: "g" },
      { name: "Kichererbsen-Abtropfwasser", amount: 60, unit: "g" }
    ],
    steps: [
      { type: "pour", label: "Abtropfen & Auffangen", instruction: "1 Dose Kichererbsen in den Gareinsatz abgießen und die Flüssigkeit dabei auffangen." },
      { type: "add", label: "In den Mixtopf geben", ingredient: "Knoblauchzehe", amount: 1, unit: "Stück" },
      { type: "cook", label: "Zerkleinern", timeSec: 3, temp: null, speed: "8", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Mit dem Spatel nach unten schieben." },
      { type: "add", label: "Zugeben", ingredient: "Alle restlichen Zutaten", checklist: ["265 g abgetropfte Kichererbsen", "60 g aufgefangenes Kichererbsenwasser", "70 g Olivenöl & 30 g Zitronensaft", "65 g Tahin", "1 TL Salz, 1/4 TL Cayenne-Pfeffer & Kreuzkümmel"] },
      { type: "cook", label: "Pürieren", timeSec: 30, temp: null, speed: "8", reverse: false },
      { type: "serve", label: "Servieren & Aufbewahren", instruction: "Hummus in eine Schale füllen und mit Fladenbrot oder Gemüsesticks servieren.", note: "In einem Schraubglas im Kühlschrank mehrere Tage haltbar." }
    ]
  },
  {
    id: "dal-tadka-tm6",
    title: "Dal Tadka",
    subtitle: "Indisches Rote-Linsen-Dal mit Kokosmilch, Ingwer & aromatischem Senfsaat-Tadka",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 30,
    tmTimeMin: 19,
    difficulty: "Einfach",
    tags: ["TM6", "Indisch", "Dal", "Rote Linsen", "Kokosmilch", "High-Fiber", "Vegetarisch"],
    nutrition: { scope: "1 Portion (1/4)", kcal: 327, protein: 12.0, carbs: 34.0, fat: 16.0, fiber: 10.6 },
    ingredients: [
      { name: "Ingwer, frisch, in dünnen Scheiben", amount: 20, unit: "g" },
      { name: "Knoblauchzehen", amount: 2, unit: "Stück" },
      { name: "Grüne Chilischoten, halbiert & entkernt", amount: 2, unit: "Stück" },
      { name: "Zwiebeln, halbiert", amount: 200, unit: "g" },
      { name: "Tomaten, geviertelt", amount: 150, unit: "g" },
      { name: "Rote Linsen", amount: 250, unit: "g" },
      { name: "Kokosmilch", amount: 400, unit: "g" },
      { name: "Kurkuma", amount: 1, unit: "TL" },
      { name: "Kreuzkümmel (Cumin)", amount: 1, unit: "TL" },
      { name: "Schwarze Senfkörner", amount: 4, unit: "TL", note: "2 TL ins Dal + 2 TL ins Tadka" },
      { name: "Wasser", amount: 500, unit: "g" },
      { name: "Salz", amount: 1, unit: "TL" },
      { name: "Ghee (alt. Butterschmalz)", amount: 2, unit: "EL" },
      { name: "Curryblätter (frisch oder getrocknet)", amount: 10, unit: "Stück" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "20 g Ingwer, 2 Knoblauchzehen & 2 grüne Chilis" },
      { type: "cook", label: "Zerkleinern", timeSec: 2, temp: null, speed: "8", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Mit dem Spatel nach unten schieben." },
      { type: "add", label: "Zugeben", ingredient: "200 g Zwiebeln (halbiert) & 150 g Tomaten (geviertelt)" },
      { type: "cook", label: "Zerkleinern", timeSec: 5, temp: null, speed: "6", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Mit dem Spatel nach unten schieben." },
      { type: "add", label: "Dal ansetzen", ingredient: "Linsen, Kokosmilch, Wasser & Gewürze", checklist: ["250 g rote Linsen", "400 g Kokosmilch & 500 g Wasser", "1 TL Kurkuma & 1 TL Kreuzkümmel", "2 TL schwarze Senfkörner & 1 TL Salz"] },
      { type: "cook", label: "Dal kochen (+ Tadka auf dem Herd)", timeSec: 1140, temp: "100 °C", speed: "1", reverse: true, note: "19 Min. kochen. Währenddessen 2 EL Ghee in einem kleinen Topf erhitzen, 2 TL Senfkörner zugeben, Deckel auflegen bis sie platzen, dann Curryblätter zugeben & 2–3 Min. ziehen lassen." },
      { type: "serve", label: "Anrichten & Servieren", instruction: "Dal abschmecken, Curryblätter ggf. entfernen, das heiße Tadka über das Dal gießen und mit Reis oder Naan servieren." }
    ]
  },
  {
    id: "gemuese-hirsotto-tm6",
    title: "Gemüse-Hirsotto",
    subtitle: "Cremiges Hirse-Risotto mit Paprika, Möhren, Varoma-Erbsen & Mais und Parmesan",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 40,
    tmTimeMin: 30,
    difficulty: "Einfach",
    tags: ["TM6", "Varoma", "Hirse", "Vegetarisch", "High-Fiber", "Alltag"],
    nutrition: { scope: "1 Portion (1/4)", kcal: 629, protein: 23.0, carbs: 67.0, fat: 24.0, fiber: 10.4 },
    ingredients: [
      { name: "Parmesan, in Stücken", amount: 100, unit: "g" },
      { name: "Zwiebel, halbiert", amount: 1, unit: "Stück" },
      { name: "Olivenöl", amount: 30, unit: "g" },
      { name: "Rote Paprika, in Stücken (ca. 150 g)", amount: 1, unit: "Stück" },
      { name: "Möhren, in Stücken (ca. 150 g)", amount: 2, unit: "Stück" },
      { name: "Hirse", amount: 250, unit: "g" },
      { name: "Weißwein", amount: 150, unit: "g" },
      { name: "Wasser", amount: 750, unit: "g" },
      { name: "Gewürzpaste für Gemüsebrühe", amount: 1.5, unit: "geh. TL" },
      { name: "Salz", amount: 1, unit: "TL" },
      { name: "Pfeffer", amount: 2, unit: "Prisen" },
      { name: "Mais (Dose, Abtropfgew. 285 g)", amount: 285, unit: "g" },
      { name: "Erbsen, TK aufgetaut", amount: 220, unit: "g" },
      { name: "Butter", amount: 20, unit: "g" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "Parmesan, in Stücken", amount: 100, unit: "g", scale: true },
      { type: "cook", label: "Zerkleinern", timeSec: 10, temp: null, speed: "10", reverse: false },
      { type: "pour", label: "Umfüllen & Spülen", instruction: "Parmesan umfüllen und Mixtopf ausspülen." },
      { type: "add", label: "In den Mixtopf geben", ingredient: "1 Zwiebel, halbiert" },
      { type: "cook", label: "Zerkleinern", timeSec: 5, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Nach unten schieben und 30 g Olivenöl zugeben." },
      { type: "cook", label: "Andünsten", timeSec: 180, temp: "100 °C", speed: "1", reverse: false },
      { type: "add", label: "Zugeben", ingredient: "1 rote Paprika & 2 Möhren (in Stücken)" },
      { type: "cook", label: "Zerkleinern", timeSec: 4, temp: null, speed: "5", reverse: false },
      { type: "add", label: "Zugeben", ingredient: "Hirse", amount: 250, unit: "g", scale: true },
      { type: "cook", label: "Hirse andünsten", timeSec: 180, temp: "100 °C", speed: "1", reverse: true, note: "Danach mit dem Spatel einmal über den Mixtopfboden fahren, um die Hirse zu lösen." },
      { type: "add", label: "Flüssigkeit & Gewürze", ingredient: "Weißwein, Wasser, Gewürzpaste, Salz & Pfeffer", checklist: ["150 g Weißwein & 750 g Wasser", "1,5 geh. TL Gewürzpaste", "1 TL Salz & 2 Prisen Pfeffer"] },
      { type: "cook", label: "Hirsotto kochen (Teil 1)", timeSec: 720, temp: "100 °C", speed: "🥄 Sanft", reverse: true, note: "12 Min. im Linkslauf auf Sanftrührstufe garen." },
      { type: "basket", label: "Varoma aufsetzen", instruction: "Varoma-Behälter aufsetzen, 1 Dose abgetropften Mais & 220 g TK-Erbsen einwiegen und Varoma verschließen." },
      { type: "cook", label: "Hirsotto & Varoma (Teil 2)", timeSec: 600, temp: "Varoma", speed: "🥄 Sanft", reverse: true, note: "10 Min. auf Varoma im Linkslauf fertig garen." },
      { type: "serve", label: "Unterrühren & Servieren", instruction: "Varoma absetzen. 20 g Butter, geriebenen Parmesan, gegarten Mais und Erbsen mit dem Spatel unterrühren, abschmecken und sofort servieren." }
    ]
  },
  {
    id: "gruenkern-bolognese-tm6",
    title: "Grünkern-Bolognese",
    subtitle: "Herzhafte vegetarische Bolognese aus frisch geschrotetem Grünkern zu Spaghetti",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 60,
    tmTimeMin: 40,
    difficulty: "Mittel",
    tags: ["TM6", "Vegetarisch", "Bolognese", "Grünkern", "Pasta", "High-Fiber"],
    nutrition: { scope: "1 Portion (1/4 inkl. Spaghetti)", kcal: 676, protein: 25.0, carbs: 102.0, fat: 17.0, fiber: 10.7 },
    ingredients: [
      { name: "Parmesan, in Stücken", amount: 50, unit: "g" },
      { name: "Grünkern (ganze Körner)", amount: 180, unit: "g" },
      { name: "Olivenöl", amount: 20, unit: "g" },
      { name: "Knoblauchzehe", amount: 1, unit: "Stück" },
      { name: "Knollensellerie, in Stücken", amount: 100, unit: "g" },
      { name: "Möhren, in Stücken", amount: 150, unit: "g" },
      { name: "Zwiebel, geachtelt", amount: 1, unit: "Stück" },
      { name: "Wasser (alt. 100 g Rotwein + 300 g Wasser)", amount: 400, unit: "g" },
      { name: "Tomatenmark", amount: 50, unit: "g" },
      { name: "Stückige Tomaten (400 g)", amount: 400, unit: "g", note: "1 Dose" },
      { name: "Lorbeerblatt", amount: 1, unit: "Stück" },
      { name: "Basilikum, getrocknet", amount: 1, unit: "TL" },
      { name: "Oregano, getrocknet", amount: 1, unit: "TL" },
      { name: "Zucker", amount: 1, unit: "TL" },
      { name: "Chili, gemahlen", amount: 0.25, unit: "TL" },
      { name: "Salz", amount: 0.5, unit: "TL" },
      { name: "Gewürzpaste für Gemüsebrühe", amount: 1, unit: "geh. TL" },
      { name: "Spaghetti (separat kochen)", amount: 300, unit: "g" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "Parmesan, in Stücken", amount: 50, unit: "g", scale: true },
      { type: "cook", label: "Parmesan reiben", timeSec: 10, temp: null, speed: "10", reverse: false, note: "Danach umfüllen." },
      { type: "add", label: "In den Mixtopf geben", ingredient: "Grünkern", amount: 180, unit: "g", scale: true },
      { type: "cook", label: "Grünkern schroten", timeSec: 12, temp: null, speed: "9", reverse: false, note: "12 Sek. / Stufe 9 schroten und umfüllen." },
      { type: "add", label: "In den Mixtopf geben", ingredient: "20 g Olivenöl, 1 Knoblauchzehe, 100 g Sellerie & 150 g Möhren" },
      { type: "cook", label: "Zerkleinern", timeSec: 3, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Nach unten schieben und 1 geachtelte Zwiebel zugeben." },
      { type: "cook", label: "Anbraten (TM6 Modus)", timeSec: 300, temp: "120 °C", speed: "1", reverse: true, note: "Im Modus „Anbraten“ (oder 5 Min. / 120 °C / ↺ / Stufe 1) anbraten. Währenddessen Salzwasser für die Spaghetti aufsetzen." },
      { type: "add", label: "Bolognese ansetzen", ingredient: "Grünkernschrot, Tomaten, Wasser & Gewürze", checklist: ["Geschroteter Grünkern", "400 g Wasser (Tipp: 100 g Rotwein + 300 g Wasser)", "50 g Tomatenmark & 1 Dose stückige Tomaten", "1 Lorbeerblatt, 1 TL Basilikum, 1 TL Oregano", "1 TL Zucker, 1/4 TL Chili, 1/2 TL Salz, 1 geh. TL Gewürzpaste"] },
      { type: "cook", label: "Bolognese kochen", timeSec: 1800, temp: "100 °C", speed: "1", reverse: true, note: "30 Min. bei 100 °C im Linkslauf kochen. Parallel 300 g Spaghetti nach Packungsangabe garen." },
      { type: "serve", label: "Servieren", instruction: "Lorbeerblatt entfernen, Grünkern-Bolognese abschmecken und mit den Spaghetti sowie Parmesan servieren." }
    ]
  },
  {
    id: "tomaten-spinat-eintopf-halloumi-tm6",
    title: "Tomaten-Spinat-Eintopf mit Halloumi und Zimt",
    subtitle: "Orientalisch gewürzter Low-Carb-Ofeneintopf mit Harissa, frischem Spinat & goldbraunem Halloumi",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 50,
    tmTimeMin: 20,
    difficulty: "Mittel",
    tags: ["TM6", "Varoma", "Low-Carb", "Vegetarisch", "Halloumi", "Spinat", "High-Protein"],
    nutrition: { scope: "1 Portion (1/4)", kcal: 384, protein: 24.0, carbs: 16.0, fat: 27.0, fiber: 5.0 },
    ingredients: [
      { name: "Rote Chilischote, frisch, entkernt", amount: 1, unit: "Stück" },
      { name: "Knoblauchzehen", amount: 2, unit: "Stück" },
      { name: "Zwiebel, halbiert", amount: 1, unit: "Stück" },
      { name: "Öl (+ etwas zum Einfetten)", amount: 20, unit: "g" },
      { name: "Grüne Paprika, entkernt in Stücken", amount: 2, unit: "Stück" },
      { name: "Harissapaste", amount: 30, unit: "g" },
      { name: "Tomatenmark", amount: 30, unit: "g" },
      { name: "Kreuzkümmel (Cumin), gemahlen", amount: 0.5, unit: "TL" },
      { name: "Zimt", amount: 0.5, unit: "TL" },
      { name: "Gestückelte Tomaten (800 g)", amount: 800, unit: "g", note: "1 große Dose (oder 2 kleine)" },
      { name: "Salz", amount: 1, unit: "TL" },
      { name: "Agavendicksaft", amount: 30, unit: "g" },
      { name: "Blattspinat, frisch", amount: 200, unit: "g" },
      { name: "Halloumi, in Scheiben (1 cm)", amount: 300, unit: "g" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "1 rote Chili (entkernt) & 2 Knoblauchzehen" },
      { type: "cook", label: "Zerkleinern", timeSec: 3, temp: null, speed: "7", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Nach unten schieben und 1 halbierte Zwiebel zugeben." },
      { type: "cook", label: "Zerkleinern", timeSec: 5, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Mit dem Spatel nach unten schieben." },
      { type: "add", label: "Zugeben", ingredient: "Öl, Paprika & Gewürze", checklist: ["20 g Öl & 2 grüne Paprika (in Stücken)", "30 g Harissapaste & 30 g Tomatenmark", "1/2 TL Kreuzkümmel & 1/2 TL Zimt"] },
      { type: "cook", label: "Andünsten", timeSec: 300, temp: "120 °C", speed: "1", reverse: true },
      { type: "add", label: "Tomaten zugeben & Varoma aufsetzen", ingredient: "Tomaten, Salz, Agavendicksaft & Spinat im Varoma", checklist: ["800 g gestückelte Tomaten", "1 TL Salz & 30 g Agavendicksaft", "Varoma-Behälter aufsetzen, 200 g Blattspinat einwiegen & verschließen"] },
      { type: "cook", label: "Garen (+ Ofen auf 200 °C vorheizen)", timeSec: 900, temp: "100 °C", speed: "1", reverse: true, note: "15 Min. garen. In dieser Zeit Backofen auf 200 °C vorheizen und eine Auflaufform einfetten." },
      { type: "serve", label: "Überbacken (200 °C · 15 Min.)", instruction: "Varoma absetzen, Paprika-Tomaten-Mischung und Spinat in der Auflaufform vermischen, 300 g Halloumi-Scheiben darauf verteilen und 15 Min. bei 200 °C backen. Z. B. mit Baguette servieren." }
    ]
  },
  {
    id: "chili-bohnen-reis-tm6",
    title: "Chili-Bohnen-Reis",
    subtitle: "Schneller veganer One-Pot-Reis mit Kidneybohnen, Mais, Tomaten & feiner Zimtnote",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 35,
    tmTimeMin: 24,
    difficulty: "Einfach",
    tags: ["TM6", "Vegan", "One-Pot", "Reis", "Kidneybohnen", "Alltag"],
    nutrition: { scope: "1 Portion (1/4)", kcal: 398, protein: 12.0, carbs: 67.0, fat: 7.0, fiber: 8.8 },
    ingredients: [
      { name: "Zwiebel, halbiert", amount: 1, unit: "Stück" },
      { name: "Knoblauchzehe", amount: 1, unit: "Stück" },
      { name: "Chilischoten, rot, getrocknet", amount: 1, unit: "Stück", note: "1–2 nach Schärfewunsch" },
      { name: "Olivenöl", amount: 20, unit: "g" },
      { name: "Wasser", amount: 350, unit: "g" },
      { name: "Reis, parboiled", amount: 250, unit: "g" },
      { name: "Stückige Tomaten (400 g)", amount: 400, unit: "g", note: "1 Dose" },
      { name: "Tomatenmark", amount: 30, unit: "g" },
      { name: "Kreuzkümmel (Cumin)", amount: 1, unit: "TL" },
      { name: "Paprika edelsüß", amount: 1, unit: "TL" },
      { name: "Salz", amount: 2, unit: "TL" },
      { name: "Oregano", amount: 1, unit: "TL" },
      { name: "Zimt", amount: 0.5, unit: "TL" },
      { name: "Pfeffer", amount: 0.5, unit: "TL" },
      { name: "Kidneybohnen, abgetropft", amount: 250, unit: "g", note: "1 Dose" },
      { name: "Mais, abgetropft", amount: 140, unit: "g", note: "1 Dose" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "1 Zwiebel (halbiert), 1 Knoblauchzehe & 1–2 getr. Chilis" },
      { type: "cook", label: "Zerkleinern", timeSec: 2, temp: null, speed: "7", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Nach unten schieben und 20 g Olivenöl zugeben." },
      { type: "cook", label: "Andünsten", timeSec: 180, temp: "120 °C", speed: "1", reverse: false },
      { type: "add", label: "Zugeben", ingredient: "Reis, Tomaten, Wasser & Gewürze", checklist: ["350 g Wasser & 250 g Parboiled-Reis", "1 Dose stückige Tomaten & 30 g Tomatenmark", "1 TL Kreuzkümmel, 1 TL Paprika edelsüß, 1 TL Oregano", "2 TL Salz, 1/2 TL Zimt, 1/2 TL Pfeffer"] },
      { type: "cook", label: "Kochen", timeSec: 900, temp: "100 °C", speed: "1", reverse: true, note: "15 Min. im Linkslauf kochen." },
      { type: "add", label: "Zugeben & Untermischen", ingredient: "1 Dose Kidneybohnen (250 g) & 1 Dose Mais (140 g)", note: "Mit dem Spatel untermischen." },
      { type: "cook", label: "Fertig kochen", timeSec: 300, temp: "100 °C", speed: "1", reverse: true },
      { type: "serve", label: "Servieren", instruction: "Abschmecken und heiß servieren.", note: "Tipp: Wer es milder mag, reicht einen Klecks Crème fraîche oder Skyr dazu." }
    ]
  },
  {
    id: "linsen-tomaten-suppe-tm6",
    title: "Linsen-Tomaten-Suppe",
    subtitle: "Schnelle, sättigende Rote-Linsen-Suppe mit stückigen Tomaten & Crème fraîche",
    category: "Suppe",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 30,
    tmTimeMin: 20,
    difficulty: "Einfach",
    tags: ["TM6", "Suppe", "Rote Linsen", "Tomaten", "High-Fiber", "Alltag"],
    nutrition: { scope: "1 Portion (1/4)", kcal: 306, protein: 14.0, carbs: 25.0, fat: 14.0, fiber: 9.9 },
    ingredients: [
      { name: "Zwiebeln, halbiert", amount: 120, unit: "g" },
      { name: "Knoblauchzehen", amount: 4, unit: "Stück" },
      { name: "Öl", amount: 20, unit: "g" },
      { name: "Stückige Tomaten", amount: 400, unit: "g" },
      { name: "Tomatenmark", amount: 20, unit: "g" },
      { name: "Wasser", amount: 500, unit: "g" },
      { name: "Gewürzpaste für Gemüsebrühe", amount: 2, unit: "geh. TL" },
      { name: "Salz", amount: 0.75, unit: "TL" },
      { name: "Pfeffer", amount: 0.5, unit: "TL" },
      { name: "Rote Linsen", amount: 200, unit: "g" },
      { name: "Crème fraîche (zum Garnieren)", amount: 100, unit: "g" },
      { name: "Petersilie oder Frühlingszwiebel", amount: null, unit: "zum Garnieren" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "120 g Zwiebeln (halbiert) & 4 Knoblauchzehen" },
      { type: "cook", label: "Zerkleinern", timeSec: 5, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Nach unten schieben und 20 g Öl zugeben." },
      { type: "cook", label: "Andünsten", timeSec: 120, temp: "120 °C", speed: "2", reverse: false },
      { type: "add", label: "Zugeben", ingredient: "Tomaten, Wasser, Linsen & Gewürze", checklist: ["400 g stückige Tomaten & 20 g Tomatenmark", "500 g Wasser & 200 g rote Linsen", "2 geh. TL Gewürzpaste", "3/4 TL Salz & 1/2 TL Pfeffer"] },
      { type: "cook", label: "Suppe kochen", timeSec: 1080, temp: "100 °C", speed: "1", reverse: true, note: "18 Min. im Linkslauf kochen." },
      { type: "serve", label: "Servieren", instruction: "Abschmecken, auf 4 Teller verteilen und mit Crème fraîche und Petersilie/Frühlingszwiebel garnieren." }
    ]
  },
  {
    id: "gewuerzpaste-gemuesebruehe-tm6",
    title: "Gewürzpaste für Gemüsebrühe",
    subtitle: "Selbst gemachte TM6-Grundpaste aus frischem Gemüse, Kräutern & Parmesan (hält Monate im Kühlschrank)",
    category: "Dips & Basis",
    device: "TM6",
    servings: 65,
    servingsLabel: "ca. 650 g (1 großes Schraubglas)",
    totalTimeMin: 40,
    tmTimeMin: 30,
    difficulty: "Einfach",
    tags: ["TM6", "Basis", "Gewürzpaste", "Gemüsebrühe", "Vorrat"],
    nutrition: { scope: "Gesamtes Glas (650 g ≈ ca. 7 kcal / TL)", kcal: 460, protein: 16.0, carbs: 37.5, fat: 21.5, fiber: 15.0 },
    ingredients: [
      { name: "Parmesan, in Stücken (3 cm)", amount: 30, unit: "g" },
      { name: "Staudensellerie, in Stücken (3 cm)", amount: 200, unit: "g" },
      { name: "Möhren, in Stücken (3 cm)", amount: 250, unit: "g" },
      { name: "Zwiebeln, halbiert", amount: 100, unit: "g" },
      { name: "Tomaten, in Stücken (4 cm)", amount: 100, unit: "g" },
      { name: "Zucchini, in Stücken (3 cm)", amount: 150, unit: "g" },
      { name: "Knoblauchzehe", amount: 1, unit: "Stück" },
      { name: "Frische Champignons", amount: 50, unit: "g" },
      { name: "Lorbeerblatt, getrocknet", amount: 1, unit: "Stück" },
      { name: "Gemischte frische Kräuter (Basilikum, Salbei, Rosmarin)", amount: 10, unit: "g" },
      { name: "Petersilie", amount: 5, unit: "g" },
      { name: "Grobes Salz", amount: 120, unit: "g", note: "dient auch zur Konservierung" },
      { name: "Trockener Weißwein (alt. 30 g Wasser)", amount: 30, unit: "g" },
      { name: "Olivenöl", amount: 1, unit: "EL" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "Parmesan, in Stücken", amount: 30, unit: "g", scale: true },
      { type: "cook", label: "Pürieren / Reiben", timeSec: 10, temp: null, speed: "10", reverse: false, note: "10 Sek. fein zerkleinern und umfüllen." },
      { type: "add", label: "Gemüse & Kräuter in den Mixtopf", ingredient: "Alle Gemüsesorten & frische Kräuter", checklist: ["200 g Staudensellerie & 250 g Möhren", "100 g Zwiebeln & 100 g Tomaten", "150 g Zucchini & 50 g Champignons", "1 Knoblauchzehe & 1 getr. Lorbeerblatt", "10 g gemischte Kräuter & 5 g Petersilie"] },
      { type: "cook", label: "Zerkleinern", timeSec: 10, temp: null, speed: "7", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Mit dem Spatel nach unten schieben." },
      { type: "add", label: "Zugeben", ingredient: "Salz, Weißwein & Olivenöl", checklist: ["120 g grobes Salz", "30 g trockener Weißwein (alt. Wasser)", "1 EL Olivenöl"] },
      { type: "cook", label: "Einkochen", timeSec: 1680, temp: "100 °C", speed: "2", reverse: false, note: "25–30 Min. / 100 °C / Stufe 2 einkochen (bei sehr wasserreichem Gemüse ggf. 5 Min. länger)." },
      { type: "add", label: "Parmesan zugeben", ingredient: "Zerkleinerter Parmesan" },
      { type: "cook", label: "Fein pürieren", timeSec: 60, temp: null, speed: "7–10", reverse: false, note: "1 Min. fein pürieren (Pürieren-Modus)." },
      { type: "serve", label: "Abfüllen & Dosieren", instruction: "Paste in ein sauberes Schraubglas umfüllen und abkühlen lassen. Hält sich im Kühlschrank mehrere Monate.", note: "Dosierung: 1 gehäufter TL Paste auf 500 g Wasser entspricht 1 Würfel Gemüsebrühe." }
    ]
  },
  {
    id: "bohnen-tomaten-eintopf-tm6",
    title: "Bohnen-Tomaten-Eintopf",
    subtitle: "Leichter, ballaststoffreicher Eintopf mit weißen Riesenbohnen, Paprika & Bohnenkraut",
    category: "Suppe",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 40,
    tmTimeMin: 25,
    difficulty: "Mittel",
    tags: ["TM6", "Eintopf", "Vegetarisch", "Weiße Bohnen", "High-Fiber", "Defizit"],
    nutrition: { scope: "1 Portion (1/4)", kcal: 223, protein: 10.0, carbs: 30.0, fat: 7.0, fiber: 11.8 },
    ingredients: [
      { name: "Zwiebel, halbiert", amount: 1, unit: "Stück" },
      { name: "Knoblauchzehe", amount: 1, unit: "Stück" },
      { name: "Olivenöl", amount: 20, unit: "g" },
      { name: "Paprika, gemischt in Stücken", amount: 400, unit: "g" },
      { name: "Stückige Tomaten (400 g)", amount: 400, unit: "g", note: "1 Dose" },
      { name: "Tomatenmark", amount: 50, unit: "g" },
      { name: "Gewürzpaste für Gemüsebrühe", amount: 1, unit: "geh. TL" },
      { name: "Wasser", amount: 200, unit: "g" },
      { name: "Salz", amount: 1, unit: "TL" },
      { name: "Pfeffer", amount: 0.5, unit: "TL" },
      { name: "Zucker", amount: 0.5, unit: "TL" },
      { name: "Majoran, getrocknet", amount: 2, unit: "TL" },
      { name: "Paprika edelsüß", amount: 1, unit: "TL" },
      { name: "Bohnenkraut, getrocknet", amount: 1, unit: "TL" },
      { name: "Weiße Riesenbohnen (Abtropfgew. je 250 g)", amount: 500, unit: "g", note: "2 Dosen" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "1 Zwiebel (halbiert) & 1 Knoblauchzehe" },
      { type: "cook", label: "Zerkleinern", timeSec: 5, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Nach unten schieben und 20 g Olivenöl zugeben." },
      { type: "cook", label: "Andünsten", timeSec: 180, temp: "120 °C", speed: "2", reverse: false },
      { type: "add", label: "Zugeben", ingredient: "Paprika, gemischt in Stücken", amount: 400, unit: "g", scale: true },
      { type: "cook", label: "Zerkleinern", timeSec: 5, temp: null, speed: "4", reverse: false },
      { type: "add", label: "Eintopf ansetzen", ingredient: "Tomaten, Wasser & Gewürze", checklist: ["1 Dose stückige Tomaten & 50 g Tomatenmark", "1 geh. TL Gewürzpaste & 200 g Wasser", "1 TL Salz, 1/2 TL Pfeffer, 1/2 TL Zucker", "2 TL Majoran, 1 TL Paprika edelsüß, 1 TL Bohnenkraut"] },
      { type: "cook", label: "Garen", timeSec: 900, temp: "100 °C", speed: "1", reverse: true, note: "15 Min. im Linkslauf garen." },
      { type: "add", label: "Zugeben", ingredient: "Weiße Riesenbohnen, abgetropft", amount: 500, unit: "g", note: "2 Dosen", scale: true },
      { type: "cook", label: "Erwärmen", timeSec: 360, temp: "100 °C", speed: "1", reverse: true, note: "6 Min. erwärmen (oder bis schön heiß)." },
      { type: "serve", label: "Servieren", instruction: "Abschmecken, auf 4 Suppenteller verteilen und servieren." }
    ]
  },
  {
    id: "kuerbisrisotto-tm6",
    title: "Kürbisrisotto",
    subtitle: "Cremiges Hokkaido-Risotto mit gerösteten Ofen-Kürbisspalten, Thymian & Hartkäse",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 40,
    tmTimeMin: 24,
    difficulty: "Einfach",
    tags: ["TM6", "Risotto", "Kürbis", "Hokkaido", "Herbst", "Vegetarisch"],
    nutrition: { scope: "1 Portion (1/4)", kcal: 559, protein: 14.0, carbs: 69.0, fat: 22.0, fiber: 5.0 },
    ingredients: [
      { name: "Hartkäse (z. B. Parmesan), in Stücken", amount: 70, unit: "g", note: "vegan: 2–3 EL Hefeflocken" },
      { name: "Zwiebeln, halbiert", amount: 80, unit: "g" },
      { name: "Knoblauchzehen", amount: 1.5, unit: "Stück", note: "1–2 nach Geschmack" },
      { name: "Olivenöl (+ etwas für Kürbisspalten)", amount: 40, unit: "g" },
      { name: "Hokkaidokürbisfleisch (300 g Stücke + 100 g Spalten)", amount: 400, unit: "g" },
      { name: "Risottoreis", amount: 320, unit: "g" },
      { name: "Muskat, gemahlen", amount: 2, unit: "Prisen" },
      { name: "Thymian, getrocknet", amount: 1.5, unit: "TL" },
      { name: "Weißwein, trocken", amount: 60, unit: "g" },
      { name: "Wasser", amount: 720, unit: "g" },
      { name: "Salz (+ etwas für Kürbisspalten)", amount: 1, unit: "TL" },
      { name: "Gemüsesuppenwürfel (alt. 2 TL Gewürzpaste)", amount: 1, unit: "Stück" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "Hartkäse (z. B. Parmesan)", amount: 70, unit: "g", scale: true },
      { type: "cook", label: "Reiben", timeSec: 8, temp: null, speed: "10", reverse: false, note: "8 Sek. / Stufe 10 zerkleinern und umfüllen." },
      { type: "add", label: "In den Mixtopf geben", ingredient: "80 g Zwiebeln & 1–2 Knoblauchzehen" },
      { type: "cook", label: "Zerkleinern", timeSec: 4, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Nach unten schieben und 40 g Olivenöl zugeben." },
      { type: "cook", label: "Andünsten (+ Ofen auf 200 °C vorheizen)", timeSec: 120, temp: "100 °C", speed: "1", reverse: false, note: "Backofen auf 200 °C O/U-Hitze vorheizen, Backblech mit Backpapier belegen." },
      { type: "add", label: "Zugeben", ingredient: "Kürbis in Stücken (nur die 300 g!)", amount: 300, unit: "g", scale: true },
      { type: "cook", label: "Zerkleinern", timeSec: 4, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Nach unten schieben. 320 g Risottoreis, 2 Prisen Muskat und 1 TL Thymian zugeben." },
      { type: "cook", label: "Reis dünsten (+ Kürbisspalten backen)", timeSec: 300, temp: "100 °C", speed: "1", reverse: false, note: "5 Min. dünsten. Währenddessen die 100 g Kürbisspalten aufs Backblech legen, mit Olivenöl beträufeln, mit Salz & 1/2 TL Thymian würzen und 12 Min. bei 200 °C backen." },
      { type: "add", label: "Zugeben", ingredient: "Weißwein, trocken", amount: 60, unit: "g", scale: true },
      { type: "cook", label: "Einkochen", timeSec: 60, temp: "120 °C", speed: "1", reverse: true },
      { type: "add", label: "Zugeben", ingredient: "720 g Wasser, 1 TL Salz & 1 Gemüsesuppenwürfel (oder 2 TL Gewürzpaste)" },
      { type: "cook", label: "Risotto kochen", timeSec: 900, temp: "100 °C", speed: "1", reverse: true, note: "15 Min. bei 100 °C im Linkslauf kochen." },
      { type: "serve", label: "Anrichten & Servieren", instruction: "2/3 vom geriebenen Hartkäse mit dem Spatel unterrühren, abschmecken, mit den gebackenen Kürbisspalten garnieren und restlichen Käse darüberstreuen." }
    ]
  },
  {
    id: "pasta-verde-orecchiette-erbsensauce-tm6",
    title: "Pasta Verde – Orecchiette mit cremiger Erbsen-Sauce",
    subtitle: "Cremige grüne Erbsensoße mit Petersilien-Parmesan-Topping zu Orecchiette",
    category: "Hauptgericht",
    device: "TM6",
    servings: 4,
    servingsLabel: "4 Portionen",
    totalTimeMin: 30,
    tmTimeMin: 17,
    difficulty: "Mittel",
    tags: ["TM6", "Pasta", "Erbsen", "Parmesan", "Vegetarisch"],
    nutrition: { scope: "1 Portion (1/4)", kcal: 793, protein: 30.0, carbs: 98.0, fat: 28.0, fiber: 9.0 },
    ingredients: [
      { name: "Petersilie, abgezupft", amount: 5, unit: "Stängel" },
      { name: "Parmesan, in Stücken", amount: 100, unit: "g" },
      { name: "Zwiebel, halbiert", amount: 1, unit: "Stück" },
      { name: "Knoblauchzehe", amount: 1, unit: "Stück" },
      { name: "Olivenöl", amount: 20, unit: "g" },
      { name: "Erbsen, TK aufgetaut", amount: 450, unit: "g", note: "300 g püriert + 150 g ganz" },
      { name: "Wasser", amount: 150, unit: "g" },
      { name: "Salz", amount: 0.75, unit: "TL" },
      { name: "Pfeffer", amount: 0.25, unit: "TL" },
      { name: "Gewürzpaste für Gemüsebrühe", amount: 1, unit: "geh. TL" },
      { name: "Zitronensaft", amount: 5, unit: "g" },
      { name: "Orecchiette (separat kochen)", amount: 400, unit: "g" },
      { name: "Sahne", amount: 200, unit: "g" },
      { name: "Muskat", amount: 3, unit: "Prisen" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "5 Stängel Petersilie & 100 g Parmesan" },
      { type: "cook", label: "Zerkleinern", timeSec: 8, temp: null, speed: "8", reverse: false },
      { type: "pour", label: "Umfüllen & Spülen", instruction: "Petersilien-Parmesan-Mischung umfüllen und Mixtopf spülen." },
      { type: "add", label: "In den Mixtopf geben", ingredient: "1 Zwiebel (halbiert), 1 Knoblauchzehe & 20 g Olivenöl" },
      { type: "cook", label: "Zerkleinern", timeSec: 5, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Mit dem Spatel nach unten schieben." },
      { type: "cook", label: "Andünsten", timeSec: 180, temp: "120 °C", speed: "1", reverse: false },
      { type: "add", label: "Zugeben", ingredient: "300 g Erbsen, Wasser & Gewürze", checklist: ["300 g aufgetaute TK-Erbsen", "150 g Wasser & 5 g Zitronensaft", "1 geh. TL Gewürzpaste", "3/4 TL Salz & 1/4 TL Pfeffer"] },
      { type: "cook", label: "Kochen (+ Nudeln aufsetzen)", timeSec: 600, temp: "100 °C", speed: "1", reverse: false, note: "10 Min. kochen. Währenddessen 400 g Orecchiette in Salzwasser nach Packungsangabe garen." },
      { type: "add", label: "Zugeben", ingredient: "200 g Sahne & 3 Prisen Muskat" },
      { type: "cook", label: "Pürieren (aufsteigend)", timeSec: 30, temp: null, speed: "5–8", reverse: false, note: "30 Sek. schrittweise von Stufe 5 bis 8 pürieren." },
      { type: "add", label: "Restliche Erbsen zugeben", ingredient: "Erbsen, TK aufgetaut", amount: 150, unit: "g", scale: true },
      { type: "cook", label: "Kurz mitgaren", timeSec: 180, temp: "100 °C", speed: "2", reverse: true },
      { type: "serve", label: "Vermischen & Servieren", instruction: "Sauce abschmecken, mit den gegarten Orecchiette vermischen und mit der Petersilien-Parmesan-Mischung bestreut servieren." }
    ]
  },
  {
    id: "zucchini-kaese-lasagne-tm6",
    title: "Zucchini-Käse-Lasagne",
    subtitle: "Goldbraun überbackene vegetarische Lasagne mit Zucchini, Möhren-Curry-Tomatensoße, Cheddar & Mozzarella",
    category: "Hauptgericht",
    device: "TM6",
    servings: 6,
    servingsLabel: "6 Portionen",
    totalTimeMin: 70,
    tmTimeMin: 13,
    difficulty: "Mittel",
    tags: ["TM6", "Ofen", "Lasagne", "Zucchini", "Käse", "Vegetarisch"],
    nutrition: { scope: "1 Portion (1/6 Auflaufform)", kcal: 568, protein: 28.2, carbs: 30.0, fat: 36.7, fiber: 3.8 },
    ingredients: [
      { name: "Mozzarella, abgetropft (à 125 g)", amount: 3, unit: "Kugeln" },
      { name: "Cheddar, in Stücken", amount: 150, unit: "g" },
      { name: "Möhren, in Stücken", amount: 250, unit: "g" },
      { name: "Olivenöl (+ etwas zum Einfetten)", amount: 20, unit: "g" },
      { name: "Wasser", amount: 30, unit: "g" },
      { name: "Salz", amount: 1, unit: "TL" },
      { name: "Curry", amount: 1, unit: "TL" },
      { name: "Stückige Tomaten (400 g)", amount: 400, unit: "g", note: "1 Dose" },
      { name: "Tomatenmark", amount: 50, unit: "g" },
      { name: "Gewürzpaste für Gemüsebrühe", amount: 1.5, unit: "geh. TL" },
      { name: "Lasagneplatten (ohne Vorkochen)", amount: 9, unit: "Platten" },
      { name: "Zucchini, in Scheiben (2 mm)", amount: 450, unit: "g" }
    ],
    steps: [
      { type: "add", label: "In den Mixtopf geben", ingredient: "3 Kugeln Mozzarella & 150 g Cheddar (in Stücken)" },
      { type: "cook", label: "Käse zerkleinern", timeSec: 5, temp: null, speed: "5", reverse: false, note: "5 Sek. / Stufe 5 zerkleinern und umfüllen." },
      { type: "add", label: "In den Mixtopf geben", ingredient: "250 g Möhren (in Stücken) & 20 g Olivenöl" },
      { type: "cook", label: "Zerkleinern", timeSec: 10, temp: null, speed: "5", reverse: false },
      { type: "spatula", label: "Nach unten schieben", instruction: "Mit dem Spatel nach unten schieben." },
      { type: "cook", label: "Andünsten", timeSec: 300, temp: "120 °C", speed: "1", reverse: true },
      { type: "add", label: "Soße ansetzen", ingredient: "Wasser, Tomaten, Tomatenmark & Gewürze", checklist: ["30 g Wasser", "1 Dose stückige Tomaten & 50 g Tomatenmark", "1,5 geh. TL Gewürzpaste", "1 TL Salz & 1 TL Curry"], note: "Mit dem Spatel vermischen." },
      { type: "cook", label: "Soße garen (+ Ofen auf 180 °C vorheizen)", timeSec: 420, temp: "100 °C", speed: "1", reverse: true, note: "7 Min. garen. In dieser Zeit Ofen auf 180 °C vorheizen und eine Auflaufform (ca. 30 × 21 × 5 cm) einfetten." },
      { type: "spatula", label: "Halben Käse unterrühren", instruction: "Die Hälfte der Käsemischung in den Mixtopf geben und mit dem Spatel unterrühren." },
      { type: "pour", label: "Lasagne schichten", instruction: "3 Lasagneplatten nebeneinander in die Form legen, 1/3 Soße darauf verteilen, ca. 150 g Zucchinischeiben daraufgeben. Diese Schichtung zweimal wiederholen." },
      { type: "serve", label: "Backen (180 °C → 250 °C)", instruction: "Restliche Käsemischung darüberstreuen, 25 Min. bei 180 °C backen, dann Temperatur auf 250 °C erhöhen und weitere 5 Min. goldbraun überbacken. In 6 Stücke teilen und heiß servieren." }
    ]
  },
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
      kcal: 750,
      protein: 56.9,
      carbs: 72.5,
      fat: 20.1,
      fiber: 24.9,
      sauceTotal: {
        kcal: 1141,
        protein: 99.1,
        carbs: 95.6,
        fat: 29.3,
        fiber: 45.7
      }
    },
    ingredients: [
      { name: "Knoblauchzehen", amount: 3, unit: "Zehen", note: "3–4 Zehen (ca. 12 g)" },
      { name: "Karotten, in Stücken", amount: 275, unit: "g", note: "250–300 g" },
      { name: "Olivenöl", amount: 10, unit: "g" },
      { name: "Zwiebeln, fein gewürfelt", amount: 100, unit: "g", note: "von Hand geschnitten" },
      { name: "Sojagranulat, trocken", amount: 70, unit: "g" },
      { name: "Stückige Tomaten (Mutti)", amount: 400, unit: "g", note: "1 Dose" },
      { name: "Wasser", amount: 250, unit: "g", note: "zum Ausspülen der Tomatendose (zusammen 650 g); bei Bedarf +50 g" },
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
      { name: "Zucker", amount: 0.5, unit: "TL", note: "ca. 2 g" },
      { name: "Zitronensaft", amount: 20, unit: "ml" },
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
        ingredient: "Stückige Tomaten (Mutti)",
        amount: 400,
        unit: "g",
        note: "1 Dose – Dose noch nicht wegwerfen, wird gleich mit dem Wasser ausgespült!",
        scale: true
      },
      {
        type: "add",
        label: "Zugeben & Dose ausspülen",
        ingredient: "Wasser",
        amount: 250,
        unit: "g",
        note: "Praxis-Tipp: Mit dem Wasser die Mutti-Dose ausspülen und zugeben (zusammen mit den Tomaten = 650 g). Falls es später zu dick wird, +50 g nachgießen.",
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
          "0,5 TL Zucker",
          "20 ml Zitronensaft",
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
        note: "Mittagessen-Richtwert (ca. 750 kcal | 56,9 g Eiweiß): 1/3 Soße (ca. 500 g) + 145 g gekochte Kichererbsennudeln + 20 g Parmesan. Tipp: Frische Petersilie oder kleiner Beilagensalat dazu!"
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
