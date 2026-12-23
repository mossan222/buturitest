/* =========================================================
   物理学II 後期テスト攻略データ: 第8回・第9回
   （インラインKaTeX整形 + 実戦ドリル搭載）
   ========================================================= */
(function () {
  const App = window.PhysicsApp;
  const { fmtSig, pick } = App.helpers;

  App.weekMeta.push(
    { week: 8, label: "第8回", topic: "キャパシター", color: "#db2777", soft: "#fdf2f8", border: "#fbcfe8" },
    { week: 9, label: "第9回", topic: "直流回路・RC", color: "#0284c7", soft: "#f0f9ff", border: "#bae6fd" }
  );

  App.problems.push(
    // =========================================================
    // 第8回: キャパシターと静電エネルギー
    // =========================================================
    {
      id: "8-1",
      week: 8,
      number: 1,
      title: "平行板キャパシターの容量と電気量（cm²のワナ）",
      subtitle: "面積 S の $\\mathrm{cm^2}$ は $10^{-4}\\ \\mathrm{m^2}$！これさえ守ればボーナス問題。",
      difficulty: "★☆☆",
      tags: ["単位変換", "キャパシター", "超頻出の罠"],
      statement:
        "比誘電率 $\\varepsilon_r = 4.0\\times 10^2$ の絶縁体で満たされた平行板キャパシターに電圧 $V = 1.5\\ \\mathrm{V}$ をかけた（$\\varepsilon_0 = 8.85\\times 10^{-12}\\ \\mathrm{F/m}$）。(1) $S=0.14\\ \\mathrm{m^2}, d=0.21\\ \\mathrm{cm}$、(2) $S=0.14\\ \\mathrm{m^2}, d=0.21\\ \\mathrm{mm}$、(3) $S=0.14\\ \\mathrm{cm^2}, d=0.21\\ \\mathrm{cm}$ の $C$ と $Q$ を求めよ。",
      monkeySummary:
        "$1\\ \\mathrm{cm} \\times 1\\ \\mathrm{cm} = 0.01\\ \\mathrm{m} \\times 0.01\\ \\mathrm{m} = 10^{-4}\\ \\mathrm{m^2}$！「2乗が付いてる単位は指数も2倍」と唱えろウキ！",
      formulas: [
        "C = \\varepsilon_r \\varepsilon_0 \\frac{S}{d}",
        "Q = CV = \\varepsilon_r \\varepsilon_0 \\frac{S}{d}V"
      ],
      traps: [
        "$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$！（$10^{-2}$ にすると100倍ズレて大減点）",
        "$Q$ は丸める前の $C$（$2.36\\times 10^{-7}$）に $V$ を掛けて最後に2桁丸め！"
      ],
      steps: [
        {
          stepNo: 1,
          title: "3パターンの単位変換を先に並べる",
          visualState: { mode: "plates" },
          monkeyTip: "(1)と(2)は厚さ $1/10$ で10倍、(1)と(3)は面積 $1/10000$ で $10^{-4}$ 倍！",
          explanationHtml: `
            <div class="step-math-block">$$C_1 = 400 \\times 8.85\\times 10^{-12} \\times \\frac{0.14}{2.1\\times 10^{-3}} = 2.36\\times 10^{-7} \\to 2.4\\times 10^{-7}\\ \\mathrm{[F]}$$</div>
            <div class="step-math-block">$$Q_1 = C_1 V = 2.36\\times 10^{-7} \\times 1.5 = 3.54\\times 10^{-7} \\to 3.5\\times 10^{-7}\\ \\mathrm{[C]}$$</div>
          `,
          blanks: [
            { label: "(a) C の公式", type: "formula", answerTex: "\\varepsilon_r\\varepsilon_0\\frac{S}{d}" },
            { label: "(b) (1) C", type: "value", answerTex: "2.4\\times 10^{-7}\\ \\mathrm{[F]}" },
            { label: "(c) Q の公式", type: "formula", answerTex: "\\varepsilon_r\\varepsilon_0\\frac{S}{d}V" },
            { label: "(d) (1) Q", type: "value", answerTex: "3.5\\times 10^{-7}\\ \\mathrm{[C]}", note: "丸め前C×V" },
            { label: "(e) (2) C", type: "value", answerTex: "2.4\\times 10^{-6}\\ \\mathrm{[F]}" },
            { label: "(f) (2) Q", type: "value", answerTex: "3.5\\times 10^{-6}\\ \\mathrm{[C]}" },
            { label: "(g) (3) C", type: "value", answerTex: "2.4\\times 10^{-11}\\ \\mathrm{[F]}" },
            { label: "(h) (3) Q", type: "value", answerTex: "3.5\\times 10^{-11}\\ \\mathrm{[C]}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const er = useDefault ? 400 : pick([200, 300, 400, 500]);
          const V = useDefault ? 1.5 : pick([1.5, 2.0, 3.0, 4.0]);
          const S = useDefault ? 0.14 : pick([0.12, 0.14, 0.20, 0.28]);
          const sUnit = useDefault ? "cm²" : pick(["cm²", "m²"]);
          const d = useDefault ? 0.21 : pick([0.21, 0.30, 0.50]);
          const dUnit = useDefault ? "cm" : pick(["cm", "mm"]);
          const sM2 = sUnit === "cm²" ? S * 1e-4 : S;
          const dM = dUnit === "mm" ? d * 1e-3 : d * 1e-2;
          const C = er * 8.85e-12 * (sM2 / dM);
          const Q = C * V;
          return {
            promptHtml: `$\\varepsilon_r = ${er}$、$V = ${V.toFixed(1)}\\ \\mathrm{V}$、$S = ${S}\\ \\mathrm{${sUnit}}$、$d = ${d}\\ \\mathrm{${dUnit}}$ のとき、$C$ と $Q$ を求めよ（$\\varepsilon_0 = 8.85\\times 10^{-12}$）。`,
            hint: `$S = ${fmtSig(sM2)}\\ \\mathrm{m^2}$、$d = ${fmtSig(dM)}\\ \\mathrm{m}$ に直してから $C = \\varepsilon_r\\varepsilon_0 S/d$！`,
            fields: [
              { key: "C", label: "電気容量 C", unit: "F", answer: C, displayAns: `${fmtSig(C)} [F]`, placeholder: "例: 2.4e-11" },
              { key: "Q", label: "電気量 Q", unit: "C", answer: Q, displayAns: `${fmtSig(Q)} [C]`, placeholder: "例: 3.5e-11" }
            ],
            solutionHtml: `$C = \\mathbf{${fmtSig(C)}\\ \\mathrm{[F]}}$、$Q = CV = \\mathbf{${fmtSig(Q)}\\ \\mathrm{[C]}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：平行板キャパシター",
        description: "S・d の単位や比誘電率・電圧を変えて確認。",
        params: [
          { key: "er", label: "比誘電率 ε_r", defaultVal: 400, min: 1, max: 1000, step: 10 },
          { key: "V", label: "電圧 V [V]", defaultVal: 1.5, min: 0.5, max: 12, step: 0.5 },
          { key: "S", label: "面積 S", defaultVal: 0.14, min: 0.01, max: 2, step: 0.01 },
          { key: "sUnit", label: "S の単位", defaultVal: "m2", choices: [{ label: "m²", value: "m2" }, { label: "cm²", value: "cm2" }] },
          { key: "d", label: "間隔 d", defaultVal: 0.21, min: 0.01, max: 5, step: 0.01 },
          { key: "dUnit", label: "d の単位", defaultVal: "cm", choices: [{ label: "m", value: "m" }, { label: "cm", value: "cm" }, { label: "mm", value: "mm" }] }
        ],
        compute(v) {
          const sM2 = v.sUnit === "cm2" ? v.S * 1e-4 : v.S;
          const dM = v.dUnit === "cm" ? v.d * 1e-2 : v.dUnit === "mm" ? v.d * 1e-3 : v.d;
          const C = v.er * 8.85e-12 * (sM2 / dM);
          const Q = C * v.V;
          return {
            summaryRows: [
              { label: "変換後 S / d", value: `${fmtSig(sM2)} m² / ${fmtSig(dM)} m` },
              { label: "C（有効2桁）", value: `${fmtSig(C)} [F]` },
              { label: "Q（丸め前C×V）", value: `${fmtSig(Q)} [C]` }
            ],
            notes: ["1 cm² = 10⁻⁴ m² の変換が最大の山場です。"],
            visualOverrides: { dNorm: Math.min(1, dM / 0.01) }
          };
        }
      }
    },
    {
      id: "8-2",
      week: 8,
      number: 2,
      title: "3個のキャパシターの直並列回路",
      subtitle: "並列はそのまま足す、直列は和分の積！あとは $Q=CV$ のドミノ倒し。",
      difficulty: "★☆☆",
      tags: ["合成容量", "直並列回路", "静電エネルギー"],
      statement:
        "$C_A = 18.0\\ \\mu\\mathrm{F}$ に、並列な $C_B = 3.0\\ \\mu\\mathrm{F}$ と $C_C = 6.0\\ \\mu\\mathrm{F}$ を直列につなぎ、$V = 12.0\\ \\mathrm{V}$ の電源に接続した。(1) 合成容量 $C$、(2) $Q_A, Q_B, Q_C$、(3) $U_C$ を求めよ。",
      monkeySummary:
        "まず並列の B と C を合体！次に A と直列合体！全体の $Q$ を出したら芋づる式に全部解けるウキ！",
      formulas: [
        "C_{\\text{並列}} = C_B + C_C",
        "\\frac{1}{C_{\\text{直列}}} = \\frac{1}{C_A} + \\frac{1}{C_{BC}}",
        "U = \\frac{1}{2}CV^2 = \\frac{1}{2}QV"
      ],
      traps: ["$U_C$ の単位は $[\\mathrm{J}]$！$Q_C = 48\\ \\mu\\mathrm{C} = 48\\times 10^{-6}\\ \\mathrm{C}$ を掛けて $1.9\\times 10^{-4}\\ \\mathrm{[J]}$！"],
      steps: [
        {
          stepNo: 1,
          title: "(1) 並列 → 直列の順に合体させる",
          visualState: { mode: "combine" },
          monkeyTip: "抵抗と逆！キャパシターは並列がそのまま足し算。",
          explanationHtml: `
            <p>$C_{BC} = 3.0 + 6.0 = 9.0\\ [\\mu\\mathrm{F}]$</p>
            <div class="step-math-block">$$C = \\frac{18.0\\times 9.0}{18.0+9.0} = 6.0\\ [\\mu\\mathrm{F}]$$</div>
          `,
          blanks: [
            { label: "(a) C_BC [μF]", type: "value", answerTex: "9.0" },
            { label: "(b) 合成容量 C [μF]", type: "value", answerTex: "6.0" }
          ]
        },
        {
          stepNo: 2,
          title: "(2) 電荷と電圧をドミノ倒しで出す",
          visualState: { mode: "charge" },
          monkeyTip: "直列は「同じ電荷 $Q$」、並列は「同じ電圧 $V$」！",
          explanationHtml: `
            <ul>
              <li>$Q = Q_A = 6.0\\times 12.0 = 72\\ [\\mu\\mathrm{C}]$</li>
              <li>$V_A = 72/18.0 = 4.0\\ [\\mathrm{V}]$、残り $V_{BC} = 12.0 - 4.0 = 8.0\\ [\\mathrm{V}]$</li>
              <li>$Q_B = 3.0\\times 8.0 = 24\\ [\\mu\\mathrm{C}]$、$Q_C = 6.0\\times 8.0 = 48\\ [\\mu\\mathrm{C}]$</li>
            </ul>
          `,
          blanks: [
            { label: "(c) Q の式", type: "formula", answerTex: "CV" },
            { label: "(d) Q = Q_A [μC]", type: "value", answerTex: "72" },
            { label: "(e) V_A の式", type: "formula", answerTex: "\\frac{Q_A}{C_A}" },
            { label: "(f) V_A [V]", type: "value", answerTex: "4.0" },
            { label: "(g) V_BC の式", type: "formula", answerTex: "V - V_A" },
            { label: "(h) V_BC [V]", type: "value", answerTex: "8.0" },
            { label: "(i) Q_B の式", type: "formula", answerTex: "C_B V_{BC}" },
            { label: "(j) Q_B [μC]", type: "value", answerTex: "24" },
            { label: "(k) Q_C の式", type: "formula", answerTex: "C_C V_{BC}" },
            { label: "(l) Q_C [μC]", type: "value", answerTex: "48" }
          ]
        },
        {
          stepNo: 3,
          title: "(3) C_C の静電エネルギー U_C（10⁻⁶ を忘れるな）",
          visualState: { mode: "energy" },
          monkeyTip: "$\\mu\\mathrm{C}$ は $10^{-6}\\ \\mathrm{C}$ に直して $[\\mathrm{J}]$ にするぞ！",
          explanationHtml: `
            <div class="step-math-block">$$U_C = \\frac{1}{2}Q_C V_C = \\frac{1}{2}(48\\times 10^{-6})(8.0) = 1.92\\times 10^{-4} \\approx 1.9\\times 10^{-4}\\ \\mathrm{[J]}$$</div>
          `,
          blanks: [
            { label: "(m) U_C の式", type: "formula", answerTex: "\\frac{1}{2}Q_C V_C" },
            { label: "(n) U_C [J]", type: "value", answerTex: "1.9\\times 10^{-4}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const CA = useDefault ? 18 : pick([6, 9, 12, 18]);
          const CB = useDefault ? 3 : pick([2, 3, 4]);
          const CC = useDefault ? 6 : pick([4, 6, 8]);
          const V = useDefault ? 12 : pick([6, 10, 12, 18]);
          const CBC = CB + CC;
          const C = (CA * CBC) / (CA + CBC);
          const Q = C * V;
          const VA = Q / CA;
          const VBC = V - VA;
          const QC = CC * VBC;
          const UC = 0.5 * QC * 1e-6 * VBC;
          return {
            promptHtml: `$C_A=${CA}\\ \\mu\\mathrm{F}$、$C_B=${CB}\\ \\mu\\mathrm{F}$、$C_C=${CC}\\ \\mu\\mathrm{F}$、電源 $V=${V}\\ \\mathrm{V}$ のとき、合成容量 $C$、$Q_C$、$U_C$ を求めよ。`,
            hint: `まず $C_{BC} = ${CBC}\\ \\mu\\mathrm{F}$。次に $C = \\frac{C_A C_{BC}}{C_A + C_{BC}}$。最後に $U_C$ は $\\times 10^{-6}$ を忘れずに！`,
            fields: [
              { key: "C", label: "合成容量 C", unit: "μF", answer: C, displayAns: `${fmtSig(C)} [μF]`, placeholder: "例: 6.0" },
              { key: "QC", label: "電荷 Q_C", unit: "μC", answer: QC, displayAns: `${fmtSig(QC)} [μC]`, placeholder: "例: 48" },
              { key: "UC", label: "静電エネルギー U_C", unit: "J", answer: UC, displayAns: `${fmtSig(UC)} [J]`, placeholder: "例: 1.9e-4" }
            ],
            solutionHtml: `$C = ${fmtSig(C)}\\ \\mu\\mathrm{F}$、$V_{BC} = ${fmtSig(VBC)}\\ \\mathrm{V}$、$Q_C = ${fmtSig(QC)}\\ \\mu\\mathrm{C}$、$U_C = \\mathbf{${fmtSig(UC)}\\ \\mathrm{[J]}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：3個キャパシター回路",
        description: "容量・電圧を変えて電荷の流れとエネルギーを見よう。",
        params: [
          { key: "CA", label: "C_A [μF]", defaultVal: 18, min: 1, max: 50, step: 1 },
          { key: "CB", label: "C_B [μF]", defaultVal: 3, min: 1, max: 30, step: 1 },
          { key: "CC", label: "C_C [μF]", defaultVal: 6, min: 1, max: 30, step: 1 },
          { key: "V", label: "電源 V [V]", defaultVal: 12, min: 1, max: 50, step: 1 }
        ],
        compute(v) {
          const CBC = v.CB + v.CC;
          const C = (v.CA * CBC) / (v.CA + CBC);
          const Q = C * v.V;
          const VA = Q / v.CA;
          const VBC = v.V - VA;
          const QB = v.CB * VBC;
          const QC = v.CC * VBC;
          const UC = 0.5 * QC * 1e-6 * VBC;
          return {
            summaryRows: [
              { label: "C_BC / 合成 C", value: `${fmtSig(CBC)} / ${fmtSig(C)} μF` },
              { label: "Q = Q_A", value: `${fmtSig(Q)} μC` },
              { label: "V_A / V_BC", value: `${fmtSig(VA)} / ${fmtSig(VBC)} V` },
              { label: "U_C [J]", value: `${fmtSig(UC)} [J]` }
            ],
            notes: ["検算: Q_B + Q_C = Q_A が必ず成り立ちます。"],
            visualOverrides: { CA: v.CA, CB: v.CB, CC: v.CC, V: v.V, VA, VBC, QA: Q, QB, QC }
          };
        }
      }
    },
    {
      id: "8-3",
      week: 8,
      number: 3,
      title: "金属板挿入キャパシター（スイッチ閉 vs 開）",
      subtitle: "すき間は $d-t$ に縮む！スイッチ閉は $V$ 一定、開は $Q$ 一定。",
      difficulty: "★★★",
      tags: ["ガウスの法則", "金属板挿入", "エネルギー変化"],
      statement:
        "面積 $S$・間隔 $d$ の平行板に $\\pm Q$ を与え、厚さ $t$（$<d$）の金属板を挿入する。(1)〜(3) $|E_0|, |V_0|, C_0$、(4) 挿入後の $C$、(5) スイッチ閉の $\\Delta U_2$、(6) スイッチ開の $\\Delta U_3$ を求めよ。",
      monkeySummary:
        "金属の中は電場ゼロだから、ただ間隔が $d-t$ になっただけ！閉＝$\\frac{1}{2}CV^2$（増える）、開＝$\\frac{Q^2}{2C}$（減る）！",
      formulas: [
        "C = \\frac{\\varepsilon_0 S}{d-t}",
        "U = \\frac{1}{2}CV^2\\ (\\text{閉})",
        "U = \\frac{Q^2}{2C}\\ (\\text{開})"
      ],
      traps: ["1枚の極板を囲むガウス面は表と裏の $2S$！", "(5) $\\Delta U_2 > 0$、(6) $\\Delta U_3 < 0$！"],
      steps: [
        {
          stepNo: 1,
          title: "(1)〜(3) 極板1枚の電場から C₀ を導く",
          visualState: { mode: "gauss_plate" },
          monkeyTip: "1枚の板は表と裏の両方に電気力線を出すから面積 $2S$！",
          explanationHtml: `<p>$E_+ = \\frac{Q}{2\\varepsilon_0 S}$、内側で同じ向きに合算されて $|E_0| = \\frac{Q}{\\varepsilon_0 S}$、$|V_0| = E_0 d$、$C_0 = \\frac{\\varepsilon_0 S}{d}$。</p>`,
          blanks: [
            { label: "(a) σ_+", type: "formula", answerTex: "+\\frac{Q}{S}" },
            { label: "(b) ガウス面の面積", type: "formula", answerTex: "2S" },
            { label: "(c) 電荷がある面積", type: "formula", answerTex: "S" },
            { label: "(d) 右辺", type: "formula", answerTex: "\\frac{Q}{\\varepsilon_0}" },
            { label: "(e) E_+", type: "formula", answerTex: "\\frac{Q}{2\\varepsilon_0 S}" },
            { label: "(f) E_−", type: "formula", answerTex: "\\frac{-Q}{2\\varepsilon_0 S}" },
            { label: "(g) |E₀|", type: "formula", answerTex: "\\frac{Q}{\\varepsilon_0 S}" },
            { label: "(h) |V₀|", type: "formula", answerTex: "\\frac{Qd}{\\varepsilon_0 S}" },
            { label: "(i) C₀", type: "formula", answerTex: "\\frac{\\varepsilon_0 S}{d}" }
          ]
        },
        {
          stepNo: 2,
          title: "(4) 厚さ t の金属板挿入＝すき間が d − t",
          visualState: { mode: "metal_insert" },
          monkeyTip: "どこに差し込んでも空気の隙間を足せば絶対 $d-t$！",
          explanationHtml: `<div class="step-math-block">$$x_1 + x_2 = d - t \\implies C = \\frac{\\varepsilon_0 S}{d - t}$$</div>`,
          blanks: [
            { label: "(j) x₁ + x₂", type: "formula", answerTex: "d - t" },
            { label: "(k) 挿入後の C", type: "formula", answerTex: "\\frac{\\varepsilon_0 S}{d - t}" }
          ]
        },
        {
          stepNo: 3,
          title: "(5) スイッチ閉（V一定）→ 電池が充電して増加",
          visualState: { mode: "switch_closed" },
          monkeyTip: "$V$ が固定なので $\\frac{1}{2}CV^2$ を使う。$C$ が大きくなるから $U$ も増加！",
          explanationHtml: `<div class="step-math-block">$$\\Delta U_2 = \\frac{t\\varepsilon_0 S V^2}{2d(d-t)} > 0$$</div>`,
          blanks: [
            { label: "(l) 挿入前 U₀", type: "formula", answerTex: "\\frac{1}{2}\\frac{\\varepsilon_0 S}{d}V^2" },
            { label: "(m) 挿入後 U₂", type: "formula", answerTex: "\\frac{1}{2}\\frac{\\varepsilon_0 S}{d-t}V^2" },
            { label: "(n) ΔU₂", type: "formula", answerTex: "\\frac{t\\varepsilon_0 S V^2}{2d(d-t)}" }
          ]
        },
        {
          stepNo: 4,
          title: "(6) スイッチ開（Q一定）→ 減少",
          visualState: { mode: "switch_open" },
          monkeyTip: "$Q$ が固定なので $\\frac{Q^2}{2C}$ を使う。$C$ が分母だから $U$ は減る！",
          explanationHtml: `<div class="step-math-block">$$\\Delta U_3 = -\\frac{tQ^2}{2\\varepsilon_0 S} < 0$$</div>`,
          blanks: [
            { label: "(o) 挿入前 U₀", type: "formula", answerTex: "\\frac{dQ^2}{2\\varepsilon_0 S}" },
            { label: "(p) 挿入後 U₃", type: "formula", answerTex: "\\frac{(d-t)Q^2}{2\\varepsilon_0 S}" },
            { label: "(q) ΔU₃", type: "formula", answerTex: "-\\frac{tQ^2}{2\\varepsilon_0 S}" }
          ]
        }
      ],
      simulator: {
        title: "スイッチ切替 & 金属板厚さ実験",
        description: "t/d を動かして、閉（増加）と開（減少）をアニメーションで比較しよう。",
        params: [
          { key: "sw", label: "スイッチ S", defaultVal: "closed", choices: [{ label: "閉じている (V一定)", value: "closed" }, { label: "開いている (Q一定)", value: "open" }] },
          { key: "td", label: "厚さ比 t / d", defaultVal: 0.4, min: 0.05, max: 0.8, step: 0.05 }
        ],
        compute(v) {
          const cRatio = 1 / (1 - v.td);
          const uRatio = v.sw === "closed" ? cRatio : 1 - v.td;
          const pct = (uRatio - 1) * 100;
          return {
            summaryRows: [
              { label: "容量倍率 C / C₀", value: `× ${cRatio.toFixed(2)}` },
              { label: "エネルギー倍率 U / U₀", value: `× ${uRatio.toFixed(2)}` },
              { label: "増減 ΔU / U₀", value: `${pct >= 0 ? "+" : ""}${pct.toFixed(1)} %` }
            ],
            notes: [v.sw === "closed" ? "電池が追加充電するので増加。" : "電荷固定なので減少（金属板を吸い込む力）。"],
            visualOverrides: { sw: v.sw, td: v.td }
          };
        }
      }
    },

    // =========================================================
    // 第9回: 直流回路・キルヒホッフ・ジュール熱・RC過渡現象
    // =========================================================
    {
      id: "9-1",
      week: 9,
      number: 1,
      title: "I–V グラフと直並列抵抗回路",
      subtitle: "グラフから $V\\div I$ で抵抗値を読み取るだけ！",
      difficulty: "★☆☆",
      tags: ["オームの法則", "グラフ読取", "合成抵抗"],
      statement:
        "並列な $R_1, R_2$ に $R_3 = 24\\ \\Omega$ を直列接続し $V = 360\\ \\mathrm{V}$ を加えた。$I$–$V$ グラフから $R_1, R_2$ を読み取り、(1) $R_1, R_2$、(2) $R_{12}$、(3) $R$、(4) $I_P$、(5) $I_1$ を求めよ。",
      monkeySummary:
        "縦が $I$・横が $V$ なので抵抗 $R = V \\div I$！傾きが急な $R_2$ の方が抵抗は小さいぞウキ！",
      formulas: ["R = \\frac{V}{I}", "\\frac{1}{R_{12}} = \\frac{1}{R_1} + \\frac{1}{R_2}", "R = R_{12} + R_3"],
      traps: ["縦軸と横軸を読み違えない（$R = V/I$）！"],
      steps: [
        {
          stepNo: 1,
          title: "I–V グラフ読取 → 合成抵抗 → 電流 I₁",
          visualState: { mode: "iv_graph" },
          monkeyTip: "$R_1 = 30\\ \\Omega$、$R_2 = 20\\ \\Omega$。並列は和分の積で $12\\ \\Omega$！",
          explanationHtml: `
            <ul>
              <li>$R_{12} = \\frac{30\\times 20}{30+20} = 12\\ [\\Omega]$、$R = 12 + 24 = 36\\ [\\Omega]$</li>
              <li>$I = \\frac{360}{36} = 10\\ [\\mathrm{A}]$、$V_3 = 24\\times 10 = 240\\ [\\mathrm{V}]$</li>
              <li>$V_{12} = 360 - 240 = 120\\ [\\mathrm{V}] \\implies I_1 = \\frac{120}{30} = 4.0\\ [\\mathrm{A}]$</li>
            </ul>
          `,
          blanks: [
            { label: "(a) R₁", type: "value", answerTex: "30\\ \\mathrm{[\\Omega]}" },
            { label: "(b) R₂", type: "value", answerTex: "20\\ \\mathrm{[\\Omega]}" },
            { label: "(c) R₁₂", type: "value", answerTex: "12\\ \\mathrm{[\\Omega]}" },
            { label: "(d) 全体 R", type: "value", answerTex: "36\\ \\mathrm{[\\Omega]}" },
            { label: "(e) I_P = I の式", type: "formula", answerTex: "\\frac{V}{R}" },
            { label: "(f) V₃ の式", type: "formula", answerTex: "R_3 I" },
            { label: "(g) I₁", type: "value", answerTex: "4.0\\ \\mathrm{[A]}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const R1 = useDefault ? 30 : pick([20, 30, 40, 60]);
          const R2 = useDefault ? 20 : pick([10, 15, 20, 30]);
          const R3 = useDefault ? 24 : pick([12, 18, 24, 30]);
          const V = useDefault ? 360 : pick([120, 180, 240, 360]);
          const R12 = (R1 * R2) / (R1 + R2);
          const R = R12 + R3;
          const I = V / R;
          const I1 = (V - R3 * I) / R1;
          return {
            promptHtml: `$R_1 = ${R1}\\ \\Omega$、$R_2 = ${R2}\\ \\Omega$（並列）、$R_3 = ${R3}\\ \\Omega$（直列）、電源 $V = ${V}\\ \\mathrm{V}$ のとき、合成抵抗 $R$ と $R_1$ の電流 $I_1$ を求めよ。`,
            hint: `まず $R_{12} = \\frac{R_1 R_2}{R_1+R_2} = ${fmtSig(R12)}\\ \\Omega$。次に $R = R_{12}+R_3$！`,
            fields: [
              { key: "R", label: "全体合成抵抗 R", unit: "Ω", answer: R, displayAns: `${fmtSig(R)} [Ω]`, placeholder: "例: 36" },
              { key: "I1", label: "電流 I₁", unit: "A", answer: I1, displayAns: `${fmtSig(I1)} [A]`, placeholder: "例: 4.0" }
            ],
            solutionHtml: `$R = ${fmtSig(R12)} + ${R3} = \\mathbf{${fmtSig(R)}\\ [\\Omega]}$、$I = ${fmtSig(I)}\\ \\mathrm{A}$、$I_1 = \\mathbf{${fmtSig(I1)}\\ \\mathrm{[A]}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：抵抗回路 & 電流アニメ",
        description: "抵抗値を変えると分流の速さと傾きがリアルタイム変化！",
        params: [
          { key: "R1", label: "R₁ [Ω]", defaultVal: 30, min: 5, max: 100, step: 5 },
          { key: "R2", label: "R₂ [Ω]", defaultVal: 20, min: 5, max: 100, step: 5 },
          { key: "R3", label: "R₃ [Ω]", defaultVal: 24, min: 5, max: 100, step: 1 },
          { key: "V", label: "電源 V [V]", defaultVal: 360, min: 30, max: 500, step: 10 }
        ],
        compute(v) {
          const R12 = (v.R1 * v.R2) / (v.R1 + v.R2);
          const R = R12 + v.R3;
          const I = v.V / R;
          const I1 = (v.V - v.R3 * I) / v.R1;
          const I2 = (v.V - v.R3 * I) / v.R2;
          return {
            summaryRows: [
              { label: "R₁₂ / 全体 R", value: `${fmtSig(R12)} / ${fmtSig(R)} Ω` },
              { label: "全電流 I = I_P", value: `${fmtSig(I)} [A]` },
              { label: "I₁ / I₂", value: `${fmtSig(I1)} / ${fmtSig(I2)} A` }
            ],
            notes: ["R₁ と R₂ には抵抗の逆比で電流が流れます。"],
            visualOverrides: { R1: v.R1, R2: v.R2, R3: v.R3, V: v.V, I1, I2 }
          };
        }
      }
    },
    {
      id: "9-2",
      week: 9,
      number: 2,
      title: "キルヒホッフの法則（2電源・4抵抗）",
      subtitle: "合流式1本＋ループ2本＝ただの連立方程式！",
      difficulty: "★★★",
      tags: ["キルヒホッフ", "連立方程式", "消費電力"],
      statement:
        "$E_1=2.0\\ \\mathrm{V}, E_2=4.0\\ \\mathrm{V}$、$R_1=5.0\\ \\Omega, R_2=10.0\\ \\Omega, R_3=2.0\\ \\Omega, R_4=2.0\\ \\Omega$ が接続されている。(1) $I_1, I_2, I_3$、(2) $V_B - V_A$、(3) $R_2$ の消費電力 $P$ を求めよ。",
      monkeySummary:
        "電池は上る（$+E$）、抵抗は流れに沿えば下る（$-IR$）・逆らえば上る（$+IR$）！1周してゼロに戻る式を2本立てろウキ！",
      formulas: ["\\sum I_{\\text{入}} = \\sum I_{\\text{出}}", "\\sum (E - IR) = 0", "P = I_2(V_A - V_B)"],
      traps: ["$R_2$ の消費電力は丸め前の $I_2 = 28/110 \\approx 0.2545\\ \\mathrm{A}$ を使うと $0.65\\ \\mathrm{[W]}$！"],
      steps: [
        {
          stepNo: 1,
          title: "3本の式を立てる（第1法則＋第2法則×2）",
          visualState: { mode: "loops" },
          monkeyTip: "未知数が3つだから式も3つ！点Bに $I_1, I_2$ が入り $I_3$ が出る。",
          explanationHtml: `
            <ul>
              <li>点B：$I_3 = I_1 + I_2$</li>
              <li>下ループ：$E_2 + (-I_2 R_2 - I_3(R_3+R_4)) = 0$</li>
              <li>上ループ：$E_1 + (I_1 R_1 - I_2 R_2) = 0$</li>
            </ul>
            <div class="step-math-block">$$4I_1 + 14I_2 = 4,\\qquad -5I_1 + 10I_2 = 2$$</div>
          `,
          blanks: [
            { label: "(a) I₃", type: "formula", answerTex: "I_1 + I_2" },
            { label: "(b) 下ループの項", type: "formula", answerTex: "-I_2 R_2 - I_3(R_3+R_4)" },
            { label: "(c) 上ループの項", type: "formula", answerTex: "I_1 R_1 - I_2 R_2" }
          ]
        },
        {
          stepNo: 2,
          title: "連立方程式を解いて電位差と消費電力を出す",
          visualState: { mode: "solve" },
          monkeyTip: "丸める前の $0.2545\\cdots$ をそのまま使って $P = 0.65\\ [\\mathrm{W}]$！",
          explanationHtml: `
            <ul>
              <li>$I_1 = 12/110 \\approx 0.11\\ \\mathrm{[A]}$、$I_2 = 28/110 \\approx 0.25\\ \\mathrm{[A]}$、$I_3 = 40/110 \\approx 0.36\\ \\mathrm{[A]}$</li>
              <li>$V_B - V_A = -I_2 R_2 = -2.545 \\to -2.5\\ \\mathrm{[V]}$</li>
              <li>$P = 0.2545 \\times 2.545 = 0.648 \\to 0.65\\ \\mathrm{[W]}$</li>
            </ul>
          `,
          blanks: [
            { label: "(d) I₁", type: "value", answerTex: "0.11\\ \\mathrm{[A]}" },
            { label: "(e) I₂", type: "value", answerTex: "0.25\\ \\mathrm{[A]}" },
            { label: "(f) I₃", type: "value", answerTex: "0.36\\ \\mathrm{[A]}" },
            { label: "(g) 降下する大きさ", type: "formula", answerTex: "I_2 R_2" },
            { label: "(h) V_B − V_A の式", type: "formula", answerTex: "-I_2 R_2" },
            { label: "(i) V_B − V_A", type: "value", answerTex: "-2.5\\ \\mathrm{[V]}" },
            { label: "(j) P の式", type: "formula", answerTex: "I_2(V_A - V_B)" },
            { label: "(k) 消費電力 P", type: "value", answerTex: "0.65\\ \\mathrm{[W]}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const E1 = useDefault ? 2 : pick([1, 2, 3]);
          const E2 = useDefault ? 4 : pick([4, 5, 6]);
          const R1 = useDefault ? 5 : pick([4, 5, 6]);
          const R2 = useDefault ? 10 : pick([8, 10, 12]);
          const R3 = 2, R4 = 2;
          const R34 = R3 + R4;
          const det = R34 * R2 + R1 * (R2 + R34);
          const I1 = (E2 * R2 - E1 * (R2 + R34)) / det;
          const I2 = (R34 * E1 + R1 * E2) / det;
          const I3 = I1 + I2;
          const P = I2 * I2 * R2;
          return {
            promptHtml: `$E_1=${E1}\\ \\mathrm{V}, E_2=${E2}\\ \\mathrm{V}$、$R_1=${R1}\\ \\Omega, R_2=${R2}\\ \\Omega, R_3=R_4=2\\ \\Omega$ のとき、$I_2, I_3, P(R_2)$ を求めよ。`,
            hint: `連立式：$${R34}I_1 + ${R2 + R34}I_2 = ${E2}$、$-${R1}I_1 + ${R2}I_2 = ${E1}$！`,
            fields: [
              { key: "I2", label: "電流 I₂", unit: "A", answer: I2, displayAns: `${fmtSig(I2)} [A]`, placeholder: "例: 0.25" },
              { key: "I3", label: "電流 I₃", unit: "A", answer: I3, displayAns: `${fmtSig(I3)} [A]`, placeholder: "例: 0.36" },
              { key: "P", label: "消費電力 P", unit: "W", answer: P, displayAns: `${fmtSig(P)} [W]`, placeholder: "例: 0.65" }
            ],
            solutionHtml: `$I_1 = ${fmtSig(I1)}\\ \\mathrm{A}$、$I_2 = \\mathbf{${fmtSig(I2)}\\ \\mathrm{A}}$、$I_3 = \\mathbf{${fmtSig(I3)}\\ \\mathrm{A}}$、$P = \\mathbf{${fmtSig(P)}\\ \\mathrm{W}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：キルヒホッフ自動ソルバー",
        description: "電池・抵抗を動かして合流電流をアニメで確認。",
        params: [
          { key: "E1", label: "E₁ [V]", defaultVal: 2, min: 0, max: 12, step: 0.5 },
          { key: "E2", label: "E₂ [V]", defaultVal: 4, min: 0, max: 12, step: 0.5 },
          { key: "R1", label: "R₁ [Ω]", defaultVal: 5, min: 1, max: 20, step: 1 },
          { key: "R2", label: "R₂ [Ω]", defaultVal: 10, min: 1, max: 20, step: 1 },
          { key: "R3", label: "R₃ [Ω]", defaultVal: 2, min: 1, max: 10, step: 1 },
          { key: "R4", label: "R₄ [Ω]", defaultVal: 2, min: 1, max: 10, step: 1 }
        ],
        compute(v) {
          const R34 = v.R3 + v.R4;
          const det = R34 * v.R2 + v.R1 * (v.R2 + R34);
          const I1 = (v.E2 * v.R2 - v.E1 * (v.R2 + R34)) / det;
          const I2 = (R34 * v.E1 + v.R1 * v.E2) / det;
          const I3 = I1 + I2;
          return {
            summaryRows: [
              { label: "I₁ / I₂ / I₃", value: `${fmtSig(I1)} / ${fmtSig(I2)} / ${fmtSig(I3)} A` },
              { label: "V_B − V_A", value: `${fmtSig(-I2 * v.R2)} [V]` },
              { label: "消費電力 P (R₂)", value: `${fmtSig(I2 * I2 * v.R2)} [W]` }
            ],
            notes: [I1 < 0 ? "I₁が負＝実際は右→左に流れています。" : "3つとも正＝仮定通りの向きです。"],
            visualOverrides: { I1, I2, I3 }
          };
        }
      }
    },
    {
      id: "9-3",
      week: 9,
      number: 3,
      title: "ニクロム線の抵抗とジュール熱",
      subtitle: "mm・μm・cm・分を真っ先に m と 秒 へ直すだけ！",
      difficulty: "★☆☆",
      tags: ["単位変換", "ジュール熱", "頻出"],
      statement:
        "ニクロム線（$\\rho = 9.8\\times 10^{-6}\\ \\Omega\\cdot\\mathrm{m}$）に $I = 2.0\\ \\mathrm{A}$ を $t = 1.5$ 分流す。(1) $r=0.50\\ \\mathrm{mm}, L=1.5\\ \\mathrm{m}$、(2) $r=0.050\\ \\mathrm{mm}, L=1.5\\ \\mathrm{m}$、(3) $r=50\\ \\mu\\mathrm{m}, L=15\\ \\mathrm{cm}$ の $R$ と $Q$ を求めよ。",
      monkeySummary:
        "半径が $1/10$ なら抵抗は $100$ 倍！$1.5$ 分＝$90$ 秒！単位だけ揃えれば瞬殺ウキ！",
      formulas: ["R = \\rho\\frac{L}{\\pi r^2}", "Q = RI^2 t = \\rho\\frac{L}{\\pi r^2}I^2 t"],
      traps: ["$1\\ \\mu\\mathrm{m} = 10^{-6}\\ \\mathrm{m}$、$1.5\\ \\text{分} = 90\\ \\mathrm{s}$！", "$Q$ は丸め前の $R$ を使う！"],
      steps: [
        {
          stepNo: 1,
          title: "(1)〜(3) 単位変換して比で一気に片付ける",
          visualState: { mode: "wire" },
          monkeyTip: "(2)の $0.050\\ \\mathrm{mm}$ と (3)の $50\\ \\mu\\mathrm{m}$ は同じ太さ！長さ $1/10$ だけ。",
          explanationHtml: `
            <div class="step-math-block">$$R_1 = 9.8\\times 10^{-6}\\frac{1.5}{\\pi(5.0\\times 10^{-4})^2} = 18.72 \\to 19\\ [\\Omega]$$</div>
            <div class="step-math-block">$$Q_1 = 18.72 \\times 2.0^2 \\times 90 = 6.74\\times 10^3 \\to 6.7\\times 10^3\\ [\\mathrm{J}]$$</div>
          `,
          blanks: [
            { label: "(a) R の公式", type: "formula", answerTex: "\\rho\\frac{L}{\\pi r^2}" },
            { label: "(b) (1) R", type: "value", answerTex: "19\\ \\mathrm{[\\Omega]}" },
            { label: "(c) Q の公式", type: "formula", answerTex: "\\rho\\frac{L}{\\pi r^2}I^2 t" },
            { label: "(d) (1) Q", type: "value", answerTex: "6.7\\times 10^3\\ \\mathrm{[J]}" },
            { label: "(e) (2) R", type: "value", answerTex: "1.9\\times 10^3\\ \\mathrm{[\\Omega]}" },
            { label: "(f) (2) Q", type: "value", answerTex: "6.7\\times 10^5\\ \\mathrm{[J]}" },
            { label: "(g) (3) R", type: "value", answerTex: "1.9\\times 10^2\\ \\mathrm{[\\Omega]}" },
            { label: "(h) (3) Q", type: "value", answerTex: "6.7\\times 10^4\\ \\mathrm{[J]}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const r = useDefault ? 0.5 : pick([0.2, 0.5, 1.0]);
          const L = useDefault ? 1.5 : pick([1.0, 1.5, 2.0, 3.0]);
          const I = useDefault ? 2.0 : pick([1.0, 2.0, 3.0]);
          const tMin = useDefault ? 1.5 : pick([1.0, 1.5, 2.0]);
          const rM = r * 1e-3;
          const tS = tMin * 60;
          const R = 9.8e-6 * (L / (Math.PI * rM * rM));
          const Q = R * I * I * tS;
          return {
            promptHtml: `半径 $r=${r}\\ \\mathrm{mm}$、長さ $L=${L}\\ \\mathrm{m}$ のニクロム線に $I=${I}\\ \\mathrm{A}$ を $t=${tMin}$ 分流したときの抵抗 $R$ と発熱 $Q$ を求めよ（$\\rho=9.8\\times 10^{-6}$）。`,
            hint: `$r = ${fmtSig(rM)}\\ \\mathrm{m}$、$t = ${tS}\\ \\mathrm{s}$ に変換！`,
            fields: [
              { key: "R", label: "抵抗 R", unit: "Ω", answer: R, displayAns: `${fmtSig(R)} [Ω]`, placeholder: "例: 19" },
              { key: "Q", label: "発熱 Q", unit: "J", answer: Q, displayAns: `${fmtSig(Q)} [J]`, placeholder: "例: 6.7e3" }
            ],
            solutionHtml: `$R = \\mathbf{${fmtSig(R)}\\ [\\Omega]}$、$Q = RI^2 t = \\mathbf{${fmtSig(Q)}\\ [\\mathrm{J}]}$`
          };
        }
      },
      simulator: {
        title: "自由実験：ニクロム線赤熱シミュレーター",
        description: "細く・長くすると熱波が激しく立ち上ります！",
        params: [
          { key: "r", label: "半径 r", defaultVal: 0.5, min: 0.05, max: 2.0, step: 0.05 },
          { key: "rUnit", label: "r の単位", defaultVal: "mm", choices: [{ label: "mm", value: "mm" }, { label: "μm", value: "um" }] },
          { key: "L", label: "長さ L", defaultVal: 1.5, min: 0.1, max: 5.0, step: 0.1 },
          { key: "lUnit", label: "L の単位", defaultVal: "m", choices: [{ label: "m", value: "m" }, { label: "cm", value: "cm" }] },
          { key: "I", label: "電流 I [A]", defaultVal: 2.0, min: 0.5, max: 10, step: 0.5 },
          { key: "tMin", label: "時間 t [分]", defaultVal: 1.5, min: 0.5, max: 10, step: 0.5 }
        ],
        compute(v) {
          const rM = v.rUnit === "um" ? v.r * 1e-6 : v.r * 1e-3;
          const lM = v.lUnit === "cm" ? v.L * 1e-2 : v.L;
          const tS = v.tMin * 60;
          const R = 9.8e-6 * (lM / (Math.PI * rM * rM));
          const Q = R * v.I * v.I * tS;
          return {
            summaryRows: [
              { label: "SI変換 r / L / t", value: `${fmtSig(rM)}m / ${fmtSig(lM)}m / ${tS}s` },
              { label: "抵抗 R", value: `${fmtSig(R)} [Ω]` },
              { label: "ジュール熱 Q", value: `${fmtSig(Q)} [J]` }
            ],
            notes: ["丸め前の R を使って Q を計算しています。"],
            visualOverrides: { rNorm: Math.min(1, rM / 0.001), lNorm: Math.min(1, lM / 5), heat: Math.min(1, R / 100) }
          };
        }
      }
    },
    {
      id: "9-4",
      week: 9,
      number: 4,
      title: "キャパシターを含む直流回路（直後 vs 十分時間後）",
      subtitle: "直後は「ただの導線」、十分時間後は「断線」！合言葉これだけ。",
      difficulty: "★★☆",
      tags: ["RC回路", "過渡現象", "超頻出"],
      statement:
        "$E=6.0\\ \\mathrm{V}, C=500\\ \\mu\\mathrm{F}, R_1=4.0\\ \\Omega, R_2=2.0\\ \\Omega$（$R_1$ と $C$ が並列、$R_2$ が直列）。(1) 閉じた直後、(2) 十分時間後の $I_1, I_2, I_3$、(3) (2)のとき $C$ の電荷 $Q$ を求めよ。",
      monkeySummary:
        "空っぽの $C$ は最初「素通りOKの近道（$I_1=0$）」、満タンになったら「通行止め（$I_3=0$）」！",
      formulas: ["\\text{直後}:\\ V_{AB}=0", "\\text{十分後}:\\ I_3=0", "Q = CV_{AB} = CI_1 R_1"],
      traps: ["(3)の電圧は電源 $E$ ではなく、並列相方の $R_1$ の電圧 $V_{AB} = I_1 R_1$！"],
      steps: [
        {
          stepNo: 1,
          title: "キルヒホッフの式と「閉じた直後」",
          visualState: { mode: "t0" },
          monkeyTip: "空の $C$ は近道だから電流はぜんぶ上ルート！",
          explanationHtml: `<p>直後は $V_{AB}=0$ なので $I_1 = 0$、$I_2 = I_3 = \\frac{E}{R_2} = \\frac{6.0}{2.0} = 3.0\\ [\\mathrm{A}]$。</p>`,
          blanks: [
            { label: "(a) I₂", type: "formula", answerTex: "I_1 + I_3" },
            { label: "(b) 第2法則の項", type: "formula", answerTex: "-I_1 R_1 - I_2 R_2" },
            { label: "(c) V_AB・I₁", type: "value", answerTex: "0" },
            { label: "(d) E − ( ) = 0", type: "formula", answerTex: "I_2 R_2" },
            { label: "(e) I₂ の式", type: "formula", answerTex: "\\frac{E}{R_2}" },
            { label: "(f) I₂ [A]", type: "value", answerTex: "3.0" },
            { label: "(g) I₃ [A]", type: "value", answerTex: "3.0" }
          ]
        },
        {
          stepNo: 2,
          title: "「十分時間後」と蓄えられる電荷 Q",
          visualState: { mode: "tinf" },
          monkeyTip: "満タンで上ルートが通行止め！ただの $R_1+R_2$ 直列回路だ。",
          explanationHtml: `
            <p>$I_3=0$ より $I_1=I_2=\\frac{6.0}{4.0+2.0}=1.0\\ [\\mathrm{A}]$、$V_{AB}=1.0\\times 4.0=4.0\\ [\\mathrm{V}]$。</p>
            <div class="step-math-block">$$Q = 500\\times 10^{-6}\\times 4.0 = 2.0\\times 10^{-3}\\ [\\mathrm{C}]$$</div>
          `,
          blanks: [
            { label: "(h) E − ( ) = 0", type: "formula", answerTex: "I_1(R_1+R_2)" },
            { label: "(i) I₁ の式", type: "formula", answerTex: "\\frac{E}{R_1+R_2}" },
            { label: "(j) I₁ [A]", type: "value", answerTex: "1.0" },
            { label: "(k) I₂ [A]", type: "value", answerTex: "1.0" },
            { label: "(l) Q の式", type: "formula", answerTex: "CV_{AB}" },
            { label: "(m) Q [C]", type: "value", answerTex: "2.0\\times 10^{-3}\\ \\mathrm{[C]}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const E = useDefault ? 6 : pick([6, 9, 12]);
          const C = useDefault ? 500 : pick([200, 400, 500, 1000]);
          const R1 = useDefault ? 4 : pick([3, 4, 6]);
          const R2 = useDefault ? 2 : pick([2, 3, 4]);
          const I2_0 = E / R2;
          const I1_inf = E / (R1 + R2);
          const Q = C * 1e-6 * I1_inf * R1;
          return {
            promptHtml: `$E=${E}\\ \\mathrm{V}, C=${C}\\ \\mu\\mathrm{F}, R_1=${R1}\\ \\Omega, R_2=${R2}\\ \\Omega$ のとき、(1) 直後の $I_2$、(2) 十分後の $I_1$、(3) 十分後の電荷 $Q$ を求めよ。`,
            hint: `直後は $R_2$ だけ（$E/R_2$）、十分後は $R_1+R_2$（$E/(R_1+R_2)$）。$Q$ は $R_1$ の電圧を使う！`,
            fields: [
              { key: "i0", label: "直後の I₂", unit: "A", answer: I2_0, displayAns: `${fmtSig(I2_0)} [A]`, placeholder: "例: 3.0" },
              { key: "iInf", label: "十分後の I₁", unit: "A", answer: I1_inf, displayAns: `${fmtSig(I1_inf)} [A]`, placeholder: "例: 1.0" },
              { key: "Q", label: "十分後の電荷 Q", unit: "C", answer: Q, displayAns: `${fmtSig(Q)} [C]`, placeholder: "例: 2.0e-3" }
            ],
            solutionHtml: `直後 $I_2 = \\mathbf{${fmtSig(I2_0)}\\ \\mathrm{A}}$、十分後 $I_1 = \\mathbf{${fmtSig(I1_inf)}\\ \\mathrm{A}}$、$Q = \\mathbf{${fmtSig(Q)}\\ \\mathrm{C}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：直後 / 十分後アニメ切替",
        description: "電流ルートが切り替わる様子を確認しよう。",
        params: [
          { key: "phase", label: "時刻の状態", defaultVal: "inf", choices: [{ label: "閉じた直後 (t=0)", value: "t0" }, { label: "十分時間後 (t→∞)", value: "inf" }] },
          { key: "E", label: "E [V]", defaultVal: 6, min: 1, max: 24, step: 1 },
          { key: "C", label: "C [μF]", defaultVal: 500, min: 100, max: 2000, step: 100 },
          { key: "R1", label: "R₁ [Ω]", defaultVal: 4, min: 1, max: 20, step: 1 },
          { key: "R2", label: "R₂ [Ω]", defaultVal: 2, min: 1, max: 20, step: 1 }
        ],
        compute(v) {
          if (v.phase === "t0") {
            const I2 = v.E / v.R2;
            return {
              summaryRows: [{ label: "I₁ / I₂ / I₃", value: `0 / ${fmtSig(I2)} / ${fmtSig(I2)} A` }, { label: "電荷 Q", value: "0 [C]" }],
              notes: ["閉じた直後は C が導線と同じなので R₁ に電流は流れません。"],
              visualOverrides: { phase: "t0", I1: 0, I2, I3: I2 }
            };
          }
          const I1 = v.E / (v.R1 + v.R2);
          const VAB = I1 * v.R1;
          const Q = v.C * 1e-6 * VAB;
          return {
            summaryRows: [{ label: "I₁ = I₂ / I₃", value: `${fmtSig(I1)} A / 0 A` }, { label: "V_AB / Q", value: `${fmtSig(VAB)} V / ${fmtSig(Q)} C` }],
            notes: ["十分時間後は C が断線と同じになります。"],
            visualOverrides: { phase: "inf", I1, I2: I1, I3: 0, VAB, Q }
          };
        }
      }
    }
  );
})();
