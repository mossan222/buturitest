/* =========================================================
   物理学II 後期テスト攻略データ: 第12回 + 公式チートシート
   （インラインKaTeX整形 + 実戦ドリル搭載）
   ========================================================= */
(function () {
  const App = window.PhysicsApp;
  const { fmtSig, pick } = App.helpers;

  App.weekMeta.push({ week: 12, label: "第12回", topic: "コイル・RC/LC", color: "#1e3a8a", soft: "#eff6ff", border: "#bfdbfe" });

  App.problems.push(
    {
      id: "12-1",
      week: 12,
      number: 1,
      title: "一様磁場中で回転する1巻きコイル",
      subtitle: "$\\cos(\\omega t)$ → 微分して $\\sin(\\omega t)$ → 半回転で積分したら面積は $2BS/R$！",
      difficulty: "★★☆",
      tags: ["電磁誘導", "積分", "平均電流"],
      statement:
        "面積 $S$・抵抗 $R$ の1巻きコイルを磁束密度 $B$ 中で角速度 $\\omega$ で $\\varphi=0\\to\\pi$ まで回転させる。(1) 電流 $|I|$、(2) 電気量 $Q$、(3) 平均値 $\\langle I\\rangle$ を求めよ。",
      monkeySummary: "実は $Q = 2BS/R$ には速さ $\\omega$ が入らない！ゆっくり回しても速く回しても合計電気量は同じだウキ！",
      formulas: ["\\Phi = BS\\cos(\\omega t)", "|V| = BS\\omega\\sin(\\omega t)", "Q = \\frac{2BS}{R}"],
      traps: ["$\\varphi = \\pi$ の時刻は $t = \\pi/\\omega$。$\\int_0^{\\pi/\\omega}\\sin(\\omega t)dt = 2/\\omega$ で $\\omega$ が約分される！"],
      steps: [
        {
          stepNo: 1,
          title: "(1) 磁束 Φ → 起電力 |V| → 電流 |I|",
          visualState: { mode: "rotate" },
          monkeyTip: "$t=0$ で磁束最大の向きだから $\\Phi = BS\\cos(\\omega t)$！",
          explanationHtml: `<div class="step-math-block">$$|I| = \\frac{|V|}{R} = \\frac{BS\\omega\\sin(\\omega t)}{R}$$</div>`,
          blanks: [
            { label: "(a) 磁束 Φ", type: "formula", answerTex: "BS\\cos(\\omega t)" },
            { label: "(b) |V| の定義", type: "formula", answerTex: "\\frac{d\\Phi}{dt}" },
            { label: "(c) |V|", type: "formula", answerTex: "BS\\omega\\sin(\\omega t)" },
            { label: "(d) オームの法則", type: "formula", answerTex: "\\frac{|V|}{R}" },
            { label: "(e) |I|", type: "formula", answerTex: "\\frac{BS\\omega\\sin(\\omega t)}{R}" }
          ]
        },
        {
          stepNo: 2,
          title: "(2)(3) 半回転 (t=π/ω) の電気量 Q と平均電流 ⟨I⟩",
          visualState: { mode: "area" },
          monkeyTip: "半回転の面積は $2BS/R$！かかった時間 $\\pi/\\omega$ で割れば平均値完成。",
          explanationHtml: `
            <div class="step-math-block">$$Q = \\int_0^{\\pi/\\omega}\\frac{BS\\omega\\sin(\\omega t)}{R}\\,dt = \\frac{2BS}{R}$$</div>
            <div class="step-math-block">$$\\langle I\\rangle = \\frac{Q}{\\pi/\\omega} = \\frac{2BS\\omega}{\\pi R}$$</div>
          `,
          blanks: [
            { label: "(f) 半回転の時刻", type: "formula", answerTex: "\\pi/\\omega" },
            { label: "(g) 電気量 Q", type: "formula", answerTex: "\\frac{2BS}{R}" },
            { label: "(h) 平均電流 ⟨I⟩", type: "formula", answerTex: "\\frac{2BS\\omega}{\\pi R}" }
          ]
        }
      ],
      simulator: {
        title: "回転コイル連続アニメ速度調整",
        description: "上の回転コイルアニメで 90° の瞬間に電流が最大になる様子を見よう！",
        params: [{ key: "speed", label: "回転スピード倍率", defaultVal: 1.0, min: 0.3, max: 3.0, step: 0.1 }],
        compute(v) {
          return {
            summaryRows: [{ label: "φ=0°", value: "Φ最大・|I|=0" }, { label: "φ=90°", value: "Φ=0・|I|最大！" }, { label: "面積 Q", value: "2BS / R（ωに依存せず一定）" }],
            notes: ["スピードを変えても1回の半回転で流れる電気量 Q は変わりません。"],
            visualOverrides: { speed: v.speed }
          };
        }
      }
    },
    {
      id: "12-2",
      week: 12,
      number: 2,
      title: "ソレノイドコイルの自己インダクタンスと磁気エネルギー",
      subtitle: "$n=N/x$ の入れ替えと $\\mathrm{cm^2 \\to 10^{-4}\\ m^2}$ 変換だけ！",
      difficulty: "★☆☆",
      tags: ["自己インダクタンス", "磁気エネルギー", "単位変換"],
      statement:
        "長さ $x=0.20\\ \\mathrm{m}$、断面積 $S=3.0\\ \\mathrm{cm^2}$、巻き数 $N=4000$ のソレノイドコイルについて、(1) 文字式 $L$、(2) 数値 $L$、(3) $I=2.0\\ \\mathrm{A}$ のときのエネルギー $U$ を求めよ。",
      monkeySummary: "また出たぞ「$\\mathrm{cm^2 = 10^{-4}\\ m^2}$」！エネルギーは $\\frac{1}{2}CV^2$ の親戚「$\\frac{1}{2}LI^2$」ウキ！",
      formulas: ["L = \\mu_0 n^2 x S = \\frac{\\mu_0 N^2 S}{x}", "U = \\frac{1}{2}LI^2"],
      traps: ["$S = 3.0\\ \\mathrm{cm^2} = 3.0\\times 10^{-4}\\ \\mathrm{m^2}$！", "$U$ は丸め前の $L$（$0.03016\\ \\mathrm{H}$）を使う！"],
      steps: [
        {
          stepNo: 1,
          title: "文字式導出 → 数値代入（cm²を忘れるな）",
          visualState: { mode: "solenoid" },
          monkeyTip: "$N$ は2乗！$4000^2 = 1.6\\times 10^7$ だから指数だけ慎重にな。",
          explanationHtml: `
            <div class="step-math-block">$$L = 4\\pi\\times 10^{-7}\\frac{4000^2\\times 3.0\\times 10^{-4}}{0.20} = 3.016\\times 10^{-2} \\to 3.0\\times 10^{-2}\\ [\\mathrm{H}]$$</div>
            <div class="step-math-block">$$U = \\frac{1}{2}(3.016\\times 10^{-2})(2.0)^2 = 6.032\\times 10^{-2} \\to 6.0\\times 10^{-2}\\ [\\mathrm{J}]$$</div>
          `,
          blanks: [
            { label: "(a) 磁束 Φ", type: "formula", answerTex: "\\mu_0 nIS" },
            { label: "(b) 全巻き数 N", type: "formula", answerTex: "nx" },
            { label: "(c) L (n表記)", type: "formula", answerTex: "\\mu_0 n^2 x S" },
            { label: "(d) L (N表記)", type: "formula", answerTex: "\\frac{\\mu_0 N^2 S}{x}" },
            { label: "(e) L [H]", type: "value", answerTex: "3.0\\times 10^{-2}\\ \\mathrm{[H]}" },
            { label: "(f) U の公式", type: "formula", answerTex: "\\frac{1}{2}LI^2" },
            { label: "(g) U [J]", type: "value", answerTex: "6.0\\times 10^{-2}\\ \\mathrm{[J]}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const x = useDefault ? 0.2 : pick([0.1, 0.2, 0.4, 0.5]);
          const S = useDefault ? 3.0 : pick([2.0, 3.0, 4.0, 5.0]);
          const N = useDefault ? 4000 : pick([2000, 3000, 4000, 5000]);
          const I = useDefault ? 2.0 : pick([1.0, 2.0, 3.0, 4.0]);
          const L = (4 * Math.PI * 1e-7 * N * N * (S * 1e-4)) / x;
          const U = 0.5 * L * I * I;
          return {
            promptHtml: `長さ $x=${x.toFixed(2)}\\ \\mathrm{m}$、断面積 $S=${S.toFixed(1)}\\ \\mathrm{cm^2}$、巻き数 $N=${N}$、電流 $I=${I.toFixed(1)}\\ \\mathrm{A}$ のとき、$L$ と $U$ を求めよ。`,
            hint: `$S = ${S.toFixed(1)}\\times 10^{-4}\\ \\mathrm{m^2}$！次に $L = \\mu_0 N^2 S/x$、$U = \\frac{1}{2}LI^2$。`,
            fields: [
              { key: "L", label: "自己インダクタンス L", unit: "H", answer: L, displayAns: `${fmtSig(L)} [H]`, placeholder: "例: 0.030" },
              { key: "U", label: "磁気エネルギー U", unit: "J", answer: U, displayAns: `${fmtSig(U)} [J]`, placeholder: "例: 0.060" }
            ],
            solutionHtml: `$L = \\mathbf{${fmtSig(L)}\\ \\mathrm{[H]}}$、$U = \\mathbf{${fmtSig(U)}\\ \\mathrm{[J]}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：ソレノイド計算機",
        description: "長さ・断面積(cm²)・巻き数・電流を変えて磁力線アニメと数値をチェック。",
        params: [
          { key: "x", label: "長さ x [m]", defaultVal: 0.2, min: 0.05, max: 1.0, step: 0.05 },
          { key: "S", label: "断面積 S [cm²]", defaultVal: 3.0, min: 0.5, max: 20, step: 0.5 },
          { key: "N", label: "巻き数 N [回]", defaultVal: 4000, min: 500, max: 10000, step: 500 },
          { key: "I", label: "電流 I [A]", defaultVal: 2.0, min: 0.5, max: 10, step: 0.5 }
        ],
        compute(v) {
          const L = (4 * Math.PI * 1e-7 * v.N * v.N * (v.S * 1e-4)) / v.x;
          const U = 0.5 * L * v.I * v.I;
          return {
            summaryRows: [{ label: "L", value: `${fmtSig(L)} [H]` }, { label: "U", value: `${fmtSig(U)} [J]` }],
            notes: ["巻き数 N を2倍にすると L と U は4倍！"],
            visualOverrides: { N: v.N, I: v.I }
          };
        }
      }
    },
    {
      id: "12-3",
      week: 12,
      number: 3,
      title: "相互インダクタンスと変圧器",
      subtitle: "$N^2$ が $N_1 N_2$ に変わるだけ！電圧は比例、電流は逆比。",
      difficulty: "★☆☆",
      tags: ["相互誘導", "変圧器", "電力保存"],
      statement:
        "透磁率 $\\mu$、長さ $l$、断面積 $S$ の鉄芯に一次 $N_1$ 回・二次 $N_2$ 回が巻かれている。(1) $|V_2|$、(2) $M$、(3) 二次電流 $I_2$ を求めよ。",
      monkeySummary: "電力 $I_1 V_1 = I_2 V_2$ が保存するから、電圧が2倍になったら電流は半分ウキ！",
      formulas: ["M = \\frac{\\mu N_1 N_2 S}{l}", "I_1 V_1 = I_2 V_2,\\quad \\frac{|V_2|}{|V_1|} = \\frac{N_2}{N_1}"],
      traps: ["$I_2$ の比は逆数の $\\frac{N_1}{N_2}$！ひっくり返し忘れ注意。"],
      steps: [
        {
          stepNo: 1,
          title: "(1)〜(3) 相互インダクタンス M と変圧比",
          visualState: { mode: "transformer" },
          monkeyTip: "一次側が作った磁束を、二次側の $N_2$ 回ぶんまとめてキャッチ！",
          explanationHtml: `<div class="step-math-block">$$M = \\frac{\\mu N_1 N_2 S}{l},\\qquad I_2 = \\frac{N_1}{N_2}I_1$$</div>`,
          blanks: [
            { label: "(a) n₁", type: "formula", answerTex: "N_1/l" },
            { label: "(b) Φ の分子", type: "formula", answerTex: "\\mu N_1 S" },
            { label: "(c) |V₂| の係数", type: "formula", answerTex: "N_2" },
            { label: "(d) dI₁/dt の係数", type: "formula", answerTex: "\\frac{\\mu N_1 N_2 S}{l}" },
            { label: "(e) 相互インダクタンス", type: "formula", answerTex: "M" },
            { label: "(f) M の式", type: "formula", answerTex: "\\frac{\\mu N_1 N_2 S}{l}" },
            { label: "(g) 二次側の電力", type: "formula", answerTex: "I_2 V_2" },
            { label: "(h) |V₂|/|V₁|", type: "formula", answerTex: "\\frac{N_2}{N_1}" },
            { label: "(i) I₂ の係数", type: "formula", answerTex: "\\frac{N_1}{N_2}" }
          ]
        }
      ],
      simulator: {
        title: "変圧器シミュレーター（巻き数比）",
        description: "一次・二次の巻き数を変えて電力保存をチェック。",
        params: [
          { key: "N1", label: "一次巻き数 N₁", defaultVal: 100, min: 20, max: 500, step: 20 },
          { key: "N2", label: "二次巻き数 N₂", defaultVal: 300, min: 20, max: 500, step: 20 },
          { key: "V1", label: "一次電圧 V₁ [V]", defaultVal: 100, min: 10, max: 240, step: 10 },
          { key: "I1", label: "一次電流 I₁ [A]", defaultVal: 3.0, min: 0.5, max: 10, step: 0.5 }
        ],
        compute(v) {
          const V2 = v.V1 * (v.N2 / v.N1);
          const I2 = v.I1 * (v.N1 / v.N2);
          return {
            summaryRows: [
              { label: "二次電圧 V₂", value: `${fmtSig(V2)} [V]` },
              { label: "二次電流 I₂", value: `${fmtSig(I2)} [A]` },
              { label: "電力 I₁V₁ = I₂V₂", value: `${fmtSig(v.V1 * v.I1)} [W]` }
            ],
            notes: ["電圧が N₂/N₁ 倍なら、電流は N₁/N₂ 倍になります。"],
            visualOverrides: { N1: v.N1, N2: v.N2, V1: v.V1, V2, I1: v.I1, I2 }
          };
        }
      }
    },
    {
      id: "12-4",
      week: 12,
      number: 4,
      title: "RC放電回路 & LC振動回路の微分方程式とエネルギー保存",
      subtitle: "RCは指数関数でスッと減り、LCは $\\cos^2+\\sin^2=1$ で永久シーソー！",
      difficulty: "★★★",
      tags: ["微分方程式", "LC振動", "エネルギー保存"],
      statement:
        "初期電荷 $Q_0$ の $C$ を (1) 抵抗 $R$、(2) コイル $L$ につなぐ。(1) $Q_1(t), I_1(t)$、(2) $Q_2(t), I_2(t)$、(3) $U_C + U_L$ が一定であることを示せ。",
      monkeySummary: "RCはお風呂の排水（$e^{-t/RC}$）！LCはコンデンサーとコイルのエネルギーキャッチボールだウキ！",
      formulas: [
        "Q_1(t) = Q_0 e^{-t/(RC)},\\quad I_1(t) = \\frac{Q_0}{RC}e^{-t/(RC)}",
        "Q_2(t) = Q_0\\cos\\left(\\frac{t}{\\sqrt{CL}}\\right),\\quad U_C+U_L=\\frac{Q_0^2}{2C}"
      ],
      traps: ["(1)は $I_1=-dQ_1/dt$、(2)は $I_2=+dQ_2/dt$（$-L dI_2/dt = Q_2/C$）。符号を混ぜない！"],
      steps: [
        {
          stepNo: 1,
          title: "(1) 図A：RC放電回路（変数分離 → 指数関数）",
          visualState: { mode: "rc" },
          monkeyTip: "$1/Q$ を積分すると $\\log Q$！肩に乗せて $Q_0 e^{-t/RC}$。",
          explanationHtml: `<div class="step-math-block">$$Q_1(t) = Q_0 e^{-\\frac{t}{RC}},\\qquad I_1(t) = \\frac{Q_0}{RC}e^{-\\frac{t}{RC}}$$</div>`,
          blanks: [
            { label: "(a) dQ₁/dt", type: "formula", answerTex: "\\frac{dQ_1(t)}{dt}" },
            { label: "(b) 抵抗記号", type: "formula", answerTex: "R" },
            { label: "(c) 電荷記号", type: "formula", answerTex: "Q_1(t)" },
            { label: "(d) 右辺係数", type: "formula", answerTex: "-\\frac{1}{RC}" },
            { label: "(e) 一般解", type: "formula", answerTex: "Ae^{-\\frac{t}{RC}}" },
            { label: "(f) A", type: "formula", answerTex: "Q_0" },
            { label: "(g) Q₁(t)", type: "formula", answerTex: "Q_0 e^{-\\frac{t}{RC}}" },
            { label: "(h) I₁(t)", type: "formula", answerTex: "\\frac{Q_0}{RC}e^{-\\frac{t}{RC}}" }
          ]
        },
        {
          stepNo: 2,
          title: "(2) 図B：LC振動回路（単振動型微分方程式）",
          visualState: { mode: "lc" },
          monkeyTip: "ばねの単振動と同じ！角振動数 $\\omega = 1/\\sqrt{CL}$ だ。",
          explanationHtml: `<div class="step-math-block">$$Q_2(t) = Q_0\\cos\\left(\\frac{1}{\\sqrt{CL}}t\\right),\\quad I_2(t) = -\\frac{Q_0}{\\sqrt{CL}}\\sin\\left(\\frac{1}{\\sqrt{CL}}t\\right)$$</div>`,
          blanks: [
            { label: "(i) I₂(t)", type: "formula", answerTex: "\\frac{dQ_2(t)}{dt}" },
            { label: "(j) コイル演算子", type: "formula", answerTex: "-L\\frac{d}{dt}" },
            { label: "(k) 電荷記号", type: "formula", answerTex: "Q_2(t)" },
            { label: "(l) ω²", type: "formula", answerTex: "1/CL" },
            { label: "(m) Q₂(0)", type: "formula", answerTex: "Q_0" },
            { label: "(n) θ", type: "value", answerTex: "0" },
            { label: "(o) A", type: "formula", answerTex: "Q_0" },
            { label: "(p) Q₂(t)", type: "formula", answerTex: "Q_0\\cos\\left(\\frac{1}{\\sqrt{CL}}t\\right)" },
            { label: "(q) I₂(t)", type: "formula", answerTex: "-\\frac{Q_0}{\\sqrt{CL}}\\sin\\left(\\frac{1}{\\sqrt{CL}}t\\right)" }
          ]
        },
        {
          stepNo: 3,
          title: "(3) エネルギー保存（cos² + sin² = 1 の快感！）",
          visualState: { mode: "lc" },
          monkeyTip: "$\\cos^2 + \\sin^2 = 1$ で $t$ が完全消滅！",
          explanationHtml: `<div class="step-math-block">$$U_C + U_L = \\frac{Q_0^2}{2C}\\cos^2(\\omega t) + \\frac{Q_0^2}{2C}\\sin^2(\\omega t) = \\frac{Q_0^2}{2C}$$</div>`,
          blanks: [
            { label: "(r) U_C の定義", type: "formula", answerTex: "\\frac{1}{2}\\frac{Q_2^2}{C}" },
            { label: "(s) U_C(t)", type: "formula", answerTex: "\\frac{Q_0^2}{2C}\\cos^2\\left(\\frac{1}{\\sqrt{CL}}t\\right)" },
            { label: "(t) U_L の定義", type: "formula", answerTex: "\\frac{1}{2}LI_2^2" },
            { label: "(u) U_L(t)", type: "formula", answerTex: "\\frac{Q_0^2}{2C}\\sin^2\\left(\\frac{1}{\\sqrt{CL}}t\\right)" },
            { label: "(v) U_C + U_L", type: "formula", answerTex: "\\frac{Q_0^2}{2C}" }
          ]
        }
      ],
      simulator: {
        title: "RC放電 vs LC振動シーソー実験",
        description: "上のアニメで U_C と U_L がシーソー運動しながら合計100%を保つ様子を見よう！",
        params: [
          { key: "mode", label: "回路モード", defaultVal: "lc", choices: [{ label: "図A: RC放電", value: "rc" }, { label: "図B: LC振動", value: "lc" }] }
        ],
        compute(v) {
          return {
            summaryRows: [
              { label: "現在のモード", value: v.mode === "rc" ? "RC 指数減衰" : "LC 永久振動シーソー" },
              { label: "エネルギー", value: v.mode === "rc" ? "抵抗で熱になって減少" : "U_C + U_L = 100% 保存！" }
            ],
            notes: [v.mode === "rc" ? "t = RC で約 37%（1/e）まで減ります。" : "Cが空になる瞬間、Lの磁場エネルギーが 100% になります。"],
            visualOverrides: { mode: v.mode }
          };
        }
      }
    }
  );

  // 公式＆単位変換チートシート
  App.cheatSheet = [
    {
      title: "単位変換（最優先暗記！）",
      wide: true,
      rows: [
        { name: "長さ mm / cm / μm", tex: "1\\,\\mathrm{mm}=10^{-3}\\,\\mathrm{m},\\ 1\\,\\mathrm{cm}=10^{-2}\\,\\mathrm{m},\\ 1\\,\\mu\\mathrm{m}=10^{-6}\\,\\mathrm{m}" },
        { name: "面積 cm²（超トラップ！）", tex: "1\\,\\mathrm{cm^2}=10^{-4}\\,\\mathrm{m^2}" },
        { name: "電気容量 μF / 電流 mA", tex: "1\\,\\mu\\mathrm{F}=10^{-6}\\,\\mathrm{F},\\ 1\\,\\mathrm{mA}=10^{-3}\\,\\mathrm{A}" },
        { name: "物理定数", tex: "k=9.0\\times10^9,\\ \\varepsilon_0=8.85\\times10^{-12},\\ \\mu_0=4\\pi\\times10^{-7}" }
      ]
    },
    {
      title: "第6・7回：電場・ガウス・電位",
      rows: [
        { name: "点電荷の電場 / 電位", tex: "|E|=\\frac{k|Q|}{d^2},\\ V=\\frac{kQ}{d}" },
        { name: "電位勾配", tex: "\\vec{E}=-\\left(\\frac{\\partial\\phi}{\\partial x},\\frac{\\partial\\phi}{\\partial y}\\right)" },
        { name: "ガウスの法則", tex: "\\iint |E_\\perp|dS=\\frac{Q_{\\text{内}}}{\\varepsilon_0}" }
      ]
    },
    {
      title: "第8回：キャパシター",
      rows: [
        { name: "平行板 / 金属板", tex: "C=\\varepsilon_r\\varepsilon_0\\frac{S}{d},\\ C=\\frac{\\varepsilon_0 S}{d-t}" },
        { name: "静電エネルギー", tex: "U=\\frac{1}{2}CV^2=\\frac{1}{2}QV=\\frac{Q^2}{2C}" },
        { name: "直列 / 並列", tex: "\\frac{1}{C}=\\sum\\frac{1}{C_i},\\ C=\\sum C_i" }
      ]
    },
    {
      title: "第9回：直流回路・RC",
      rows: [
        { name: "抵抗 / ジュール熱", tex: "R=\\rho\\frac{L}{\\pi r^2},\\ Q=RI^2t" },
        { name: "RC 直後 / 十分後", tex: "\\text{導線扱い}\\ /\\ \\text{断線扱い}" },
        { name: "RC 放電", tex: "Q(t)=Q_0 e^{-t/(RC)}" }
      ]
    },
    {
      title: "第10回：磁場・アンペール",
      rows: [
        { name: "直線電流（πあり）", tex: "H=\\frac{|I|}{2\\pi d},\\ B=\\frac{\\mu_0|I|}{2\\pi d}" },
        { name: "円形電流（πなし）", tex: "H=\\frac{|I|}{2a},\\ B=\\frac{\\mu_0|I|}{2a}" },
        { name: "円柱内 / 平行電流の力", tex: "B=\\frac{\\mu_0 I}{2\\pi a^2}r,\\ F=\\frac{\\mu_0|I_1||I_2|L}{2\\pi d}" }
      ]
    },
    {
      title: "第11・12回：電磁誘導・LC",
      wide: true,
      rows: [
        { name: "ファラデー / ローレンツ", tex: "V=-\\frac{d\\Phi}{dt},\\quad \\vec{F}=q\\vec{v}\\times\\vec{B}" },
        { name: "ソレノイド L / 相互 M / 磁気 U", tex: "L=\\frac{\\mu_0 N^2 S}{x},\\quad M=\\frac{\\mu N_1 N_2 S}{l},\\quad U=\\frac{1}{2}LI^2" },
        { name: "LC振動・エネルギー保存", tex: "\\omega=\\frac{1}{\\sqrt{CL}},\\quad U_C+U_L=\\frac{Q_0^2}{2C}" }
      ]
    }
  ];
})();
