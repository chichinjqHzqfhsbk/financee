const STORAGE_KEY = "finance-trail-state-v2";

const modules = [
  {
    id: "ce-bfe",
    order: 1,
    title: "Capitaux engagés et BFE",
    duration: "20 min",
    difficulty: "Fondation",
    summary: "Comprendre ce qu'une activité immobilise vraiment pour tourner.",
    skills: ["ce", "bfe", "bilan"],
    lessons: [
      {
        title: "Version simple",
        body:
          "Les capitaux engagés, c'est tout l'argent bloqué pour faire tourner l'activité. On retrouve surtout deux gros blocs: les immobilisations nettes et le besoin financier d'exploitation.",
      },
      {
        title: "Ce qu'il faut retenir",
        bullets: [
          "CE = Immobilisations nettes + BFE",
          "BFE = stocks + créances d'exploitation - dettes d'exploitation",
          "Quand les clients paient tard, le BFE monte",
          "Quand les fournisseurs accordent du délai, le BFE baisse",
        ],
      },
    ],
    formulas: [
      "CE = Immobilisations nettes + BFE",
      "Créances clients = CA × (1 + TVA) × délai / 365",
      "Dettes fournisseurs = Achats × (1 + TVA) × délai / 365",
      "Stock = coût annuel × délai / 365",
    ],
    practice: {
      title: "Exercice guidé: calculer un BFE",
      scenario:
        "Une entreprise réalise 1 200 000 € de chiffre d'affaires HT. Le délai client est de 45 jours. Les achats consommés sont de 480 000 € HT avec 30 jours de délai fournisseur. Le stock moyen représente 20 jours d'achats. TVA: 20%.",
      steps: [
        {
          id: "receivables",
          label: "Créances clients",
          type: "number",
          unit: "€",
          answer: 177534.25,
          tolerance: 2,
          hint: "Formule: CA × (1 + TVA) × délai / 365",
        },
        {
          id: "inventory",
          label: "Stock moyen",
          type: "number",
          unit: "€",
          answer: 26301.37,
          tolerance: 2,
          hint: "Formule: achats consommés × délai / 365",
        },
        {
          id: "payables",
          label: "Dettes fournisseurs",
          type: "number",
          unit: "€",
          answer: 47342.47,
          tolerance: 2,
          hint: "Pense à ajouter la TVA pour le fournisseur",
        },
        {
          id: "bfe-final",
          label: "BFE total",
          type: "number",
          unit: "€",
          answer: 156493.15,
          tolerance: 2,
          hint: "BFE = stock + créances - dettes",
        },
      ],
      correction: [
        "Créances clients = 1 200 000 × 1,20 × 45 / 365 = 177 534,25 €",
        "Stock = 480 000 × 20 / 365 = 26 301,37 €",
        "Dettes fournisseurs = 480 000 × 1,20 × 30 / 365 = 47 342,47 €",
        "BFE = 26 301,37 + 177 534,25 - 47 342,47 = 156 493,15 €",
      ],
    },
  },
  {
    id: "rce",
    order: 2,
    title: "RCE et leviers",
    duration: "18 min",
    difficulty: "Base",
    summary: "Voir comment marge et rotation travaillent ensemble.",
    skills: ["rce", "marge", "rotation"],
    lessons: [
      {
        title: "Idée clé",
        body:
          "La rentabilité des capitaux engagés mesure ce que rapporte l'activité par rapport à l'argent mobilisé. Une marge élevée ne suffit pas si le capital tourne mal.",
      },
      {
        title: "Décomposition utile",
        bullets: [
          "RCE = REX / CE",
          "RCE = (REX / CA) × (CA / CE)",
          "Marge = ce que l'activité garde sur ses ventes",
          "Rotation = la vitesse à laquelle les capitaux tournent",
        ],
      },
    ],
    formulas: [
      "RCE = REX / CE",
      "Taux de marge = REX / CA",
      "Rotation = CA / CE",
      "RCE = Taux de marge × Rotation",
    ],
    practice: {
      title: "Exercice guidé: décomposer la RCE",
      scenario:
        "Une entreprise réalise un CA de 2 500 000 €, un REX de 275 000 € et mobilise 1 100 000 € de capitaux engagés.",
      steps: [
        {
          id: "margin-rate",
          label: "Taux de marge opérationnelle",
          type: "percent",
          answer: 11,
          tolerance: 0.2,
          hint: "REX / CA",
        },
        {
          id: "rotation-rate",
          label: "Rotation du capital",
          type: "number",
          answer: 2.27,
          tolerance: 0.03,
          hint: "CA / CE",
        },
        {
          id: "rce-rate",
          label: "RCE",
          type: "percent",
          answer: 25,
          tolerance: 0.3,
          hint: "REX / CE ou marge × rotation",
        },
      ],
      correction: [
        "Marge = 275 000 / 2 500 000 = 11 %",
        "Rotation = 2 500 000 / 1 100 000 = 2,27",
        "RCE = 275 000 / 1 100 000 = 25 %",
      ],
    },
  },
  {
    id: "rfp-cva",
    order: 3,
    title: "Valeur créée",
    duration: "24 min",
    difficulty: "Intermédiaire",
    summary: "Comparer ce que rapporte le projet à ce que coûte son financement.",
    skills: ["rfp", "cva", "cmpr", "nopat"],
    lessons: [
      {
        title: "En langage normal",
        body:
          "Créer de la valeur, ce n'est pas juste faire du résultat. Il faut que le résultat après impôt couvre aussi le coût du capital utilisé.",
      },
      {
        title: "Structure de calcul",
        bullets: [
          "NOPAT = REX × (1 - IS)",
          "Charge en capital = CMPR × CE",
          "Création de valeur = NOPAT - charge en capital",
          "Si le résultat couvre le coût du capital, on crée de la valeur",
        ],
      },
    ],
    formulas: [
      "NOPAT = REX × (1 - IS)",
      "Charge en capital = CMPR × CE",
      "CVA = NOPAT - charge en capital",
      "RCE après impôt = NOPAT / CE",
    ],
    practice: {
      title: "Exercice guidé: vérifier la création de valeur",
      scenario:
        "Un projet dégage 320 000 € de REX. Le taux d'IS est de 30 %. Les capitaux engagés s'élèvent à 1 800 000 € et le CMPR est de 9 %.",
      steps: [
        {
          id: "nopat",
          label: "NOPAT",
          type: "number",
          unit: "€",
          answer: 224000,
          tolerance: 1,
          hint: "REX × (1 - IS)",
        },
        {
          id: "capital-charge",
          label: "Charge en capital",
          type: "number",
          unit: "€",
          answer: 162000,
          tolerance: 1,
          hint: "CMPR × CE",
        },
        {
          id: "value-created",
          label: "Création de valeur",
          type: "number",
          unit: "€",
          answer: 62000,
          tolerance: 1,
          hint: "NOPAT - charge en capital",
        },
      ],
      correction: [
        "NOPAT = 320 000 × (1 - 30 %) = 224 000 €",
        "Charge en capital = 1 800 000 × 9 % = 162 000 €",
        "Valeur créée = 224 000 - 162 000 = 62 000 €",
      ],
    },
  },
  {
    id: "risk-cash",
    order: 4,
    title: "Risque et cash flow",
    duration: "25 min",
    difficulty: "Intermédiaire",
    summary: "Comprendre pourquoi croissance et cash ne montent pas toujours ensemble.",
    skills: ["risk", "break-even", "fcf", "cash"],
    lessons: [
      {
        title: "Message important",
        body:
          "Une activité peut être rentable sur le papier mais manquer de cash si elle grossit trop vite ou si son BFE explose. C'est pour ça qu'on relie résultat, BFE et investissements.",
      },
      {
        title: "À connaître",
        bullets: [
          "Cash opérationnel = NOPAT + dotations - variation BFE",
          "FCF = cash opérationnel - investissements nets",
          "Le point mort est le niveau où le résultat est nul",
          "Des charges fixes lourdes rendent l'activité plus risquée",
        ],
      },
    ],
    formulas: [
      "Seuil de rentabilité = charges fixes / taux de MSCV",
      "Cash opérationnel = NOPAT + DotAm - Var(BFE)",
      "FCF = NOPAT + DotAm - Var(BFE) - Investissements nets",
    ],
    practice: {
      title: "Exercice guidé: remonter au free cash flow",
      scenario:
        "Une activité génère un NOPAT de 180 000 €, des dotations aux amortissements de 45 000 €, une hausse du BFE de 38 000 € et des investissements nets de 90 000 €.",
      steps: [
        {
          id: "op-cash",
          label: "Cash opérationnel",
          type: "number",
          unit: "€",
          answer: 187000,
          tolerance: 1,
          hint: "NOPAT + DotAm - Var(BFE)",
        },
        {
          id: "fcf",
          label: "Free cash flow",
          type: "number",
          unit: "€",
          answer: 97000,
          tolerance: 1,
          hint: "Cash opérationnel - investissements nets",
        },
      ],
      correction: [
        "Cash opérationnel = 180 000 + 45 000 - 38 000 = 187 000 €",
        "Free cash flow = 187 000 - 90 000 = 97 000 €",
      ],
    },
  },
  {
    id: "investment",
    order: 5,
    title: "VAN, TRI, payback",
    duration: "26 min",
    difficulty: "Avancé",
    summary: "Décider si un projet mérite d'être lancé sur toute sa durée de vie.",
    skills: ["van", "tri", "payback", "actualisation"],
    lessons: [
      {
        title: "Vision manager",
        body:
          "Un projet peut sembler séduisant en valeur brute mais être mauvais une fois les flux actualisés. La VAN reste le critère le plus complet pour la décision.",
      },
      {
        title: "Repères",
        bullets: [
          "VAN > 0 = projet créateur de valeur",
          "TRI > CMPR = projet acceptable",
          "Le payback est utile mais incomplet",
          "L'actualisation reflète le temps et le risque",
        ],
      },
    ],
    formulas: [
      "VA = VF / (1 + r)^n",
      "VAN = somme des flux actualisés - investissement initial",
      "Projet acceptable si TRI > CMPR",
    ],
    practice: {
      title: "Exercice guidé: actualiser un projet",
      scenario:
        "Un projet demande 100 000 € aujourd'hui et rapporte 30 000 € dans 1 an, 40 000 € dans 2 ans et 50 000 € dans 3 ans. Le taux d'actualisation est de 8 %.",
      steps: [
        {
          id: "pv1",
          label: "Valeur actuelle du flux année 1",
          type: "number",
          unit: "€",
          answer: 27777.78,
          tolerance: 2,
          hint: "30 000 / 1,08",
        },
        {
          id: "pv-total",
          label: "Somme des flux actualisés",
          type: "number",
          unit: "€",
          answer: 101435.19,
          tolerance: 3,
          hint: "Actualise chaque flux puis additionne",
        },
        {
          id: "npv",
          label: "VAN",
          type: "number",
          unit: "€",
          answer: 1435.19,
          tolerance: 3,
          hint: "Somme actualisée - investissement initial",
        },
      ],
      correction: [
        "VA1 = 30 000 / 1,08 = 27 777,78 €",
        "VA2 = 40 000 / 1,08² = 34 293,55 €",
        "VA3 = 50 000 / 1,08³ = 39 363,86 €",
        "Somme actualisée = 101 435,19 €",
        "VAN = 101 435,19 - 100 000 = 1 435,19 €",
      ],
    },
  },
];

const caseStudies = [
  {
    id: "case-immo",
    title: "Cas immobilier",
    focus: ["ce", "rce", "rotation"],
    prompt:
      "Tu achètes un studio de 100 100 €. Il se loue 400 € par mois et ses charges sont de 50 € par mois. Pose la logique de marge, rotation et RCE avant de calculer.",
    plan: ["Trouve le CA annuel", "Trouve le REX annuel", "Calcule la rotation", "Conclue sur la RCE"],
  },
  {
    id: "case-hermes",
    title: "Cas Hermès",
    focus: ["rce", "marge", "rotation"],
    prompt:
      "Compare deux années et explique si l'évolution de la RCE vient surtout de la marge opérationnelle ou de la rotation du capital.",
    plan: ["Calcule la marge", "Calcule la rotation", "Compare les deux effets", "Rédige une conclusion simple"],
  },
  {
    id: "case-client",
    title: "Arbitrage client",
    focus: ["bfe", "cva", "cmpr"],
    prompt:
      "Un client demande 30 jours de délai en plus contre une hausse de prix. Vérifie si le supplément de marge couvre aussi le coût du capital immobilisé en plus.",
    plan: ["Impact sur CA et marge", "Impact sur créances clients", "Impact sur CE", "Impact sur valeur créée"],
  },
  {
    id: "case-bfe-cash",
    title: "BFE et trésorerie",
    focus: ["bfe", "cash", "fcf"],
    prompt:
      "À partir d'un compte de résultat et de délais d'exploitation, calcule d'abord le BFE, puis le cash opérationnel, puis le free cash flow.",
    plan: ["Construis le BFE", "Passe au cash opérationnel", "Retire les investissements", "Explique la logique"],
  },
];

const formulaSheets = [
  {
    id: "sheet-core",
    title: "Fiche 1 - CE / BFE / RCE",
    description: "Les bases qui reviennent presque partout.",
    lines: [
      "# Fiche 1 - CE / BFE / RCE",
      "",
      "CE = Immobilisations nettes + BFE",
      "BFE = stocks + créances - dettes d'exploitation",
      "RCE = REX / CE",
      "Taux de marge = REX / CA",
      "Rotation = CA / CE",
      "RCE = Taux de marge × Rotation",
    ],
  },
  {
    id: "sheet-value",
    title: "Fiche 2 - NOPAT / valeur / cash",
    description: "Les formules qui relient performance, coût du capital et trésorerie.",
    lines: [
      "# Fiche 2 - NOPAT / valeur / cash",
      "",
      "NOPAT = REX × (1 - IS)",
      "Charge en capital = CMPR × CE",
      "Création de valeur = NOPAT - charge en capital",
      "Cash opérationnel = NOPAT + DotAm - Var(BFE)",
      "FCF = cash opérationnel - investissements nets",
    ],
  },
  {
    id: "sheet-invest",
    title: "Fiche 3 - VAN / TRI / actualisation",
    description: "Le pense-bête de la décision d'investissement.",
    lines: [
      "# Fiche 3 - VAN / TRI / actualisation",
      "",
      "VA = VF / (1 + r)^n",
      "VAN = somme des flux actualisés - investissement initial",
      "TRI = taux qui annule la VAN",
      "Projet acceptable si VAN > 0 et TRI > CMPR",
    ],
  },
];

const skillLabels = {
  ce: "Capitaux engagés",
  bfe: "BFE",
  bilan: "Bilan financier",
  rce: "RCE",
  marge: "Marge",
  rotation: "Rotation",
  rfp: "RFP",
  cva: "Création de valeur",
  cmpr: "CMPR",
  nopat: "NOPAT",
  risk: "Risque",
  "break-even": "Point mort",
  fcf: "Free cash flow",
  cash: "Cash flow",
  van: "VAN",
  tri: "TRI",
  payback: "Payback",
  actualisation: "Actualisation",
};

const defaultState = {
  learnerName: "Étudiant",
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  completedLessons: [],
  masteredSkills: {},
  examHistory: [],
  selectedModuleId: modules[0].id,
  solvedExercises: {},
};

const elements = {
  learnerName: document.querySelector("#learner-name"),
  streakValue: document.querySelector("#streak-value"),
  xpValue: document.querySelector("#xp-value"),
  lessonCount: document.querySelector("#lesson-count"),
  examScore: document.querySelector("#exam-score"),
  levelLabel: document.querySelector("#level-label"),
  levelProgress: document.querySelector("#level-progress"),
  weaknessList: document.querySelector("#weakness-list"),
  pathMap: document.querySelector("#path-map"),
  contentPanel: document.querySelector("#content-panel"),
  downloadPanel: document.querySelector("#download-panel"),
  downloadShortcuts: document.querySelector("#download-shortcuts"),
  examPanel: document.querySelector("#exam-panel"),
  currentFocus: document.querySelector("#current-focus"),
  lastActivity: document.querySelector("#last-activity"),
  recommendationLabel: document.querySelector("#recommendation-label"),
};

let state = loadState();

markDailyVisit();
render();
bindGlobalActions();

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(defaultState);
  try {
    return { ...structuredClone(defaultState), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function markDailyVisit() {
  const today = new Date().toISOString().slice(0, 10);
  const previous = state.lastActiveDate;
  if (!previous) {
    state.streak = 1;
  } else {
    const diffDays = Math.round(
      (new Date(today).getTime() - new Date(previous).getTime()) / 86400000,
    );
    if (diffDays === 1) state.streak += 1;
    if (diffDays > 1) state.streak = 1;
  }
  state.lastActiveDate = today;
  saveState();
}

function bindGlobalActions() {
  document.querySelector("#continue-btn").addEventListener("click", () => {
    state.selectedModuleId = getNextModule().id;
    saveState();
    render();
  });

  document.querySelector("#focus-btn").addEventListener("click", renderAdaptiveExercise);
  document.querySelector("#generate-exercise-btn").addEventListener("click", renderAdaptiveExercise);
  document.querySelector("#exam-btn").addEventListener("click", renderMockExam);

  document.querySelector("#rename-btn").addEventListener("click", () => {
    const value = window.prompt("Ton prénom ou pseudo ?", state.learnerName);
    if (!value) return;
    state.learnerName = value.trim() || state.learnerName;
    saveState();
    renderHeader();
  });
}

function render() {
  renderHeader();
  renderWeaknesses();
  renderPath();
  renderSelectedModule();
  renderDownloads();
  renderShortcuts();
  renderExamSummary();
}

function renderHeader() {
  elements.learnerName.textContent = state.learnerName;
  elements.streakValue.textContent = `${state.streak} jour${state.streak > 1 ? "s" : ""}`;
  elements.xpValue.textContent = state.xp;
  elements.lessonCount.textContent = `${state.completedLessons.length}/${modules.length}`;
  elements.examScore.textContent = state.examHistory.at(-1)?.score
    ? `${state.examHistory.at(-1).score}%`
    : "-";

  const level = getLevel();
  elements.levelLabel.textContent = level.label;
  elements.levelProgress.style.width = `${level.progress}%`;
  elements.currentFocus.textContent = getNextModule().title;
  elements.lastActivity.textContent = formatDate(state.lastActiveDate);
  elements.recommendationLabel.textContent = getWeakestSkillSummary();
}

function renderWeaknesses() {
  const weaknesses = getWeakSkills(4);
  elements.weaknessList.innerHTML = "";
  if (!weaknesses.length) {
    elements.weaknessList.innerHTML =
      '<div class="empty-state">Les lacunes apparaîtront au fur et à mesure des exercices corrigés.</div>';
    return;
  }

  weaknesses.forEach(([skill, value]) => {
    const item = document.createElement("div");
    item.className = "weakness-item";
    item.innerHTML = `
      <div class="module-meta">
        <strong>${skillLabels[skill] || skill}</strong>
        <span>${value}/100</span>
      </div>
      <div class="mini-meter"><span style="width:${value}%;"></span></div>
      <p>On te proposera davantage d'exercices guidés sur ce thème.</p>
    `;
    elements.weaknessList.appendChild(item);
  });
}

function renderPath() {
  elements.pathMap.innerHTML = "";

  modules.forEach((module, index) => {
    const isComplete = state.completedLessons.includes(module.id);
    const previousComplete = index === 0 || state.completedLessons.includes(modules[index - 1].id);
    const isLocked = !previousComplete && !isComplete;
    const isActive = state.selectedModuleId === module.id;

    const node = document.createElement("button");
    node.type = "button";
    node.className = `path-node ${isComplete ? "is-complete" : ""} ${isLocked ? "is-locked" : ""} ${isActive ? "is-active" : ""}`;
    node.dataset.step = String(module.order);
    node.disabled = isLocked;
    node.innerHTML = `
      <div class="node-title">
        <strong>${module.title}</strong>
        <span class="tag">${isComplete ? "Validé" : module.difficulty}</span>
      </div>
      <p>${module.summary}</p>
      <div class="node-skills">
        ${module.skills.map((skill) => `<span class="pill">${skillLabels[skill] || skill}</span>`).join("")}
      </div>
    `;
    node.addEventListener("click", () => {
      state.selectedModuleId = module.id;
      saveState();
      renderSelectedModule();
      renderPath();
    });
    elements.pathMap.appendChild(node);
  });
}

function renderSelectedModule() {
  const module = getSelectedModule();
  const solved = state.solvedExercises[module.id];
  const completed = state.completedLessons.includes(module.id);

  elements.contentPanel.innerHTML = `
    <article class="lesson-card">
      <div class="module-banner">
        <div>
          <p class="eyebrow">Module ${module.order}</p>
          <h2>${module.title}</h2>
          <p class="module-summary">${module.summary}</p>
        </div>
        <div class="module-badge-stack">
          <span class="tag">${module.duration}</span>
          <span class="tag">${completed ? "Parcours débloqué" : "À valider"}</span>
        </div>
      </div>

      <div class="lesson-tags">
        ${module.skills.map((skill) => `<span class="pill">${skillLabels[skill] || skill}</span>`).join("")}
      </div>

      <div class="lesson-sections">
        ${module.lessons
          .map(
            (lesson) => `
              <section class="lesson-panel">
                <h3>${lesson.title}</h3>
                ${lesson.body ? `<p style="margin-top: 8px;">${lesson.body}</p>` : ""}
                ${lesson.bullets ? `<ul>${lesson.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}
              </section>
            `,
          )
          .join("")}
      </div>

      <section class="lesson-panel formula-panel">
        <div class="section-head">
          <h3>Formules à connaître</h3>
          <button type="button" class="secondary-btn" id="download-module-sheet">Télécharger la fiche</button>
        </div>
        <div class="formula-strip">
          ${module.formulas.map((formula) => `<span class="formula-chip">${formula}</span>`).join("")}
        </div>
      </section>

      <section class="lesson-panel practice-panel">
        <div class="section-head">
          <div>
            <h3>${module.practice.title}</h3>
            <p style="margin-top: 6px;">Un vrai exercice guidé avec correction pas à pas.</p>
          </div>
          <span class="tag">${solved ? "Dernier score: " + solved.score + "%" : "Nouveau"}</span>
        </div>
        <div class="case-box">
          <strong>Mise en situation</strong>
          <p style="margin-top: 8px;">${module.practice.scenario}</p>
        </div>
        <div class="step-grid">
          ${module.practice.steps
            .map(
              (step) => `
                <label class="input-card">
                  <span>${step.label}</span>
                  <small>${step.hint}</small>
                  <div class="input-row">
                    <input type="number" step="any" data-step-id="${step.id}" placeholder="Ta réponse" />
                    ${step.unit ? `<span class="input-unit">${step.unit}</span>` : ""}
                  </div>
                </label>
              `,
            )
            .join("")}
        </div>
        <div class="hero-actions practice-actions">
          <button type="button" id="check-practice-btn" class="primary-btn">Corriger l'exercice</button>
          <button type="button" id="show-correction-btn" class="secondary-btn">Voir la méthode</button>
        </div>
        <div id="practice-feedback"></div>
        <div id="practice-correction" class="correction-list is-hidden">
          ${module.practice.correction.map((line) => `<div class="correction-line">${line}</div>`).join("")}
        </div>
      </section>
    </article>
  `;

  document.querySelector("#download-module-sheet").addEventListener("click", () => {
    downloadTextFile(`${slugify(module.title)}.md`, buildModuleSheet(module));
  });

  document.querySelector("#show-correction-btn").addEventListener("click", () => {
    document.querySelector("#practice-correction").classList.toggle("is-hidden");
  });

  document.querySelector("#check-practice-btn").addEventListener("click", () => {
    checkPractice(module);
  });
}

function checkPractice(module) {
  const answers = module.practice.steps.map((step) => {
    const input = document.querySelector(`[data-step-id="${step.id}"]`);
    return Number(input.value);
  });

  const result = module.practice.steps.map((step, index) => {
    const value = answers[index];
    const delta = Math.abs(value - step.answer);
    const valid = Number.isFinite(value) && delta <= step.tolerance;
    return { step, value, valid };
  });

  const goodCount = result.filter((item) => item.valid).length;
  const score = Math.round((goodCount / result.length) * 100);

  const feedbackHtml = result
    .map(
      ({ step, valid }) => `
        <div class="feedback-row ${valid ? "ok" : "ko"}">
          <strong>${step.label}</strong>
          <span>${valid ? "Correct" : "À revoir"}</span>
        </div>
      `,
    )
    .join("");

  document.querySelector("#practice-feedback").innerHTML = `
    <div class="result-box ${score >= 70 ? "success" : "danger"}">
      <strong>Score: ${score}%</strong>
      <p style="margin-top: 8px;">${score >= 70 ? "Bonne base, le module est validé." : "On n'y est pas encore, mais la correction juste dessous va vraiment t'aider."}</p>
      <div class="feedback-list">${feedbackHtml}</div>
    </div>
  `;

  document.querySelector("#practice-correction").classList.remove("is-hidden");
  state.solvedExercises[module.id] = { score, date: new Date().toISOString() };

  if (score >= 70 && !state.completedLessons.includes(module.id)) {
    state.completedLessons.push(module.id);
    state.xp += 140;
  } else {
    state.xp += score >= 70 ? 40 : 18;
  }

  updateSkills(module.skills, score >= 70 ? 12 : -7);
  saveState();
  renderHeader();
  renderWeaknesses();
  renderPath();
}

function renderAdaptiveExercise() {
  const recommended = getAdaptiveCase();
  const targets = recommended.focus;

  elements.contentPanel.innerHTML = `
    <article class="recommendation-card lesson-card">
      <div class="module-banner">
        <div>
          <p class="eyebrow">Révision ciblée</p>
          <h2>${recommended.title}</h2>
          <p class="module-summary">${recommended.prompt}</p>
        </div>
        <span class="tag">Selon tes lacunes</span>
      </div>

      <div class="lesson-tags">
        ${targets.map((skill) => `<span class="pill">${skillLabels[skill] || skill}</span>`).join("")}
      </div>

      <section class="lesson-panel">
        <h3>Plan de résolution</h3>
        <div class="roadmap-list">
          ${recommended.plan.map((item, index) => `<div class="roadmap-step"><span>${index + 1}</span><p>${item}</p></div>`).join("")}
        </div>
      </section>

      <section class="lesson-panel">
        <h3>Auto-évaluation intelligente</h3>
        <p style="margin-top: 8px;">Après l'avoir fait sur papier, dis-moi honnêtement où tu en es.</p>
        <div class="hero-actions practice-actions">
          <button type="button" id="adaptive-mastered" class="primary-btn">J'ai réussi proprement</button>
          <button type="button" id="adaptive-half" class="secondary-btn">J'ai compris mais je bloque encore</button>
          <button type="button" id="adaptive-miss" class="secondary-btn">Je suis perdu</button>
        </div>
      </section>
    </article>
  `;

  document.querySelector("#adaptive-mastered").addEventListener("click", () => {
    updateSkills(targets, 12);
    state.xp += 70;
    saveState();
    render();
  });

  document.querySelector("#adaptive-half").addEventListener("click", () => {
    updateSkills(targets, 4);
    state.xp += 35;
    saveState();
    render();
  });

  document.querySelector("#adaptive-miss").addEventListener("click", () => {
    updateSkills(targets, -8);
    state.xp += 12;
    saveState();
    render();
  });
}

function renderDownloads() {
  elements.downloadPanel.innerHTML = formulaSheets
    .map(
      (sheet) => `
        <div class="download-item">
          <div class="download-row">
            <div>
              <strong>${sheet.title}</strong>
              <p>${sheet.description}</p>
            </div>
            <button type="button" class="download-btn" data-download-id="${sheet.id}">Télécharger</button>
          </div>
        </div>
      `,
    )
    .join("");

  elements.downloadPanel.querySelectorAll("[data-download-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const sheet = formulaSheets.find((item) => item.id === button.dataset.downloadId);
      if (!sheet) return;
      downloadTextFile(`${sheet.id}.md`, sheet.lines.join("\n"));
    });
  });
}

function renderShortcuts() {
  elements.downloadShortcuts.innerHTML = formulaSheets
    .slice(0, 2)
    .map(
      (sheet) => `
        <button type="button" class="download-item shortcut-card" data-shortcut-id="${sheet.id}">
          <strong>${sheet.title}</strong>
          <p>${sheet.description}</p>
        </button>
      `,
    )
    .join("");

  elements.downloadShortcuts.querySelectorAll("[data-shortcut-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const sheet = formulaSheets.find((item) => item.id === button.dataset.shortcutId);
      if (!sheet) return;
      downloadTextFile(`${sheet.id}.md`, sheet.lines.join("\n"));
    });
  });
}

function renderExamSummary() {
  const last = state.examHistory.at(-1);
  if (!last) {
    elements.examPanel.innerHTML =
      '<div class="empty-state">Lance un examen blanc pour avoir une synthèse de niveau et des recommandations.</div>';
    return;
  }

  elements.examPanel.innerHTML = `
    <div class="exam-card">
      <div class="exam-head">
        <strong>Dernier examen</strong>
        <span class="tag">${last.score}%</span>
      </div>
      <p style="margin-top: 10px;">${last.summary}</p>
      <p style="margin-top: 8px;">Compétences visées: ${last.skills.map((skill) => skillLabels[skill] || skill).join(", ")}</p>
    </div>
  `;
}

function renderMockExam() {
  const pickedModules = [...modules]
    .sort((a, b) => getModuleWeaknessScore(b) - getModuleWeaknessScore(a))
    .slice(0, 3);

  elements.examPanel.innerHTML = `
    <div class="exam-card">
      <div class="exam-head">
        <strong>Examen blanc adaptatif</strong>
        <span class="tag">3 mini-cas</span>
      </div>
      <p style="margin-top: 10px;">Cette fois, pas juste de l'auto-estimation: tu coches la meilleure logique de résolution.</p>
      <div class="exam-stack">
        ${pickedModules
          .map(
            (module, index) => `
              <div class="exam-question">
                <strong>Cas ${index + 1} - ${module.title}</strong>
                <p style="margin-top: 8px;">${buildOpenQuestion(module)}</p>
                <div class="exam-options">
                  ${buildExamOptions(module)}
                </div>
              </div>
            `,
          )
          .join("")}
      </div>
      <div class="hero-actions practice-actions" style="margin-top: 16px;">
        <button type="button" id="submit-exam" class="primary-btn">Corriger l'examen</button>
      </div>
      <div id="exam-feedback"></div>
    </div>
  `;

  document.querySelector("#submit-exam").addEventListener("click", () => {
    const results = pickedModules.map((module) => {
      const checked = document.querySelector(`input[name="exam-${module.id}"]:checked`);
      const selected = checked ? Number(checked.value) : -1;
      return { module, selected, valid: selected === 0 };
    });

    const goodCount = results.filter((item) => item.valid).length;
    const score = Math.round((goodCount / results.length) * 100);

    results.forEach(({ module, valid }) => updateSkills(module.skills, valid ? 8 : -6));
    state.examHistory.push({
      date: new Date().toISOString(),
      score,
      summary:
        score >= 67
          ? "La logique globale est bonne. Travaille maintenant la vitesse et les automatismes."
          : "La méthode est encore fragile. Reviens sur les exercices guidés avant de refaire un examen.",
      skills: [...new Set(results.flatMap((item) => item.module.skills))],
    });
    state.xp += 90;
    saveState();

    document.querySelector("#exam-feedback").innerHTML = `
      <div class="result-box ${score >= 67 ? "success" : "danger"}" style="margin-top: 16px;">
        <strong>Score examen: ${score}%</strong>
        <p style="margin-top: 8px;">${state.examHistory.at(-1).summary}</p>
      </div>
    `;

    renderHeader();
    renderWeaknesses();
  });
}

function buildExamOptions(module) {
  const map = {
    "ce-bfe": [
      "Je pars des flux annuels et des délais pour calculer chaque poste du BFE",
      "Je commence par le résultat financier car il impacte le BFE",
      "Je regarde uniquement les capitaux propres",
    ],
    rce: [
      "Je décompose la RCE en marge et rotation pour comprendre d'où vient l'écart",
      "Je regarde seulement le chiffre d'affaires",
      "Je compare directement les dividendes",
    ],
    "rfp-cva": [
      "Je compare le NOPAT à la charge en capital pour juger la valeur créée",
      "Je regarde seulement la marge brute",
      "Je regarde seulement le cash en banque",
    ],
    "risk-cash": [
      "Je relie NOPAT, variation du BFE et investissements pour comprendre le cash",
      "Je me limite au résultat net",
      "Je retire uniquement les amortissements",
    ],
    investment: [
      "J'actualise les flux avec le CMPR puis je calcule la VAN",
      "Je compare seulement le flux final au coût initial",
      "Je regarde uniquement le payback",
    ],
  };

  return (map[module.id] || []).map((label, index) => `
    <label class="radio-option">
      <input type="radio" name="exam-${module.id}" value="${index}" />
      <span>${label}</span>
    </label>
  `).join("");
}

function getSelectedModule() {
  return modules.find((module) => module.id === state.selectedModuleId) || modules[0];
}

function getLevel() {
  if (state.xp < 180) return { label: "Explorateur", progress: (state.xp / 180) * 100 };
  if (state.xp < 420) return { label: "Analyste", progress: ((state.xp - 180) / 240) * 100 };
  if (state.xp < 760) return { label: "Stratège", progress: ((state.xp - 420) / 340) * 100 };
  return { label: "Pilote finance", progress: 100 };
}

function getNextModule() {
  return modules.find((module) => !state.completedLessons.includes(module.id)) || modules.at(-1);
}

function getWeakSkills(limit = 4) {
  const allSkills = [...new Set(modules.flatMap((module) => module.skills))];
  return allSkills
    .map((skill) => [skill, state.masteredSkills[skill] ?? 42])
    .sort((a, b) => a[1] - b[1])
    .slice(0, limit);
}

function getWeakestSkillSummary() {
  const [skill] = getWeakSkills(1)[0] || [];
  if (!skill) return "Continue le parcours pour affiner le diagnostic.";
  return `Priorité du moment: ${skillLabels[skill] || skill}`;
}

function getAdaptiveCase() {
  const weakSkill = getWeakSkills(1)[0]?.[0];
  return caseStudies.find((item) => item.focus.includes(weakSkill)) || caseStudies[0];
}

function getModuleWeaknessScore(module) {
  return module.skills.reduce((sum, skill) => sum + (100 - (state.masteredSkills[skill] ?? 42)), 0);
}

function buildOpenQuestion(module) {
  const prompts = {
    "ce-bfe": "Quelle est la bonne première logique pour calculer un BFE à partir d'un énoncé ?",
    rce: "Comment expliquer un écart de rentabilité économique entre deux activités ?",
    "rfp-cva": "Comment savoir si une décision crée vraiment de la valeur ?",
    "risk-cash": "Comment relier résultat, BFE et cash ?",
    investment: "Quelle est la meilleure logique pour décider d'un investissement ?",
  };
  return prompts[module.id] || module.summary;
}

function updateSkills(skills, delta) {
  skills.forEach((skill) => {
    const current = state.masteredSkills[skill] ?? 42;
    state.masteredSkills[skill] = clamp(current + delta, 5, 100);
  });
}

function buildModuleSheet(module) {
  return [
    `# ${module.title}`,
    "",
    module.summary,
    "",
    "## Formules",
    ...module.formulas.map((formula) => `- ${formula}`),
    "",
    "## Idées à retenir",
    ...module.lessons.flatMap((lesson) =>
      lesson.bullets ? lesson.bullets.map((bullet) => `- ${bullet}`) : [`- ${lesson.title}: ${lesson.body}`],
    ),
    "",
    "## Exercice type",
    module.practice.scenario,
    ...module.practice.correction.map((line) => `- ${line}`),
  ].join("\n");
}

function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function formatDate(value) {
  if (!value) return "Aucune activité";
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(value));
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
