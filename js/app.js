(function () {
  const STORAGE_KEY = "fitlab_natalia_newton_v1";
  const data = window.FITLAB_DATA;

  let state = loadState();
  let timerInterval = null;
  let timerSeconds = 0;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      activePhase: "base",
      activeWorkout: "A",
      logs: {} // key: `${phase}_${code}_${setIdx}` -> { kg, reps, done }
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getSetsForItem(item, phase) {
    if (phase.deloadFactor) {
      return Math.max(2, Math.round(item.baseSets * phase.deloadFactor));
    }
    const bonus = (phase.bonusSets && phase.bonusSets[item.code]) || 0;
    return item.baseSets + bonus;
  }

  function getTotalWeeklySets(phase) {
    let ext = 0;
    let upperMin = 0;
    const upperCodes = new Set(["A3", "A4", "B3", "C3", "C4"]);
    Object.values(data.workouts).forEach(w => {
      w.items.forEach(item => {
        const s = getSetsForItem(item, phase);
        if (upperCodes.has(item.code)) upperMin += s;
        else ext += s;
      });
    });
    return { ext, upperMin, total: ext + upperMin };
  }

  // Preloader
  function initPreloader() {
    const pre = document.getElementById("preloader");
    if (!pre) return;
    setTimeout(() => {
      pre.classList.add("is-done");
    }, 1100);
  }

  // Render Phase Selector
  function renderPhases() {
    const pillsWrap = document.getElementById("phasePills");
    const phaseTitle = document.getElementById("phaseTitle");
    const phaseDesc = document.getElementById("phaseDesc");
    const phase = data.phases.find(p => p.id === state.activePhase) || data.phases[0];
    const totals = getTotalWeeklySets(phase);

    phaseTitle.textContent = `${phase.title} · ${totals.total} séries/sem (${totals.ext} extensão + ${totals.upperMin} ventre alto/mínimo)`;
    phaseDesc.textContent = phase.desc;

    // Update top client stat card dynamically
    const statTotal = document.getElementById("statWeeklySets");
    const statBreakdown = document.getElementById("statWeeklyBreakdown");
    if (statTotal) statTotal.textContent = `${totals.total} SÉRIES`;
    if (statBreakdown) statBreakdown.textContent = `${totals.ext} extensão + ${totals.upperMin} ventre alto/mínimo`;

    pillsWrap.innerHTML = data.phases.map(p => `
      <button type="button" class="phase-pill ${p.id === state.activePhase ? "is-active" : ""}" data-phase="${p.id}">
        ${p.label}
      </button>
    `).join("");

    pillsWrap.querySelectorAll(".phase-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activePhase = btn.dataset.phase;
        saveState();
        renderPhases();
        renderWorkout();
      });
    });
  }

  // Render Session Tabs
  function renderSessionTabs() {
    const wrap = document.getElementById("sessionTabs");
    const keys = ["A", "B", "C", "ALL"];
    const labels = {
      A: "Treino A · Segunda",
      B: "Treino B · Quarta",
      C: "Treino C · Sexta",
      ALL: "Galeria 8 Exercícios"
    };

    wrap.innerHTML = keys.map(k => `
      <button type="button" class="session-tab ${state.activeWorkout === k ? "is-active" : ""}" data-workout="${k}">
        ${labels[k]}
      </button>
    `).join("");

    wrap.querySelectorAll(".session-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeWorkout = btn.dataset.workout;
        saveState();
        renderSessionTabs();
        renderWorkout();
      });
    });
  }

  // Render Workout List or All-8 Gallery
  function renderWorkout() {
    const summaryEl = document.getElementById("sessionSummary");
    const listEl = document.getElementById("exerciseList");
    const phase = data.phases.find(p => p.id === state.activePhase) || data.phases[0];

    if (state.activeWorkout === "ALL") {
      summaryEl.innerHTML = `
        <div>
          <h3 class="session-summary__title">BIBLIOTECA BIOMECÂNICA · 8 EXERCÍCIOS-CHAVE</h3>
          <p class="session-summary__desc">Cada exercício ocupa um vetor mecânico único (encurtamento, alongamento, diagonal proximal e estabilização frontal) sem redundância.</p>
        </div>
        <div></div>
        <div class="session-summary__stats">
          <div class="session-summary__metric"><strong>8</strong><span>Exercícios</span></div>
          <div class="session-summary__metric"><strong>100%</strong><span>Foco 3D</span></div>
        </div>
      `;
      const allEx = Object.values(data.exercises);
      listEl.innerHTML = allEx.map((ex, idx) => `
        <article class="exercise-card">
          <div class="exercise-card__media" data-open-modal="${ex.id}">
            <span class="exercise-card__order">0${idx + 1}</span>
            <img src="${ex.img}" alt="${ex.name}" loading="lazy">
            <span class="exercise-card__zoom">Ampliar guia técnico</span>
          </div>
          <div class="exercise-card__body">
            <div>
              <div class="exercise-card__tags">
                ${ex.tags.map(t => `<span class="tag ${t.type ? "tag--" + t.type : ""}">${t.label}</span>`).join("")}
              </div>
              <h3 class="exercise-card__name">${ex.name}</h3>
              <p class="exercise-card__en">${ex.en}</p>
            </div>
            <p class="exercise-card__cue">${ex.cue}</p>
            <div class="exercise-card__footer">
              <span class="exercise-card__ref">${ex.science}</span>
              <button type="button" class="text-action" data-open-modal="${ex.id}">Ver execução completa + erros →</button>
            </div>
          </div>
        </article>
      `).join("");
      bindModalTriggers(listEl);
      return;
    }

    const workout = data.workouts[state.activeWorkout];
    let totalSets = 0;
    let doneSets = 0;
    let totalVolumeKg = 0;

    workout.items.forEach(item => {
      const sets = getSetsForItem(item, phase);
      totalSets += sets;
      for (let i = 0; i < sets; i++) {
        const log = state.logs[`${phase.id}_${item.code}_${i}`];
        if (log && log.done) {
          doneSets++;
          const kg = parseFloat(log.kg) || 0;
          const reps = parseFloat(log.reps) || 0;
          totalVolumeKg += kg * reps;
        }
      }
    });

    const pct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;

    summaryEl.innerHTML = `
      <div>
        <h3 class="session-summary__title">${workout.name.toUpperCase()} — ${workout.short.toUpperCase()}</h3>
        <p class="session-summary__desc">${workout.subtitle}</p>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;font-size:0.82rem;">
          <span>Progresso de Natalia Newton (${phase.label})</span>
          <strong>${doneSets}/${totalSets} séries (${pct}%)</strong>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
      <div class="session-summary__stats">
        <div class="session-summary__metric"><strong>${totalSets}</strong><span>Séries totais</span></div>
        <div class="session-summary__metric"><strong>${totalVolumeKg > 0 ? Math.round(totalVolumeKg) + " kg" : workout.duration}</strong><span>${totalVolumeKg > 0 ? "Volume logado" : "Duração est."}</span></div>
      </div>
    `;

    listEl.innerHTML = workout.items.map(item => {
      const ex = data.exercises[item.exId];
      const sets = getSetsForItem(item, phase);
      const isBumped = sets > item.baseSets;

      let rowsHtml = "";
      for (let i = 0; i < sets; i++) {
        const key = `${phase.id}_${item.code}_${i}`;
        const log = state.logs[key] || { kg: "", reps: "", done: false };
        rowsHtml += `
          <div class="set-row ${log.done ? "is-done" : ""}" data-log-key="${key}">
            <span class="set-row__label">Série ${i + 1}${i === 3 ? " ★" : ""}</span>
            <label class="set-row__input-wrap">
              <input type="number" inputmode="decimal" step="0.5" min="0" class="set-row__input" data-field="kg" value="${log.kg}" placeholder="0">
              <span>kg</span>
            </label>
            <label class="set-row__input-wrap">
              <input type="number" inputmode="numeric" step="1" min="0" class="set-row__input" data-field="reps" value="${log.reps}" placeholder="${item.reps.split('/')[0]}">
              <span>reps</span>
            </label>
            <button type="button" class="set-row__check" data-toggle-done="${key}" data-rest="${item.restSec}" aria-label="Marcar série concluída">
              ${log.done ? "✓" : ""}
            </button>
          </div>
        `;
      }

      return `
        <article class="exercise-card">
          <div class="exercise-card__media" data-open-modal="${ex.id}">
            <span class="exercise-card__order">${item.code}</span>
            <img src="${ex.img}" alt="${ex.name}" loading="lazy">
            <span class="exercise-card__zoom">Guia técnico</span>
          </div>
          <div class="exercise-card__body">
            <div>
              <div class="exercise-card__top">
                <div>
                  <div class="exercise-card__tags">
                    ${ex.tags.map(t => `<span class="tag ${t.type ? "tag--" + t.type : ""}">${t.label}</span>`).join("")}
                    ${isBumped ? `<span class="tag tag--brand">+1 Série (Pico)</span>` : ""}
                  </div>
                  <h3 class="exercise-card__name">${ex.name}</h3>
                  <p class="exercise-card__en">${item.note}</p>
                </div>
                <div class="exercise-card__specs">
                  <div class="spec-item"><span>Séries</span><strong>${sets}x</strong></div>
                  <div class="spec-item"><span>Reps</span><strong>${item.reps}</strong></div>
                  <div class="spec-item"><span>RIR</span><strong>${phase.id === "deload" ? "3–4" : item.rir}</strong></div>
                  <div class="spec-item"><span>Cadência</span><strong>${item.tempo}</strong></div>
                  <div class="spec-item"><span>Descanso</span><strong>${item.rest}</strong></div>
                </div>
              </div>
            </div>

            <p class="exercise-card__cue">${ex.cue}</p>

            <div class="set-logger">${rowsHtml}</div>

            <div class="exercise-card__footer">
              <span class="exercise-card__ref"><strong>Base:</strong> ${ex.science.split(".")[0]}.</span>
              <button type="button" class="text-action" data-open-modal="${ex.id}">Execução detalhada e erros comuns →</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Bind logger events
    listEl.querySelectorAll(".set-row__input").forEach(input => {
      input.addEventListener("input", e => {
        const row = e.target.closest(".set-row");
        const key = row.dataset.logKey;
        const field = e.target.dataset.field;
        if (!state.logs[key]) state.logs[key] = { kg: "", reps: "", done: false };
        state.logs[key][field] = e.target.value;
        saveState();
      });
    });

    listEl.querySelectorAll("[data-toggle-done]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.toggleDone;
        const restSec = parseInt(btn.dataset.rest, 10) || 90;
        if (!state.logs[key]) state.logs[key] = { kg: "", reps: "", done: false };
        state.logs[key].done = !state.logs[key].done;
        saveState();
        if (state.logs[key].done) startTimer(restSec);
        renderWorkout();
      });
    });

    bindModalTriggers(listEl);
  }

  // Timer
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function startTimer(seconds) {
    clearInterval(timerInterval);
    timerSeconds = seconds;
    const display = document.getElementById("timerDisplay");
    const floatBar = document.getElementById("floatingTimer");
    const floatDisp = document.getElementById("floatingTimerDisplay");
    const formatted = formatTime(timerSeconds);
    if (display) display.textContent = formatted;
    if (floatDisp) floatDisp.textContent = formatted;
    if (floatBar) floatBar.classList.add("is-visible");

    timerInterval = setInterval(() => {
      timerSeconds--;
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        if (display) display.textContent = "PRONTO";
        if (floatDisp) floatDisp.textContent = "PRONTO";
        setTimeout(() => {
          if (timerSeconds <= 0 && floatBar) floatBar.classList.remove("is-visible");
        }, 4000);
        return;
      }
      const next = formatTime(timerSeconds);
      if (display) display.textContent = next;
      if (floatDisp) floatDisp.textContent = next;
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerInterval);
    timerSeconds = 0;
    const display = document.getElementById("timerDisplay");
    const floatBar = document.getElementById("floatingTimer");
    if (display) display.textContent = "00:00";
    if (floatBar) floatBar.classList.remove("is-visible");
  }

  function initTimerButtons() {
    document.querySelectorAll("[data-timer]").forEach(btn => {
      btn.addEventListener("click", () => {
        const val = parseInt(btn.dataset.timer, 10);
        if (val === 0) stopTimer();
        else startTimer(val);
      });
    });
    const floatStop = document.getElementById("floatingTimerStop");
    if (floatStop) floatStop.addEventListener("click", stopTimer);
  }

  function initMobileMenu() {
    const btn = document.getElementById("mobileMenuBtn");
    const closeBtn = document.getElementById("mobileMenuClose");
    const drawer = document.getElementById("mobileDrawer");
    if (!btn || !drawer) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      btn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }
    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      btn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    btn.addEventListener("click", () => {
      if (drawer.classList.contains("is-open")) closeDrawer();
      else openDrawer();
    });
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    drawer.addEventListener("click", e => {
      if (e.target === drawer) closeDrawer();
    });
    drawer.querySelectorAll("[data-drawer-link]").forEach(el => {
      el.addEventListener("click", closeDrawer);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
    });
  }

  // Modal
  function openModal(exId) {
    const ex = data.exercises[exId];
    if (!ex) return;
    const modal = document.getElementById("exerciseModal");
    document.getElementById("modalTitle").textContent = ex.name;
    document.getElementById("modalSubtitle").textContent = ex.en;
    document.getElementById("modalImg").src = ex.img;
    document.getElementById("modalImg").alt = ex.name;
    document.getElementById("modalSetup").textContent = ex.setup;
    document.getElementById("modalScience").textContent = ex.science;
    document.getElementById("modalExecution").innerHTML = ex.execution.map(s => `<li>${s}</li>`).join("");
    document.getElementById("modalMistakes").innerHTML = ex.mistakes.map(s => `<li>${s}</li>`).join("");
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = document.getElementById("exerciseModal");
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function bindModalTriggers(root) {
    root.querySelectorAll("[data-open-modal]").forEach(el => {
      el.addEventListener("click", () => openModal(el.dataset.openModal));
    });
  }

  // Showcase Tabs
  function initShowcaseTabs() {
    const tabs = document.querySelectorAll(".showcase-tab");
    const panels = document.querySelectorAll(".showcase-panel");
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("is-active"));
        panels.forEach(p => p.classList.remove("is-active"));
        tab.classList.add("is-active");
        const target = document.getElementById(`panel-${tab.dataset.tab}`);
        if (target) target.classList.add("is-active");
      });
    });
  }

  // Evidence Table
  function renderEvidence() {
    const tbody = document.getElementById("evidenceBody");
    if (!tbody) return;
    tbody.innerHTML = data.evidence.map(ev => `
      <tr>
        <td><strong>${ev.study}</strong></td>
        <td><span class="tag tag--bronze">${ev.origin}</span></td>
        <td>${ev.finding}</td>
        <td>${ev.role}</td>
      </tr>
    `).join("");
  }

  // FAQ Accordion
  function renderFaqs() {
    const wrap = document.getElementById("faqList");
    if (!wrap) return;
    wrap.innerHTML = data.faqs.map((f, i) => `
      <div class="faq-item ${i === 0 ? "is-open" : ""}">
        <button type="button" class="faq-item__btn" aria-expanded="${i === 0}">
          <span>${f.q}</span>
          <span class="faq-item__icon">+</span>
        </button>
        <div class="faq-item__body">${f.a}</div>
      </div>
    `).join("");

    wrap.querySelectorAll(".faq-item__btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  // Hero Quick Jump Pills
  function initQuickJump() {
    document.querySelectorAll("[data-jump-workout]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.preventDefault();
        state.activeWorkout = btn.dataset.jumpWorkout;
        saveState();
        renderSessionTabs();
        renderWorkout();
        document.getElementById("treinos").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // Export & Reset
  function initFooterTools() {
    const exportBtn = document.getElementById("btnExportLogs");
    const resetBtn = document.getElementById("btnResetLogs");
    const printBtn = document.getElementById("btnPrintPlan");

    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const payload = {
          cliente: data.client.name,
          exportadoEm: new Date().toISOString(),
          faseAtiva: state.activePhase,
          registros: state.logs
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "fitlab-natalia-newton-progresso.json";
        a.click();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Limpar todas as cargas e séries marcadas da Natalia Newton?")) {
          state.logs = {};
          saveState();
          renderWorkout();
        }
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  // Init
  document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    renderPhases();
    renderSessionTabs();
    renderWorkout();
    initTimerButtons();
    initShowcaseTabs();
    renderEvidence();
    renderFaqs();
    initQuickJump();
    initMobileMenu();
    initFooterTools();
    bindModalTriggers(document);

    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("exerciseModal").addEventListener("click", e => {
      if (e.target.id === "exerciseModal") closeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeModal();
    });
  });
})();
