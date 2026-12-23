/* =========================================================
   物理学II 後期テスト攻略サイト メイン制御 (app.js)
   - 安全なインライン $...$ / $$...$$ KaTeX レンダリング
   - 章カラー斜め見出し & 上部スティッキー・アニメーションシアター
   - ステップ解説モード / 数字チェンジ実戦ドリル（自動採点＋ミス診断）
   - 赤シート暗記（全体・ステップ個別）
   - 3段階理解度スタンプ & 苦手フィルタ学習マップ
   ========================================================= */
(function () {
  window.PhysicsApp = window.PhysicsApp || {};
  const App = window.PhysicsApp;
  const STORAGE_KEY = "physics2_prep_ratings_v2";
  const LEGACY_KEY = "physics2_prep_done_v1";

  const state = {
    currentProblemId: "6-1",
    activeStepIndex: 0,
    mode: "explain", // "explain" | "drill"
    drillSubTab: "practice", // "practice" | "lab"
    currentDrill: null,
    redSheet: false,
    paused: false,
    pinned: false,
    collapsed: false,
    expanded: false,
    simValues: {},
    latestVisualOverrides: {},
    ratings: loadRatings(), // { [id]: "weak" | "soso" | "perfect" }
    mapFilter: "all",
    observer: null,
    revealObserver: null
  };

  /**
   * ユーザー入力の数値文字列をパース（科学記法・×10^・分数・全角対応）
   * @param {string} raw
   * @returns {number}
   */
  function parseUserNumber(raw) {
    if (typeof raw !== "string") return NaN;
    let s = raw
      .trim()
      .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/[−ー―]/g, "-")
      .replace(/[×✕xX]\s*10\s*\^?\s*/g, "e")
      .replace(/＊|\*/g, "")
      .replace(/,/g, "")
      .replace(/\s+/g, "");
    if (!s) return NaN;
    // 分数表記（例: -1/2, 7/4）
    if (/^[+-]?\d+(\.\d+)?\/[+-]?\d+(\.\d+)?$/.test(s)) {
      const [num, den] = s.split("/").map(Number);
      return den === 0 ? NaN : num / den;
    }
    const val = Number(s);
    return Number.isFinite(val) ? val : NaN;
  }

  /**
   * 解答を自動採点してスマートミス診断を返す
   * @param {number} userVal
   * @param {number} expected
   * @returns {{ status: "correct"|"sign"|"unit"|"wrong"|"invalid", message: string }}
   */
  function gradeAnswer(userVal, expected) {
    if (!Number.isFinite(userVal)) {
      return { status: "invalid", message: "数値（例: 3.4e3, 0.027, 7/4）で入力してください。" };
    }
    if (expected === 0) {
      return Math.abs(userVal) < 1e-9
        ? { status: "correct", message: "⭕ 正解！バッチリです。" }
        : { status: "wrong", message: "ここは 0 になります。打ち消し合い・変化ゼロを確認しよう！" };
    }
    const relErr = Math.abs(userVal - expected) / Math.abs(expected);
    if (relErr <= 0.05) {
      return { status: "correct", message: "⭕ 正解！（有効数字2桁の範囲で一致）" };
    }
    // 符号だけ逆チェック
    if (Math.abs(userVal + expected) / Math.abs(expected) <= 0.05) {
      return {
        status: "sign",
        message: "⚠ 惜しい！数字は合っていますが「符号（プラス/マイナス）」が逆です！−grad φ や −dΦ/dt の符号を確認しよう。"
      };
    }
    // 桁ズレ（10^k 倍）チェック
    const ratio = Math.abs(userVal / expected);
    if (ratio > 0) {
      const log10r = Math.log10(ratio);
      const nearestPow = Math.round(log10r);
      if (nearestPow !== 0 && Math.abs(nearestPow) <= 8 && Math.abs(log10r - nearestPow) <= 0.05) {
        return {
          status: "unit",
          message: `⚠ 惜しい！桁が 10^${nearestPow} 倍ズレています。単位変換（cm=10⁻²m, mm=10⁻³m, cm²=10⁻⁴m², μ=10⁻⁶, 分=60s）を確認しよう！`
        };
      }
    }
    return { status: "wrong", message: "❌ 値が違います。ヒントや途中式を開いて確認してみよう。" };
  }

  App.grading = { parseUserNumber, gradeAnswer };

  function loadRatings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && typeof obj === "object") return obj;
      }
      // 旧版データ（done配列）があれば perfect として移行
      const leg = localStorage.getItem(LEGACY_KEY);
      if (leg) {
        const arr = JSON.parse(leg);
        if (Array.isArray(arr)) {
          const migrated = {};
          arr.forEach((id) => (migrated[id] = "perfect"));
          return migrated;
        }
      }
    } catch (_) {
      /* 無視 */
    }
    return {};
  }

  function saveRatings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.ratings));
    } catch (_) {
      /* 無視 */
    }
  }

  function getRating(id) {
    return state.ratings[id] || "unseen";
  }

  function ratingEmoji(r) {
    return r === "perfect" ? "😎" : r === "soso" ? "🤔" : r === "weak" ? "😰" : "○";
  }

  function getWeekMeta(week) {
    return (App.weekMeta || []).find((w) => w.week === week) || { week, label: `第${week}回`, color: "#16a34a", soft: "#f0fdf4", border: "#bbf7d0" };
  }

  function getProblem(id) {
    return (App.problems || []).find((p) => p.id === id) || App.problems[0];
  }

  function applyChapterTheme(week) {
    const wm = getWeekMeta(week);
    document.documentElement.style.setProperty("--chapter", wm.color);
    document.documentElement.style.setProperty("--chapter-soft", wm.soft);
    document.documentElement.style.setProperty("--chapter-border", wm.border);
  }

  /**
   * KaTeX 描画（未読込時はフォールバック）
   */
  function renderTexInto(el, tex, displayMode = false) {
    if (!el) return;
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(tex, el, { displayMode, throwOnError: false });
        return;
      } catch (_) {
        /* fallback */
      }
    }
    el.classList.add("tex-fallback");
    el.textContent = tex;
  }

  /**
   * テキストノード内の $...$ をインラインKaTeXへ安全に変換する
   */
  function renderInlineDollars(root) {
    if (!root || !window.katex) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.includes("$")) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || ["SCRIPT", "STYLE", "INPUT", "TEXTAREA", "CODE"].includes(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest(".katex") || p.hasAttribute("data-tex") || p.closest(".step-math-block")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach((node) => {
      const text = node.nodeValue;
      const re = /\$([^$]+)\$/g;
      if (!re.test(text)) return;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0;
      let match;
      while ((match = re.exec(text)) !== null) {
        if (match.index > last) {
          frag.appendChild(document.createTextNode(text.slice(last, match.index)));
        }
        const span = document.createElement("span");
        renderTexInto(span, match[1], false);
        frag.appendChild(span);
        last = re.lastIndex;
      }
      if (last < text.length) {
        frag.appendChild(document.createTextNode(text.slice(last)));
      }
      node.parentNode.replaceChild(frag, node);
    });
  }

  function renderAllMath(root = document) {
    root.querySelectorAll("[data-tex]").forEach((el) => {
      renderTexInto(el, el.getAttribute("data-tex") || "", el.getAttribute("data-display") === "1");
    });
    root.querySelectorAll(".step-math-block").forEach((el) => {
      if (el.dataset.rendered === "1") return;
      const raw = el.textContent.trim();
      if (raw.startsWith("$$") && raw.endsWith("$$")) {
        renderTexInto(el, raw.slice(2, -2).trim(), true);
        el.dataset.rendered = "1";
      }
    });
    renderInlineDollars(root);
  }

  function updateProgressUI() {
    const probs = App.problems || [];
    const total = probs.length || 1;
    let perfect = 0, soso = 0, weak = 0;
    probs.forEach((p) => {
      const r = getRating(p.id);
      if (r === "perfect") perfect++;
      else if (r === "soso") soso++;
      else if (r === "weak") weak++;
    });
    const unseen = probs.length - perfect - soso - weak;
    document.getElementById("progPerfect").style.width = `${(perfect / total) * 100}%`;
    document.getElementById("progSoso").style.width = `${(soso / total) * 100}%`;
    document.getElementById("progWeak").style.width = `${(weak / total) * 100}%`;
    document.getElementById("cntPerfect").textContent = String(perfect);
    document.getElementById("cntSoso").textContent = String(soso);
    document.getElementById("cntWeak").textContent = String(weak);
    document.getElementById("cntUnseen").textContent = String(unseen);
  }

  function renderNav() {
    const current = getProblem(state.currentProblemId);
    const weekTabs = document.getElementById("weekTabs");
    weekTabs.innerHTML = App.weekMeta
      .map((wm) => {
        const list = App.problems.filter((p) => p.week === wm.week);
        const done = list.filter((p) => getRating(p.id) === "perfect").length;
        const active = wm.week === current.week ? "active" : "";
        return `<button type="button" class="week-tab ${active}" style="--tab-color:${wm.color}" data-week="${wm.week}">
          <span>${wm.label}</span>
          <span class="tab-count">${done}/${list.length}</span>
        </button>`;
      })
      .join("");
    weekTabs.querySelectorAll(".week-tab").forEach((b) => {
      b.addEventListener("click", () => {
        const first = App.problems.find((p) => p.week === Number(b.dataset.week));
        if (first) selectProblem(first.id, true);
      });
    });

    const pills = document.getElementById("problemPills");
    pills.innerHTML = App.problems.filter((p) => p.week === current.week)
      .map((p) => {
        const r = getRating(p.id);
        return `<button type="button" class="problem-pill ${p.id === current.id ? "active" : ""}" data-id="${p.id}">
          <span>${ratingEmoji(r)}</span>
          <span>問${p.number}</span>
          <span>${p.title.length > 16 ? p.title.slice(0, 16) + "…" : p.title}</span>
        </button>`;
      })
      .join("");
    pills.querySelectorAll(".problem-pill").forEach((b) => {
      b.addEventListener("click", () => selectProblem(b.dataset.id, true));
    });
  }

  function renderProblemHeader(p) {
    const el = document.getElementById("problemHeaderCard");
    el.innerHTML = `
      <div class="slant-heading-row">
        <div class="slant-band"><span>第${p.week}回 問${p.number}</span></div>
        <div class="problem-meta-right">
          <span class="diff-pill">難易度 ${p.difficulty}</span>
          <button type="button" class="trap-open-btn" id="openTrapBtn">+ テストのワナ (${(p.traps || []).length})</button>
        </div>
      </div>
      <h2 class="problem-title">${p.title}</h2>
      <div class="monkey-one-liner">
        <span class="monkey-one-liner-icon" aria-hidden="true">🐒</span>
        <div>${p.monkeySummary}</div>
      </div>
      <div class="statement-box">
        <span class="statement-label">問題文</span>
        <div>${p.statement}</div>
      </div>
      <div class="formula-strip">
        <span class="formula-strip-label">使う公式：</span>
        ${(p.formulas || []).map((f) => `<span class="formula-chip" data-tex="${f.replace(/"/g, "&quot;")}"></span>`).join("")}
      </div>
    `;
    el.querySelector("#openTrapBtn").addEventListener("click", () => openTrapModal(p));
  }

  function renderSteps(p) {
    const container = document.getElementById("storySteps");
    container.innerHTML = p.steps
      .map((s, idx) => {
        const blanksHtml =
          s.blanks && s.blanks.length
            ? `
          <div class="blanks-section">
            <div class="blanks-heading">
              <span>模範解答の空欄</span>
              <span class="mini-blank-formula">太枠＝数式</span>
              <span class="mini-blank-value">二重枠＝数値・単位</span>
            </div>
            <div class="blanks-grid">
              ${s.blanks
                .map((b) => `
                <div class="blank-item">
                  <span class="blank-label">${b.label}</span>
                  <div class="blank-box ${b.type === "formula" ? "blank-formula" : "blank-value"} ${state.redSheet ? "masked" : ""}">
                    <span data-tex="${b.answerTex.replace(/"/g, "&quot;")}"></span>
                  </div>
                  ${b.note ? `<span class="blank-note">※ ${b.note}</span>` : ""}
                </div>`)
                .join("")}
            </div>
          </div>`
            : "";

        return `
        <article class="step-card ${idx === state.activeStepIndex ? "is-active" : ""} reveal-in" data-step-index="${idx}">
          <div class="step-head">
            <div class="step-head-left">
              <span class="step-num-pill">STEP ${s.stepNo}</span>
              <h3 class="step-title">${s.title}</h3>
            </div>
            ${s.blanks && s.blanks.length ? `<button type="button" class="step-mask-btn" data-step-mask="${idx}">🟥 ここだけ隠す</button>` : ""}
          </div>
          <div class="step-monkey-tip">${s.monkeyTip}</div>
          <div class="step-body">${s.explanationHtml}</div>
          ${blanksHtml}
        </article>`;
      })
      .join("");

    container.querySelectorAll(".blank-box").forEach((box) => {
      box.addEventListener("click", () => {
        if (box.classList.contains("masked")) {
          box.classList.remove("masked");
          box.classList.add("revealed-pop");
        } else if (state.redSheet) {
          box.classList.add("masked");
        }
      });
    });

    container.querySelectorAll("[data-step-mask]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const card = container.querySelector(`.step-card[data-step-index="${btn.dataset.stepMask}"]`);
        const boxes = [...card.querySelectorAll(".blank-box")];
        const anyMasked = boxes.some((b) => b.classList.contains("masked"));
        boxes.forEach((b) => b.classList.toggle("masked", !anyMasked));
        btn.textContent = !anyMasked ? "👁 全部ひらく" : "🟥 ここだけ隠す";
      });
    });

    container.querySelectorAll(".step-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".blank-box") || e.target.closest(".step-mask-btn")) return;
        setActiveStep(Number(card.dataset.stepIndex));
      });
    });
  }

  function renderFooter(p) {
    const idx = App.problems.findIndex((item) => item.id === p.id);
    const prev = idx > 0 ? App.problems[idx - 1] : null;
    const next = idx < App.problems.length - 1 ? App.problems[idx + 1] : null;
    const curRate = getRating(p.id);
    const el = document.getElementById("problemFooter");

    el.innerHTML = `
      <div class="rating-title">この問題の理解度をチェック（ブラウザに自動保存）</div>
      <div class="rating-row">
        <button type="button" class="rating-btn ${curRate === "weak" ? "active" : ""}" data-rate="weak">😰 苦手・要復習</button>
        <button type="button" class="rating-btn ${curRate === "soso" ? "active" : ""}" data-rate="soso">🤔 もう少し</button>
        <button type="button" class="rating-btn ${curRate === "perfect" ? "active" : ""}" data-rate="perfect">😎 完璧！</button>
      </div>
      <div class="footer-nav-btns">
        <button type="button" class="nav-arrow-btn" id="prevBtn" ${prev ? "" : "disabled"}>← ${prev ? `第${prev.week}回 問${prev.number}` : "前へ"}</button>
        <button type="button" class="nav-arrow-btn next-primary" id="nextBtn" ${next ? "" : "disabled"}>${next ? `次へ：第${next.week}回 問${next.number} →` : "全25問終了！"}</button>
      </div>
    `;

    el.querySelectorAll(".rating-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rate = btn.dataset.rate;
        if (state.ratings[p.id] === rate) delete state.ratings[p.id];
        else state.ratings[p.id] = rate;
        saveRatings();
        updateProgressUI();
        renderNav();
        renderFooter(p);
      });
    });

    if (prev) el.querySelector("#prevBtn").addEventListener("click", () => selectProblem(prev.id, true));
    if (next) el.querySelector("#nextBtn").addEventListener("click", () => selectProblem(next.id, true));
  }

  function initSimValues(p) {
    const vals = {};
    if (p.simulator && p.simulator.params) {
      p.simulator.params.forEach((pm) => (vals[pm.key] = pm.defaultVal));
    }
    state.simValues = vals;
  }

  function renderDrillView(p) {
    const view = document.getElementById("drillView");
    const hasDrill = Boolean(p.drill);
    if (!hasDrill && state.drillSubTab === "practice") state.drillSubTab = "lab";

    const subTabs = hasDrill
      ? `<div class="drill-subtabs">
          <button type="button" class="drill-subtab ${state.drillSubTab === "practice" ? "active" : ""}" data-sub="practice">✏️ 自力計算＆自動採点</button>
          <button type="button" class="drill-subtab ${state.drillSubTab === "lab" ? "active" : ""}" data-sub="lab">🎚️ 自由実験スライダー</button>
        </div>`
      : `<div class="drill-subtabs">
          <button type="button" class="drill-subtab active" data-sub="lab">🎚️ 動く実験ラボ</button>
        </div>`;

    let bodyHtml = "";
    if (state.drillSubTab === "practice" && hasDrill) {
      if (!state.currentDrill) state.currentDrill = p.drill.generate(true);
      const d = state.currentDrill;
      bodyHtml = `
        <div class="drill-prompt-box">
          <div class="drill-prompt-head">
            <span class="drill-tag">数字チェンジ類題</span>
            <button type="button" class="drill-btn-secondary" id="newDrillBtn">🎲 新しい数字で出題</button>
          </div>
          <div>${d.promptHtml}</div>
        </div>
        <div class="drill-inputs">
          ${d.fields
            .map(
              (f) => `
            <div class="drill-field" id="df_${f.key}">
              <label for="di_${f.key}"><span>${f.label}</span></label>
              <div class="drill-input-row">
                <input type="text" class="drill-input" id="di_${f.key}" data-key="${f.key}" placeholder="${f.placeholder || "数値を入力"}" autocomplete="off" />
                ${f.unit ? `<span class="drill-unit">[${f.unit}]</span>` : ""}
              </div>
              <div class="drill-feedback" id="dfb_${f.key}"></div>
            </div>`
            )
            .join("")}
        </div>
        <div class="drill-btn-bar">
          <button type="button" class="drill-btn-primary" id="checkDrillBtn">答え合わせ！</button>
          <button type="button" class="drill-btn-secondary" id="showHintBtn">💡 ヒントを見る</button>
          <button type="button" class="drill-btn-secondary" id="showSolBtn">📖 途中式と答え</button>
        </div>
        <div class="drill-hint-box" id="drillHintBox" hidden>${d.hint}</div>
        <div class="drill-solution-box" id="drillSolBox" hidden>${d.solutionHtml}</div>
      `;
    } else if (p.simulator) {
      const res = p.simulator.compute(state.simValues);
      state.latestVisualOverrides = res.visualOverrides || {};
      bodyHtml = `
        <div id="labVisualMount" class="lab-visual-mount"></div>
        <div class="sim-params">
          ${p.simulator.params
            .map((param) => {
              if (param.choices) {
                return `<div class="sim-field full">
                  <label><span>${param.label}</span></label>
                  <div class="sim-choice-row">
                    ${param.choices.map((c) => `<button type="button" class="sim-choice-btn ${state.simValues[param.key] === c.value ? "active" : ""}" data-key="${param.key}" data-val="${c.value}">${c.label}</button>`).join("")}
                  </div>
                </div>`;
              }
              return `<div class="sim-field">
                <label><span>${param.label}</span><span class="sim-val-readout" data-ro="${param.key}">${state.simValues[param.key]}</span></label>
                <input type="range" data-key="${param.key}" min="${param.min}" max="${param.max}" step="${param.step}" value="${state.simValues[param.key]}" />
              </div>`;
            })
            .join("")}
        </div>
        <div class="sim-results" id="labResultsBox">
          ${(res.summaryRows || []).map((r) => `<div class="sim-result-row"><span>${r.label}</span><span class="sim-result-val">${r.value}</span></div>`).join("")}
        </div>
        ${res.notes && res.notes.length ? `<p style="font-size:0.8rem;color:#475569;margin:8px 0 0;">💡 ${res.notes.join(" / ")}</p>` : ""}
      `;
    }

    view.innerHTML = `<div class="drill-card">${subTabs}${bodyHtml}</div>`;
    renderAllMath(view);

    view.querySelectorAll(".drill-subtab").forEach((b) => {
      b.addEventListener("click", () => {
        state.drillSubTab = b.dataset.sub;
        renderDrillView(p);
      });
    });

    if (state.drillSubTab === "practice" && hasDrill) {
      view.querySelector("#newDrillBtn").addEventListener("click", () => {
        state.currentDrill = p.drill.generate(false);
        renderDrillView(p);
      });
      view.querySelector("#showHintBtn").addEventListener("click", () => {
        view.querySelector("#drillHintBox").hidden = !view.querySelector("#drillHintBox").hidden;
      });
      view.querySelector("#showSolBtn").addEventListener("click", () => {
        view.querySelector("#drillSolBox").hidden = !view.querySelector("#drillSolBox").hidden;
      });
      view.querySelector("#checkDrillBtn").addEventListener("click", () => {
        let allOk = true;
        state.currentDrill.fields.forEach((f) => {
          const inp = view.querySelector(`#di_${f.key}`);
          const wrap = view.querySelector(`#df_${f.key}`);
          const fb = view.querySelector(`#dfb_${f.key}`);
          const res = gradeAnswer(parseUserNumber(inp.value), f.answer);
          wrap.classList.remove("is-correct", "is-wrong");
          fb.classList.remove("ok", "ng");
          if (res.status === "correct") {
            wrap.classList.add("is-correct");
            fb.classList.add("ok");
            fb.textContent = `${res.message}（模範: ${f.displayAns}）`;
          } else {
            allOk = false;
            wrap.classList.add("is-wrong");
            fb.classList.add("ng");
            fb.textContent = res.message;
          }
        });
        if (allOk) {
          view.querySelector("#drillSolBox").hidden = false;
        }
      });
    } else if (p.simulator) {
      const mount = view.querySelector("#labVisualMount");
      App.renderVisual(mount, p.id, p.steps[0].visualState, state.latestVisualOverrides);
      const refreshLab = () => {
        const res = p.simulator.compute(state.simValues);
        state.latestVisualOverrides = res.visualOverrides || {};
        view.querySelector("#labResultsBox").innerHTML = (res.summaryRows || [])
          .map((r) => `<div class="sim-result-row"><span>${r.label}</span><span class="sim-result-val">${r.value}</span></div>`)
          .join("");
        p.simulator.params.forEach((pm) => {
          const ro = view.querySelector(`[data-ro="${pm.key}"]`);
          if (ro) ro.textContent = String(state.simValues[pm.key]);
        });
        App.renderVisual(mount, p.id, p.steps[0].visualState, state.latestVisualOverrides);
      };
      view.querySelectorAll('input[type="range"]').forEach((inp) => {
        inp.addEventListener("input", () => {
          state.simValues[inp.dataset.key] = Number(inp.value);
          refreshLab();
        });
      });
      view.querySelectorAll(".sim-choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.dataset.key;
          state.simValues[k] = btn.dataset.val;
          view.querySelectorAll(`.sim-choice-btn[data-key="${k}"]`).forEach((b) => b.classList.toggle("active", b === btn));
          refreshLab();
        });
      });
    }
  }

  /**
   * アニメーションシアターの拡大モーダル表示状態を切り替える
   * @param {boolean} expanded
   */
  function setTheaterExpanded(expanded) {
    const shell = document.getElementById("theaterShell");
    const backdrop = document.getElementById("theaterBackdrop");
    const btn = document.getElementById("theaterExpandBtn");
    if (expanded && state.collapsed) {
      state.collapsed = false;
      shell.classList.remove("is-collapsed");
      document.getElementById("theaterCollapseBtn").textContent = "− 隠す";
    }
    state.expanded = expanded;
    shell.classList.toggle("is-expanded", expanded);
    backdrop.hidden = !expanded;
    document.body.classList.toggle("theater-expanded-open", expanded);
    btn.textContent = expanded ? "✕ 閉じる" : "⤢ 拡大";
    btn.classList.toggle("active", expanded);
    btn.setAttribute("aria-expanded", String(expanded));
  }

  function setMode(mode) {
    state.mode = mode;
    const isExplain = mode === "explain";
    if (!isExplain && state.expanded) setTheaterExpanded(false);
    document.getElementById("modeExplainBtn").classList.toggle("active", isExplain);
    document.getElementById("modeExplainBtn").setAttribute("aria-selected", String(isExplain));
    document.getElementById("modeDrillBtn").classList.toggle("active", !isExplain);
    document.getElementById("modeDrillBtn").setAttribute("aria-selected", String(!isExplain));
    document.getElementById("explainView").hidden = !isExplain;
    document.getElementById("drillView").hidden = isExplain;

    const p = getProblem(state.currentProblemId);
    if (isExplain) {
      setActiveStep(state.activeStepIndex);
    } else {
      state.drillSubTab = p.drill ? "practice" : "lab";
      renderDrillView(p);
    }
  }

  function setActiveStep(idx) {
    const p = getProblem(state.currentProblemId);
    if (!p || !p.steps[idx]) return;
    state.activeStepIndex = idx;
    document.querySelectorAll(".step-card").forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.stepIndex) === idx);
    });
    const step = p.steps[idx];
    document.getElementById("theaterSceneBadge").textContent = `SCENE ${idx + 1}/${p.steps.length}`;
    document.getElementById("theaterTitle").textContent = step.title;
    document.getElementById("theaterCaption").textContent = `💡 ${step.monkeyTip}`;
    renderInlineDollars(document.getElementById("theaterCaption"));

    if (state.mode === "explain") {
      App.renderVisual(document.getElementById("visualViewport"), p.id, step.visualState, state.latestVisualOverrides);
    }
  }

  function setupScrollObserver() {
    if (state.observer) state.observer.disconnect();
    if (!("IntersectionObserver" in window)) return;
    state.observer = new IntersectionObserver(
      (entries) => {
        let best = null;
        entries.forEach((e) => {
          if (e.isIntersecting && (!best || e.intersectionRatio > best.intersectionRatio)) best = e;
        });
        if (best && state.mode === "explain") {
          const idx = Number(best.target.dataset.stepIndex);
          if (idx !== state.activeStepIndex) setActiveStep(idx);
        }
      },
      { rootMargin: "-18% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] }
    );
    document.querySelectorAll(".step-card").forEach((c) => state.observer.observe(c));
  }

  function selectProblem(id, shouldScroll = false) {
    App.stopVisualAnimation();
    const p = getProblem(id);
    state.currentProblemId = p.id;
    state.activeStepIndex = 0;
    state.currentDrill = p.drill ? p.drill.generate(true) : null;
    state.latestVisualOverrides = {};
    applyChapterTheme(p.week);
    initSimValues(p);

    renderNav();
    renderProblemHeader(p);
    renderSteps(p);
    renderFooter(p);
    renderAllMath(document.getElementById("mainContainer"));
    setMode(state.mode === "drill" ? "drill" : "explain");
    setupScrollObserver();

    if (shouldScroll) {
      const target = document.getElementById("problemHeaderCard");
      if (target) {
        const offset = window.innerWidth < 1060 ? 8 : 92;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
  }

  function openTrapModal(p) {
    document.getElementById("trapModalBody").innerHTML = `<ul class="trap-modal-list">${(p.traps || []).map((t) => `<li>${t}</li>`).join("")}</ul>`;
    renderAllMath(document.getElementById("trapModalBody"));
    document.getElementById("trapModal").hidden = false;
  }

  function renderMapModal() {
    const body = document.getElementById("mapModalBody");
    const list = App.problems.filter((p) => state.mapFilter === "all" || getRating(p.id) === state.mapFilter);
    if (!list.length) {
      body.innerHTML = `<p style="text-align:center;color:#64748b;padding:24px;">該当する問題はありません。</p>`;
      return;
    }
    body.innerHTML = list
      .map((p) => {
        const wm = getWeekMeta(p.week);
        const r = getRating(p.id);
        return `<button type="button" class="map-item-btn" data-jump="${p.id}">
          <div class="map-item-left">
            <span class="map-week-dot" style="background:${wm.color}">第${p.week}回-${p.number}</span>
            <span class="map-item-title">${p.title}</span>
          </div>
          <span>${ratingEmoji(r)}</span>
        </button>`;
      })
      .join("");
    body.querySelectorAll("[data-jump]").forEach((b) => {
      b.addEventListener("click", () => {
        document.getElementById("mapModal").hidden = true;
        selectProblem(b.dataset.jump, true);
      });
    });
  }

  function renderCheatModal() {
    const body = document.getElementById("cheatModalBody");
    body.innerHTML = (App.cheatSheet || [])
      .map(
        (sec) => `<div class="cheat-section ${sec.wide ? "wide" : ""}">
          <h3>${sec.title}</h3>
          ${sec.rows.map((r) => `<div class="cheat-row"><span>${r.name}</span><span data-tex="${r.tex.replace(/"/g, "&quot;")}"></span></div>`).join("")}
        </div>`
      )
      .join("");
    renderAllMath(body);
  }

  function bindEvents() {
    document.getElementById("modeExplainBtn").addEventListener("click", () => setMode("explain"));
    document.getElementById("modeDrillBtn").addEventListener("click", () => setMode("drill"));

    document.getElementById("redSheetBtn").addEventListener("click", () => {
      state.redSheet = !state.redSheet;
      const btn = document.getElementById("redSheetBtn");
      btn.classList.toggle("active", state.redSheet);
      btn.setAttribute("aria-pressed", String(state.redSheet));
      document.querySelectorAll(".blank-box").forEach((b) => b.classList.toggle("masked", state.redSheet));
    });

    document.getElementById("animPlayPauseBtn").addEventListener("click", () => {
      state.paused = !state.paused;
      App.setVisualPaused(state.paused);
      document.getElementById("theaterShell").classList.toggle("visual-paused", state.paused);
      document.getElementById("animPlayPauseBtn").textContent = state.paused ? "▶ 再生" : "⏸ 停止";
    });

    document.getElementById("theaterExpandBtn").addEventListener("click", () => {
      setTheaterExpanded(!state.expanded);
    });

    document.getElementById("theaterBackdrop").addEventListener("click", () => {
      setTheaterExpanded(false);
    });

    document.getElementById("theaterPinBtn").addEventListener("click", () => {
      state.pinned = !state.pinned;
      document.getElementById("theaterShell").classList.toggle("is-pinned", state.pinned);
      document.getElementById("theaterPinBtn").classList.toggle("active", state.pinned);
    });

    document.getElementById("theaterCollapseBtn").addEventListener("click", () => {
      state.collapsed = !state.collapsed;
      document.getElementById("theaterShell").classList.toggle("is-collapsed", state.collapsed);
      document.getElementById("theaterCollapseBtn").textContent = state.collapsed ? "＋ 表示" : "− 隠す";
    });

    document.getElementById("toggleTrapsBtn").addEventListener("click", (e) => {
      const dr = document.getElementById("trapsDrawer");
      const open = dr.hidden;
      dr.hidden = !open;
      e.currentTarget.setAttribute("aria-expanded", String(open));
      e.currentTarget.textContent = open ? "− テストの3大ワナを閉じる" : "+ テストの3大ワナ";
    });

    document.getElementById("reviewWeakBtn").addEventListener("click", () => {
      const weak = App.problems.find((p) => getRating(p.id) === "weak");
      const unseen = App.problems.find((p) => getRating(p.id) === "unseen");
      const target = weak || unseen || App.problems[0];
      selectProblem(target.id, true);
    });

    document.getElementById("mapModalBtn").addEventListener("click", () => {
      renderMapModal();
      document.getElementById("mapModal").hidden = false;
    });
    document.getElementById("closeMapModal").addEventListener("click", () => (document.getElementById("mapModal").hidden = true));
    document.getElementById("mapFilterRow").querySelectorAll(".filter-chip").forEach((c) => {
      c.addEventListener("click", () => {
        state.mapFilter = c.dataset.filter;
        document.getElementById("mapFilterRow").querySelectorAll(".filter-chip").forEach((x) => x.classList.toggle("active", x === c));
        renderMapModal();
      });
    });

    document.getElementById("cheatSheetBtn").addEventListener("click", () => {
      renderCheatModal();
      document.getElementById("cheatModal").hidden = false;
    });
    document.getElementById("closeCheatModal").addEventListener("click", () => (document.getElementById("cheatModal").hidden = true));
    document.getElementById("closeTrapModal").addEventListener("click", () => (document.getElementById("trapModal").hidden = true));

    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.hidden = true;
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((bd) => (bd.hidden = true));
        if (state.expanded) setTheaterExpanded(false);
      }
    });

    document.getElementById("backToTopBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    window.addEventListener("scroll", () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      document.getElementById("readingProgress").style.width = `${h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0}%`;
      document.getElementById("backToTopBtn").classList.toggle("show", window.scrollY > 360);
    });
  }

  function waitForKatex(tries = 0) {
    if (window.katex && typeof window.katex.render === "function") {
      renderAllMath(document);
      return;
    }
    if (tries < 20) setTimeout(() => waitForKatex(tries + 1), 150);
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    if (window.innerWidth < 1060) {
      state.pinned = true;
      document.getElementById("theaterShell").classList.add("is-pinned");
      document.getElementById("theaterPinBtn").classList.add("active");
    }
    updateProgressUI();
    selectProblem("6-1", false);
    waitForKatex();
  });
})();
