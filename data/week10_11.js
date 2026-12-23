/* =========================================================
   物理学II 後期テスト攻略データ: 第10回・第11回
   （インラインKaTeX整形 + 実戦ドリル搭載）
   ========================================================= */
(function () {
  const App = window.PhysicsApp;
  const { fmtSig, pick } = App.helpers;

  App.weekMeta.push(
    { week: 10, label: "第10回", topic: "磁場・アンペール", color: "#7c3aed", soft: "#f5f3ff", border: "#ddd6fe" },
    { week: 11, label: "第11回", topic: "電磁誘導・ローレンツ", color: "#0d9488", soft: "#f0fdfa", border: "#99f6e4" }
  );

  App.problems.push(
    // =========================================================
    // 第10回
    // =========================================================
    {
      id: "10-1",
      week: 10,
      number: 1,
      title: "直線電流の磁場 |H| と磁束密度 |B|",
      subtitle: "円周 $2\\pi d$ で割るだけ！$\\mu_0$ を掛けると $2\\pi$ が消える。",
      difficulty: "★☆☆",
      tags: ["直線電流", "単位変換", "サービス問題"],
      statement:
        "長い直線導線に電流 $I$ が流れるとき、距離 $d$ の $|H|$ と $|B|$ を求めよ（$\\mu_0 = 4\\pi\\times 10^{-7}$）。(1) $5.0\\ \\mathrm{A}, 3.0\\ \\mathrm{m}$、(2) $6.0\\ \\mathrm{A}, 3.0\\ \\mathrm{cm}$、(3) $7.0\\ \\mathrm{mA}, 3.0\\ \\mathrm{mm}$。",
      monkeySummary:
        "直線電流の磁場は「1周の円周 $2\\pi d$」で割るだけ！$|B|$ は $\\mu_0 = 4\\pi\\times 10^{-7}$ と $2\\pi$ が約分されて $2\\times 10^{-7} I/d$ ウキ！",
      formulas: ["|H| = \\frac{|I|}{2\\pi d}", "|B| = \\frac{\\mu_0 |I|}{2\\pi d}"],
      traps: ["(3)は $\\mathrm{mA}$ と $\\mathrm{mm}$ が両方 $10^{-3}$！SI に直せばミスゼロ。"],
      steps: [
        {
          stepNo: 1,
          title: "単位を A・m に揃えて計算する",
          visualState: { mode: "straight_wire" },
          monkeyTip: "$H$ には $\\pi$ が残り、$B$ は $2\\times 10^{-7}$ にスッキリするぞ！",
          explanationHtml: `
            <ul>
              <li>(1) $H = \\frac{5.0}{2\\pi\\times 3.0} = 0.27\\ [\\mathrm{A/m}]$、$B = 3.3\\times 10^{-7}\\ [\\mathrm{T}]$</li>
              <li>(2) $d = 0.030\\ \\mathrm{m} \\implies H = 32\\ [\\mathrm{A/m}]$、$B = 4.0\\times 10^{-5}\\ [\\mathrm{T}]$</li>
              <li>(3) $H = 0.37\\ [\\mathrm{A/m}]$、$B = 4.7\\times 10^{-7}\\ [\\mathrm{T}]$</li>
            </ul>
          `,
          blanks: [
            { label: "(a) |H| の公式", type: "formula", answerTex: "\\frac{|I|}{2\\pi d}" },
            { label: "(b) (1) |H|", type: "value", answerTex: "0.27\\ \\mathrm{[A/m]}" },
            { label: "(c) |B| の公式", type: "formula", answerTex: "\\frac{\\mu_0 |I|}{2\\pi d}" },
            { label: "(d) (1) |B|", type: "value", answerTex: "3.3\\times 10^{-7}\\ \\mathrm{[T]}" },
            { label: "(e) (2) |H|", type: "value", answerTex: "32\\ \\mathrm{[A/m]}" },
            { label: "(f) (2) |B|", type: "value", answerTex: "4.0\\times 10^{-5}\\ \\mathrm{[T]}" },
            { label: "(g) (3) |H|", type: "value", answerTex: "0.37\\ \\mathrm{[A/m]}" },
            { label: "(h) (3) |B|", type: "value", answerTex: "4.7\\times 10^{-7}\\ \\mathrm{[T]}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const I = useDefault ? 6.0 : pick([3.0, 5.0, 6.0, 8.0, 9.0]);
          const d = useDefault ? 3.0 : pick([2.0, 3.0, 4.0, 5.0]);
          const dUnit = useDefault ? "cm" : pick(["m", "cm"]);
          const dM = dUnit === "cm" ? d * 1e-2 : d;
          const H = I / (2 * Math.PI * dM);
          const B = 4 * Math.PI * 1e-7 * H;
          return {
            promptHtml: `長い直線導線に $I = ${I.toFixed(1)}\\ \\mathrm{A}$ が流れている。距離 $d = ${d.toFixed(1)}\\ \\mathrm{${dUnit}}$ での $|H|$ と $|B|$ を求めよ。`,
            hint: `$d = ${fmtSig(dM)}\\ \\mathrm{m}$ として、$|H| = I/(2\\pi d)$、$|B| = 2\\times 10^{-7}\\times I/d$！`,
            fields: [
              { key: "H", label: "磁場 |H|", unit: "A/m", answer: H, displayAns: `${fmtSig(H)} [A/m]`, placeholder: "例: 32" },
              { key: "B", label: "磁束密度 |B|", unit: "T", answer: B, displayAns: `${fmtSig(B)} [T]`, placeholder: "例: 4.0e-5" }
            ],
            solutionHtml: `$|H| = \\mathbf{${fmtSig(H)}\\ \\mathrm{[A/m]}}$、$|B| = \\mathbf{${fmtSig(B)}\\ \\mathrm{[T]}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：直線電流の磁場",
        description: "電流 I と距離 d の単位を変えて検算しよう。",
        params: [
          { key: "I", label: "電流 I", defaultVal: 5.0, min: 0.5, max: 50, step: 0.5 },
          { key: "iUnit", label: "I の単位", defaultVal: "A", choices: [{ label: "A", value: "A" }, { label: "mA", value: "mA" }] },
          { key: "d", label: "距離 d", defaultVal: 3.0, min: 0.5, max: 50, step: 0.5 },
          { key: "dUnit", label: "d の単位", defaultVal: "m", choices: [{ label: "m", value: "m" }, { label: "cm", value: "cm" }, { label: "mm", value: "mm" }] }
        ],
        compute(v) {
          const iA = v.iUnit === "mA" ? v.I * 1e-3 : v.I;
          const dM = v.dUnit === "cm" ? v.d * 1e-2 : v.dUnit === "mm" ? v.d * 1e-3 : v.d;
          const H = iA / (2 * Math.PI * dM);
          const B = 4 * Math.PI * 1e-7 * H;
          return {
            summaryRows: [{ label: "|H|", value: `${fmtSig(H)} [A/m]` }, { label: "|B|", value: `${fmtSig(B)} [T]` }],
            notes: ["直線電流は分母に π が付きます（2πd）。"],
            visualOverrides: { iA, dM }
          };
        }
      }
    },
    {
      id: "10-2",
      week: 10,
      number: 2,
      title: "円形電流の中心の磁場 |H| と |B|",
      subtitle: "直線は $2\\pi d$、円形は $\\pi$ が取れて $2a$！",
      difficulty: "★☆☆",
      tags: ["円形電流", "単位変換", "暗記必須"],
      statement:
        "半径 $a$ の円形導線に電流 $I$ が流れるとき、中心 O の $|H|$ と $|B|$ を求めよ。(1) $5.0\\ \\mathrm{m}, 3.0\\ \\mathrm{A}$、(2) $5.0\\ \\mathrm{cm}, 3.0\\ \\mathrm{mA}$、(3) $5.0\\ \\mathrm{mm}, 3.0\\ \\mathrm{mA}$。",
      monkeySummary: "「丸い電流は分母に $\\pi$ なし（$I/2a$）！」これだけ指差し確認ウキ！",
      formulas: ["|H| = \\frac{|I|}{2a}", "|B| = \\frac{\\mu_0 |I|}{2a}"],
      traps: ["10-1 と逆に $H$ に $\\pi$ がなく、$B$ で $\\pi$ が残る！"],
      steps: [
        {
          stepNo: 1,
          title: "単位を A・m に直して 2a で割る",
          visualState: { mode: "loop_wire" },
          monkeyTip: "(3)は $\\mathrm{mA}$ と $\\mathrm{mm}$ で $10^{-3}$ が約分されるから (1) と同じ答え！",
          explanationHtml: `
            <ul>
              <li>(1) $H = 0.30\\ [\\mathrm{A/m}]$、$B = 3.8\\times 10^{-7}\\ [\\mathrm{T}]$</li>
              <li>(2) $H = 3.0\\times 10^{-2}\\ [\\mathrm{A/m}]$、$B = 3.8\\times 10^{-8}\\ [\\mathrm{T}]$</li>
              <li>(3) $H = 0.30\\ [\\mathrm{A/m}]$、$B = 3.8\\times 10^{-7}\\ [\\mathrm{T}]$</li>
            </ul>
          `,
          blanks: [
            { label: "(a) |H| の公式", type: "formula", answerTex: "\\frac{|I|}{2a}" },
            { label: "(b) (1) |H|", type: "value", answerTex: "0.30\\ \\mathrm{[A/m]}" },
            { label: "(c) |B| の公式", type: "formula", answerTex: "\\frac{\\mu_0 |I|}{2a}" },
            { label: "(d) (1) |B|", type: "value", answerTex: "3.8\\times 10^{-7}\\ \\mathrm{[T]}" },
            { label: "(e) (2) |H|", type: "value", answerTex: "3.0\\times 10^{-2}\\ \\mathrm{[A/m]}" },
            { label: "(f) (2) |B|", type: "value", answerTex: "3.8\\times 10^{-8}\\ \\mathrm{[T]}" },
            { label: "(g) (3) |H|", type: "value", answerTex: "0.30\\ \\mathrm{[A/m]}" },
            { label: "(h) (3) |B|", type: "value", answerTex: "3.8\\times 10^{-7}\\ \\mathrm{[T]}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const a = useDefault ? 5.0 : pick([2.0, 4.0, 5.0, 10.0]);
          const aUnit = useDefault ? "m" : pick(["m", "cm"]);
          const I = useDefault ? 3.0 : pick([2.0, 3.0, 4.0, 6.0]);
          const aM = aUnit === "cm" ? a * 1e-2 : a;
          const H = I / (2 * aM);
          const B = 4 * Math.PI * 1e-7 * H;
          return {
            promptHtml: `半径 $a = ${a.toFixed(1)}\\ \\mathrm{${aUnit}}$ の円形導線に $I = ${I.toFixed(1)}\\ \\mathrm{A}$ が流れるとき、中心の $|H|$ と $|B|$ を求めよ。`,
            hint: `$|H| = I / (2a)$（$\\pi$ なし！）、$|B| = 4\\pi\\times 10^{-7} |H|$。`,
            fields: [
              { key: "H", label: "磁場 |H|", unit: "A/m", answer: H, displayAns: `${fmtSig(H)} [A/m]`, placeholder: "例: 0.30" },
              { key: "B", label: "磁束密度 |B|", unit: "T", answer: B, displayAns: `${fmtSig(B)} [T]`, placeholder: "例: 3.8e-7" }
            ],
            solutionHtml: `$|H| = \\mathbf{${fmtSig(H)}\\ \\mathrm{[A/m]}}$、$|B| = \\mathbf{${fmtSig(B)}\\ \\mathrm{[T]}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：円形電流の磁場",
        description: "半径 a と電流 I の単位を変えて確認しよう。",
        params: [
          { key: "a", label: "半径 a", defaultVal: 5.0, min: 0.5, max: 50, step: 0.5 },
          { key: "aUnit", label: "a の単位", defaultVal: "m", choices: [{ label: "m", value: "m" }, { label: "cm", value: "cm" }, { label: "mm", value: "mm" }] },
          { key: "I", label: "電流 I", defaultVal: 3.0, min: 0.5, max: 50, step: 0.5 },
          { key: "iUnit", label: "I の単位", defaultVal: "A", choices: [{ label: "A", value: "A" }, { label: "mA", value: "mA" }] }
        ],
        compute(v) {
          const aM = v.aUnit === "cm" ? v.a * 1e-2 : v.aUnit === "mm" ? v.a * 1e-3 : v.a;
          const iA = v.iUnit === "mA" ? v.I * 1e-3 : v.I;
          const H = iA / (2 * aM);
          const B = 4 * Math.PI * 1e-7 * H;
          return {
            summaryRows: [{ label: "|H|", value: `${fmtSig(H)} [A/m]` }, { label: "|B|", value: `${fmtSig(B)} [T]` }],
            notes: ["円形電流の中心は 2a で割ります（π は入りません）。"],
            visualOverrides: { aM, iA }
          };
        }
      }
    },
    {
      id: "10-3",
      week: 10,
      number: 3,
      title: "太い円柱電流の磁束密度（アンペールの法則）",
      subtitle: "第6回ガウスとそっくり！外は $1/r$、中は面積比 $r^2/a^2$ で直線 $r/a^2$。",
      difficulty: "★★☆",
      tags: ["アンペールの法則", "比較暗記", "鉄板問題"],
      statement:
        "半径 $a$ の無限に長い円柱に一様な電流 $I$（$>0$）が流れている。(1) 円柱外（$r>a$）、(2) 円柱内（$r<a$）の磁束密度 $B$ を求めよ。",
      monkeySummary: "円周 $2\\pi r \\times B = \\mu_0 \\times$（輪っかの中の電流）！第6回の 2D 版だウキ！",
      formulas: ["\\oint_C B\\,ds = \\mu_0 I_{\\text{内}}", "j = \\frac{I}{\\pi a^2},\\quad I' = \\frac{r^2}{a^2}I"],
      traps: ["第6回（球）は体積 $r^3/a^3$、今回は円柱断面なので面積 $r^2/a^2$！"],
      steps: [
        {
          stepNo: 1,
          title: "外 (r > a) と内 (r < a) を一気に攻略",
          visualState: { mode: "ampere" },
          monkeyTip: "ガウスとアンペール、表で並べて見れば 100% 同じ形！",
          explanationHtml: `
            <div class="step-math-block">$$r > a:\\quad B\\cdot 2\\pi r = \\mu_0 I \\implies B = \\frac{\\mu_0 I}{2\\pi r}$$</div>
            <div class="step-math-block">$$r < a:\\quad B\\cdot 2\\pi r = \\mu_0 \\frac{r^2}{a^2}I \\implies B = \\frac{\\mu_0 I}{2\\pi a^2}r$$</div>
            <table class="compare-table">
              <thead><tr><th>項目</th><th>第6回 帯電球</th><th>第10回 円柱電流</th></tr></thead>
              <tbody>
                <tr><td>囲む図形</td><td>球面 $4\\pi r^2$</td><td>円周 $2\\pi r$</td></tr>
                <tr><td>内側の割合</td><td>体積 $(r/a)^3$</td><td>面積 $(r/a)^2$</td></tr>
                <tr><td>内側 $r&lt;a$</td><td>$\\propto r/a^3$</td><td>$\\propto r/a^2$</td></tr>
                <tr><td>外側 $r&gt;a$</td><td>$\\propto 1/r^2$</td><td>$\\propto 1/r$</td></tr>
              </tbody>
            </table>
          `,
          blanks: [
            { label: "(a) 閉曲線の長さ", type: "formula", answerTex: "2\\pi r" },
            { label: "(b) B (r > a)", type: "formula", answerTex: "\\frac{\\mu_0 I}{2\\pi r}" },
            { label: "(c) 電流密度 j", type: "formula", answerTex: "\\frac{I}{\\pi a^2}" },
            { label: "(d) 内側の電流 I'", type: "formula", answerTex: "\\frac{r^2}{a^2}I" },
            { label: "(e) B (r < a)", type: "formula", answerTex: "\\frac{\\mu_0 I}{2\\pi a^2}r" }
          ]
        }
      ],
      simulator: {
        title: "アンペール円スライダー（r/a）",
        description: "半径比 r/a を動かして内包電流と B(r) の変化を見よう。",
        params: [{ key: "ratio", label: "半径比 r / a", defaultVal: 0.6, min: 0.1, max: 3.0, step: 0.05 }],
        compute(v) {
          const r = v.ratio;
          return {
            summaryRows: [
              { label: "位置", value: r < 1 ? "円柱の内側 (r < a)" : "円柱の外側 (r > a)" },
              { label: "内側の電流 I'/I", value: `${((r < 1 ? r * r : 1) * 100).toFixed(1)} %` },
              { label: "磁束密度 B/B_max", value: `${(r < 1 ? r : 1 / r).toFixed(3)}` }
            ],
            notes: ["r = a で最大値をとります。"],
            visualOverrides: { ratio: r }
          };
        }
      }
    },
    {
      id: "10-4",
      week: 10,
      number: 4,
      title: "2本の逆向き平行直線電流の合成磁場（点O, C, D）",
      subtitle: "右ねじの法則で「円の接線」を描けば向きは一発！",
      difficulty: "★★★",
      tags: ["右ねじの法則", "ベクトル分解", "角度注意"],
      statement:
        "$A(-a,0)$ は手前（$\\odot$）、$B(+a,0)$ は奥（$\\otimes$）に同じ大きさ $|I|$ の電流が流れている。(1) $O(0,0)$、(2) $C(2a,0)$、(3) $D(0,\\sqrt{3}a)$ の磁束密度を求めよ。",
      monkeySummary: "親指を電流に合わせて4本指の接線を描くだけ！点 D は導線方向から $90^\\circ$ ズレるから $5\\pi/6$ と $\\pi/6$ だウキ！",
      formulas: ["|\\vec{B}| = \\frac{\\mu_0 |I|}{2\\pi r}", "\\vec{B}_D = \\vec{B}_{D\\leftarrow A} + \\vec{B}_{D\\leftarrow B}"],
      traps: ["電場は放射状だが、磁場は「同心円の接線（$\\pi/2$ 回転）」！"],
      steps: [
        {
          stepNo: 1,
          title: "(1) 点O(0,0)：両方上向き(+y)で2倍！",
          visualState: { mode: "O" },
          monkeyTip: "Aの右側は上向き、Bの左側も上向き！そのまま2倍。",
          explanationHtml: `<div class="step-math-block">$$|B_O| = \\frac{\\mu_0|I|}{2\\pi a} + \\frac{\\mu_0|I|}{2\\pi a} = \\frac{\\mu_0|I|}{\\pi a}$$</div>`,
          blanks: [
            { label: "(a) |B_{O←A}|", type: "formula", answerTex: "\\frac{\\mu_0|I|}{2\\pi a}" },
            { label: "(b) |B_{O←B}|", type: "formula", answerTex: "\\frac{\\mu_0|I|}{2\\pi a}" },
            { label: "(c) |B_O|", type: "formula", answerTex: "\\frac{\\mu_0|I|}{\\pi a}" }
          ]
        },
        {
          stepNo: 2,
          title: "(2) 点C(2a,0)：近いBが勝って下向き(−y)",
          visualState: { mode: "C" },
          monkeyTip: "$AC = 3a$、$BC = a$。$\\frac{1}{6} - \\frac{1}{2} = -\\frac{1}{3}$ で下向き！",
          explanationHtml: `<div class="step-math-block">$$B_{C,y} = \\frac{\\mu_0|I|}{6\\pi a} - \\frac{\\mu_0|I|}{2\\pi a} = -\\frac{\\mu_0|I|}{3\\pi a}$$</div>`,
          blanks: [
            { label: "(d) |B_{C←A}|", type: "formula", answerTex: "\\frac{\\mu_0|I|}{6\\pi a}" },
            { label: "(e) |B_{C←B}|", type: "formula", answerTex: "\\frac{\\mu_0|I|}{2\\pi a}" },
            { label: "(f) |B_C|", type: "formula", answerTex: "\\frac{\\mu_0|I|}{3\\pi a}" }
          ]
        },
        {
          stepNo: 3,
          title: "(3) 点D(0, √3a)：π/2 回転した接線を合成！",
          visualState: { mode: "D" },
          monkeyTip: "左右($\\cos$)はチャラ、縦($\\sin=1/2$)が2本でピッタリ1本分に戻る！",
          explanationHtml: `
            <p>$AD = BD = 2a$ より各大きさ $\\frac{\\mu_0|I|}{4\\pi a}$。</p>
            <ul>
              <li>$\\vec{B}_{D\\leftarrow A}$：角度 $\\frac{5\\pi}{6} \\to \\left(-\\frac{\\sqrt{3}}{8},\\ +\\frac{1}{8}\\right)\\frac{\\mu_0|I|}{\\pi a}$</li>
              <li>$\\vec{B}_{D\\leftarrow B}$：角度 $\\frac{\\pi}{6} \\to \\left(+\\frac{\\sqrt{3}}{8},\\ +\\frac{1}{8}\\right)\\frac{\\mu_0|I|}{\\pi a}$</li>
            </ul>
          `,
          blanks: [
            { label: "(g) |B_{D←A}|", type: "formula", answerTex: "\\frac{\\mu_0|I|}{4\\pi a}" },
            { label: "(h) ADとなす角", type: "formula", answerTex: "\\frac{\\pi}{2}" },
            { label: "(i) x軸となす角(A)", type: "formula", answerTex: "\\frac{5\\pi}{6}" },
            { label: "(j) B_{D←A} x成分", type: "formula", answerTex: "-\\frac{\\sqrt{3}\\mu_0|I|}{8\\pi a}" },
            { label: "(k) B_{D←A} y成分", type: "formula", answerTex: "\\frac{\\mu_0|I|}{8\\pi a}" },
            { label: "(l) |B_{D←B}|", type: "formula", answerTex: "\\frac{\\mu_0|I|}{4\\pi a}" },
            { label: "(m) BDとなす角", type: "formula", answerTex: "\\frac{\\pi}{2}" },
            { label: "(n) x軸となす角(B)", type: "formula", answerTex: "\\frac{\\pi}{6}" },
            { label: "(o) B_{D←B} x成分", type: "formula", answerTex: "\\frac{\\sqrt{3}\\mu_0|I|}{8\\pi a}" },
            { label: "(p) B_{D←B} y成分", type: "formula", answerTex: "\\frac{\\mu_0|I|}{8\\pi a}" },
            { label: "(q) |B_D|", type: "formula", answerTex: "\\frac{\\mu_0|I|}{4\\pi a}" }
          ]
        }
      ],
      simulator: {
        title: "観測点切替（O / C / D）で回転磁場チェック",
        description: "右ねじの回転リングと接線合成を切り替えよう。",
        params: [{ key: "pt", label: "観測点", defaultVal: "D", choices: [{ label: "O (0,0)", value: "O" }, { label: "C (2a,0)", value: "C" }, { label: "D (0,√3a)", value: "D" }] }],
        compute(v) {
          const info = {
            O: { mag: "μ₀|I| / (πa)", dir: "+y 向き（上）", note: "同じ向きに2倍重なります。" },
            C: { mag: "μ₀|I| / (3πa)", dir: "−y 向き（下）", note: "距離 a の B が距離 3a の A に勝ちます。" },
            D: { mag: "μ₀|I| / (4πa)", dir: "+y 向き（上）", note: "x成分が相殺し、y成分だけ残ります。" }
          }[v.pt];
          return { summaryRows: [{ label: "合成磁束密度", value: info.mag }, { label: "合成の向き", value: info.dir }], notes: [info.note], visualOverrides: { mode: v.pt } };
        }
      }
    },

    // =========================================================
    // 第11回
    // =========================================================
    {
      id: "11-1",
      week: 11,
      number: 1,
      title: "磁束 Φ(t) のグラフから誘導起電力 V",
      subtitle: "直線の傾きにマイナスを付けるだけ！10秒サービス問題。",
      difficulty: "★☆☆",
      tags: ["ファラデーの法則", "グラフ読取", "サービス問題"],
      statement:
        "磁束 $\\Phi(t)$ が $0\\to 0.10\\ \\mathrm{s}$ で $0\\to 2$、$0.10\\to 0.20\\ \\mathrm{s}$ で $2\\to 6$、$0.20\\to 0.30\\ \\mathrm{s}$ で $6$ 一定、$0.30\\to 0.40\\ \\mathrm{s}$ で $6\\to 0\\ [\\mathrm{Wb}]$ と変化する。区間 A〜D の $V$ を求めよ。",
      monkeySummary: "「$-$(縦の増え方 ÷ 横の時間)」を4回やるだけ！右上がりは負、右下がりは正だウキ！",
      formulas: ["V = -\\frac{d\\Phi}{dt}"],
      traps: ["符号（マイナス）の付け忘れに超注意！区間 D は $+60\\ [\\mathrm{V}]$。"],
      steps: [
        {
          stepNo: 1,
          title: "各区間（横幅 0.10 s）の傾き×(−1)を出す",
          visualState: { mode: "phi_v" },
          monkeyTip: "横幅が全部 $0.10\\ \\mathrm{s}$ だから、縦の変化を $10$ 倍して符号を逆にするだけ！",
          explanationHtml: `
            <ul>
              <li>A: $-(2-0)/0.10 = -20\\ [\\mathrm{V}]$</li>
              <li>B: $-(6-2)/0.10 = -40\\ [\\mathrm{V}]$</li>
              <li>C: $-(6-6)/0.10 = 0\\ [\\mathrm{V}]$</li>
              <li>D: $-(0-6)/0.10 = +60\\ [\\mathrm{V}]$</li>
            </ul>
          `,
          blanks: [
            { label: "(a) 法則の式", type: "formula", answerTex: "-\\frac{d\\Phi}{dt}" },
            { label: "(b) 区間 A [V]", type: "value", answerTex: "-20" },
            { label: "(c) 区間 B [V]", type: "value", answerTex: "-40" },
            { label: "(d) 区間 C [V]", type: "value", answerTex: "0" },
            { label: "(e) 区間 D [V]", type: "value", answerTex: "+60" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const p1 = useDefault ? 2 : pick([1, 2, 3]);
          const p2 = useDefault ? 6 : pick([4, 5, 6, 8]);
          const p3 = useDefault ? 6 : pick([6, 8]);
          const vA = -p1 / 0.1;
          const vB = -(p2 - p1) / 0.1;
          const vD = -(0 - p3) / 0.1;
          return {
            promptHtml: `横幅 $0.10\\ \\mathrm{s}$ の各区間で、$\\Phi$ が $0\\to ${p1}\\to ${p2}\\to ${p3}\\to 0\\ [\\mathrm{Wb}]$ と変化する。区間 A, B, D の誘導起電力 $V$（符号付き）を求めよ。`,
            hint: "$V = -d\\Phi/dt$ なので、増えている区間はマイナス、減っている区間はプラス！",
            fields: [
              { key: "vA", label: "区間 A (0→0.1s)", unit: "V", answer: vA, displayAns: `${vA > 0 ? "+" : ""}${vA.toFixed(0)} [V]`, placeholder: "例: -20" },
              { key: "vB", label: "区間 B (0.1→0.2s)", unit: "V", answer: vB, displayAns: `${vB > 0 ? "+" : ""}${vB.toFixed(0)} [V]`, placeholder: "例: -40" },
              { key: "vD", label: "区間 D (0.3→0.4s)", unit: "V", answer: vD, displayAns: `+${vD.toFixed(0)} [V]`, placeholder: "例: 60" }
            ],
            solutionHtml: `$V_A = \\mathbf{${vA.toFixed(0)}\\ \\mathrm{V}}$、$V_B = \\mathbf{${vB.toFixed(0)}\\ \\mathrm{V}}$、$V_D = \\mathbf{+${vD.toFixed(0)}\\ \\mathrm{V}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：Φ(t) グラフ編集機",
        description: "上のスキャンアニメと連動して起電力 V がリアルタイム変化！",
        params: [
          { key: "p1", label: "t=0.10s Φ₁ [Wb]", defaultVal: 2, min: 0, max: 10, step: 0.5 },
          { key: "p2", label: "t=0.20s Φ₂ [Wb]", defaultVal: 6, min: 0, max: 10, step: 0.5 },
          { key: "p3", label: "t=0.30s Φ₃ [Wb]", defaultVal: 6, min: 0, max: 10, step: 0.5 },
          { key: "p4", label: "t=0.40s Φ₄ [Wb]", defaultVal: 0, min: 0, max: 10, step: 0.5 }
        ],
        compute(v) {
          const vA = -(v.p1 - 0) / 0.1, vB = -(v.p2 - v.p1) / 0.1, vC = -(v.p3 - v.p2) / 0.1, vD = -(v.p4 - v.p3) / 0.1;
          return {
            summaryRows: [
              { label: "V_A / V_B", value: `${vA > 0 ? "+" : ""}${vA.toFixed(0)} / ${vB > 0 ? "+" : ""}${vB.toFixed(0)} V` },
              { label: "V_C / V_D", value: `${vC > 0 ? "+" : ""}${vC.toFixed(0)} / ${vD > 0 ? "+" : ""}${vD.toFixed(0)} V` }
            ],
            notes: ["傾きが急なほど起電力が大きくなります。"],
            visualOverrides: { p1: v.p1, p2: v.p2, p3: v.p3, p4: v.p4 }
          };
        }
      }
    },
    {
      id: "11-2",
      week: 11,
      number: 2,
      title: "3本の平行導線に働く力のつりあい",
      subtitle: "同じ向き＝引力、逆向き＝斥力！両辺で約分爽快。",
      difficulty: "★☆☆",
      tags: ["平行電流の力", "つりあい", "約分爽快"],
      statement:
        "平行導線 A, B, C に $I_A=+5.0\\ \\mathrm{A}, I_B=-2.0\\ \\mathrm{A}, I_C=-1.0\\ \\mathrm{A}$ が流れている。$d_{AB}=8.0\\ \\mathrm{cm}$ のとき、C の力がつりあう距離 $d_{BC}$ を求めよ。",
      monkeySummary: "同じ向きは引力、逆向きは斥力！左右イコールで置いたら共通部分を全部消すだけウキ！",
      formulas: ["|F| = \\frac{\\mu_0 |I_1||I_2|L}{2\\pi d}"],
      traps: ["A と C の距離は $d_{AB} + d_{BC}$！"],
      steps: [
        {
          stepNo: 1,
          title: "斥力＝引力で置いて一発で d_BC を解く",
          visualState: { mode: "wires" },
          monkeyTip: "両辺同じ単位だから $\\mathrm{cm}$ のまま計算してOK！",
          explanationHtml: `
            <div class="step-math-block">$$\\frac{5.0}{8.0+d_{BC}} = \\frac{2.0}{d_{BC}} \\implies 3.0\\,d_{BC} = 16.0 \\implies d_{BC} = 5.3\\ [\\mathrm{cm}]$$</div>
          `,
          blanks: [
            { label: "(a) |F_{C←A}| の分子", type: "formula", answerTex: "\\mu_0 |I_A||I_C| L" },
            { label: "(b) |F_{C←B}| の分子", type: "formula", answerTex: "\\mu_0 |I_B||I_C| L" },
            { label: "(c) 距離 d_BC", type: "value", answerTex: "5.3\\ \\mathrm{[cm]}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const iA = useDefault ? 5.0 : pick([4.0, 5.0, 6.0, 8.0]);
          const iB = useDefault ? 2.0 : pick([1.0, 2.0, 3.0]);
          const dAB = useDefault ? 8.0 : pick([6.0, 8.0, 10.0, 12.0]);
          const dBC = (iB / (iA - iB)) * dAB;
          return {
            promptHtml: `$I_A = +${iA.toFixed(1)}\\ \\mathrm{A}$、$I_B = -${iB.toFixed(1)}\\ \\mathrm{A}$、$d_{AB} = ${dAB.toFixed(1)}\\ \\mathrm{cm}$ のとき、導線 C の力がつりあう距離 $d_{BC}$ を求めよ。`,
            hint: `$\\frac{${iA}}{${dAB} + d_{BC}} = \\frac{${iB}}{d_{BC}}$ を解くだけ！`,
            fields: [
              { key: "dBC", label: "距離 d_BC", unit: "cm", answer: dBC, displayAns: `${fmtSig(dBC)} [cm]`, placeholder: "例: 5.3" }
            ],
            solutionHtml: `$d_{BC} = \\frac{${iB}}{${iA}-${iB}}\\times ${dAB} = \\mathbf{${fmtSig(dBC)}\\ \\mathrm{[cm]}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：つりあい距離スライダー",
        description: "電流比を変えると導線 B の位置と力の矢印が動きます。",
        params: [
          { key: "iA", label: "|I_A| [A]", defaultVal: 5.0, min: 2.0, max: 12.0, step: 0.5 },
          { key: "iB", label: "|I_B| [A]", defaultVal: 2.0, min: 0.5, max: 8.0, step: 0.5 },
          { key: "dAB", label: "d_AB [cm]", defaultVal: 8.0, min: 2.0, max: 20.0, step: 0.5 }
        ],
        compute(v) {
          if (v.iA <= v.iB) {
            return { summaryRows: [{ label: "結果", value: "つりあいません (|I_A| > |I_B| 必要)" }], notes: ["遠い A の電流が大きい必要があります。"], visualOverrides: { dAB: v.dAB, dBC: 5.3, invalid: true } };
          }
          const dBC = (v.iB / (v.iA - v.iB)) * v.dAB;
          return { summaryRows: [{ label: "d_BC", value: `${fmtSig(dBC)} [cm]` }], notes: ["|I_C| は約分で消えます。"], visualOverrides: { dAB: v.dAB, dBC, iA: v.iA, iB: v.iB } };
        }
      }
    },
    {
      id: "11-3",
      week: 11,
      number: 3,
      title: "2つの1巻コイルの相互誘導（ビオ・サバール→ファラデー）",
      subtitle: "ΔB → 軸成分 → 2πa積分 → 面積掛けて微分！",
      difficulty: "★★★",
      tags: ["ビオ・サバール", "積分", "電磁誘導"],
      statement:
        "半径 $a, b$（$a>b$）の2つの1巻コイルが距離 $d$ で同軸に並んでいる。A に $I = I_0\\sin\\omega t$ を流すとき、(1) B中心の $B$、(2) 磁束 $\\Phi$、(3) 起電力 $|V|$ を求めよ。",
      monkeySummary: "垂直成分はぐるっと消える！積分は「$\\times 2\\pi a$」だけ！最後は $\\sin\\omega t$ を微分して $\\omega\\cos\\omega t$！",
      formulas: [
        "|\\Delta\\vec{B}| = \\frac{\\mu_0 I\\Delta s}{4\\pi r^2}\\sin\\theta",
        "B = \\frac{\\mu_0 a^2}{2(a^2+d^2)^{3/2}}I_0\\sin\\omega t"
      ],
      traps: ["軸平行成分の比は $a/\\sqrt{a^2+d^2}$！分母は $(a^2+d^2)^{3/2}$。"],
      steps: [
        {
          stepNo: 1,
          title: "(1) ビオ・サバールの法則から磁束密度 B を出す",
          visualState: { mode: "coil_b" },
          monkeyTip: "1周積分はただの円周 $2\\pi a$！",
          explanationHtml: `<div class="step-math-block">$$B = \\frac{\\mu_0 I a}{4\\pi(a^2+d^2)^{3/2}}\\times 2\\pi a = \\frac{\\mu_0 a^2}{2(a^2+d^2)^{3/2}}I_0\\sin\\omega t$$</div>`,
          blanks: [
            { label: "(a) 距離 r", type: "formula", answerTex: "\\sqrt{a^2+d^2}" },
            { label: "(b) |ΔB|", type: "formula", answerTex: "\\frac{\\mu_0 I\\Delta s}{4\\pi(a^2+d^2)}" },
            { label: "(c) 平行成分の比", type: "formula", answerTex: "\\frac{a}{\\sqrt{a^2+d^2}}" },
            { label: "(d) |ΔB_∥|", type: "formula", answerTex: "\\frac{\\mu_0 Ia\\Delta s}{4\\pi(a^2+d^2)^{3/2}}" },
            { label: "(e) B の係数部", type: "formula", answerTex: "\\frac{\\mu_0 a^2}{2(a^2+d^2)^{3/2}}" }
          ]
        },
        {
          stepNo: 2,
          title: "(2)(3) 面積 πb² を掛けて t で微分",
          visualState: { mode: "wave" },
          monkeyTip: "$\\sin\\omega t$ が微分で $\\omega\\cos\\omega t$（90°ズレ）になる！",
          explanationHtml: `<div class="step-math-block">$$\\Phi = \\frac{\\mu_0\\pi(ab)^2 I_0\\sin\\omega t}{2(a^2+d^2)^{3/2}} \\xrightarrow{\\ d/dt\\ } |V| = \\frac{\\mu_0\\pi\\omega(ab)^2 I_0\\cos\\omega t}{2(a^2+d^2)^{3/2}}$$</div>`,
          blanks: [
            { label: "(f) 面積 S", type: "formula", answerTex: "\\pi b^2" },
            { label: "(g) 磁束 Φ", type: "formula", answerTex: "\\frac{\\mu_0\\pi(ab)^2 I_0\\sin\\omega t}{2(a^2+d^2)^{3/2}}" },
            { label: "(h) 微分記号", type: "formula", answerTex: "\\frac{d\\Phi}{dt}" },
            { label: "(i) |V|", type: "formula", answerTex: "\\frac{\\mu_0\\pi\\omega(ab)^2 I_0\\cos\\omega t}{2(a^2+d^2)^{3/2}}" }
          ]
        }
      ],
      simulator: {
        title: "距離 d/a と位相差アニメ",
        description: "コイル間距離 d/a を動かして sin と cos の90°ズレを見よう。",
        params: [{ key: "da", label: "距離比 d / a", defaultVal: 1.0, min: 0.0, max: 3.0, step: 0.1 }],
        compute(v) {
          const factor = 1 / Math.pow(1 + v.da * v.da, 1.5);
          return {
            summaryRows: [{ label: "中心(d=0)に対する磁場比", value: `${(factor * 100).toFixed(1)} %` }],
            notes: ["電流 sinωt が 0 を横切るとき、誘導起電力 cosωt が最大になります。"],
            visualOverrides: { da: v.da }
          };
        }
      }
    },
    {
      id: "11-4",
      week: 11,
      number: 4,
      title: "一様磁場中の荷電粒子のらせん運動（ローレンツ力）",
      subtitle: "正体は「xy平面の等速円運動 ＋ z軸の等速直線運動」だけ！",
      difficulty: "★★★",
      tags: ["外積", "微分方程式", "らせん運動"],
      statement:
        "$\\vec{B}=(0,0,-B)$ 中で、質量 $m$・電荷 $+q$ を $(1,0,0)$ から $\\vec{v}_0=(0,\\frac{qB}{m},1)$ で放出した。(1) ローレンツ力 $\\vec{F}$、(2) 運動方程式、(3) 位置 $\\vec{r}(t)$ を求めよ。",
      monkeySummary: "ゴールは $\\vec{r}(t) = (\\cos\\omega t, \\sin\\omega t, t)$ という可愛いバネ（らせん）の形！",
      formulas: ["\\vec{F} = q\\vec{v}\\times\\vec{B} = (-qBv_y,\\ qBv_x,\\ 0)", "\\omega = \\frac{qB}{m}"],
      traps: ["外積の符号：$F_x = -qBv_y$、$F_y = +qBv_x$！"],
      steps: [
        {
          stepNo: 1,
          title: "(1)(2) 外積でローレンツ力と運動方程式を立てる",
          visualState: { mode: "helix_setup" },
          monkeyTip: "$z$ 方向の力はゼロなので、ずっと初速 $1$ のまま上昇！",
          explanationHtml: `<div class="step-math-block">$$\\vec{F} = q\\vec{v}\\times\\vec{B} = (-qBv_y,\\ qBv_x,\\ 0)$$</div>`,
          blanks: [
            { label: "(a) F の定義式", type: "formula", answerTex: "q\\vec{v}\\times\\vec{B}" },
            { label: "(b) F_x", type: "formula", answerTex: "-qBv_y" },
            { label: "(c) F_y", type: "formula", answerTex: "qBv_x" },
            { label: "(d) F_z", type: "value", answerTex: "0" }
          ]
        },
        {
          stepNo: 2,
          title: "(3前半) 単振動の微分方程式から速度 v(t) を決定",
          visualState: { mode: "helix_vel" },
          monkeyTip: "2階微分＝$-\\omega^2\\times$自分！おなじみ単振動だ。",
          explanationHtml: `<div class="step-math-block">$$\\frac{d^2 v_x}{dt^2} = -\\left(\\frac{qB}{m}\\right)^2 v_x \\quad\\left(\\omega = \\frac{qB}{m}\\right)$$</div>`,
          blanks: [
            { label: "(e) d²v_x/dt² (1段階)", type: "formula", answerTex: "-\\frac{qB}{m}\\frac{dv_y}{dt}" },
            { label: "(f) d²v_x/dt² (2段階)", type: "formula", answerTex: "-\\left(\\frac{qB}{m}\\right)^2 v_x" },
            { label: "(g) ω", type: "formula", answerTex: "\\frac{qB}{m}" },
            { label: "(h) v_x(0)", type: "value", answerTex: "0" },
            { label: "(i) dv_x/dt(0)", type: "formula", answerTex: "-\\left(\\frac{qB}{m}\\right)^2" },
            { label: "(j) α", type: "value", answerTex: "0" },
            { label: "(k) A", type: "formula", answerTex: "-\\frac{qB}{m}" },
            { label: "(l) v_z", type: "value", answerTex: "1" },
            { label: "(m) v_x(t)", type: "formula", answerTex: "-\\frac{qB}{m}\\sin(\\omega t)" },
            { label: "(n) v_y(t)", type: "formula", answerTex: "\\frac{qB}{m}\\cos(\\omega t)" }
          ]
        },
        {
          stepNo: 3,
          title: "(3後半) 積分して位置 r(t) を出し、運動を説明",
          visualState: { mode: "helix_pos" },
          monkeyTip: "初期位置 $(1,0,0)$ で積分定数は全部 0！",
          explanationHtml: `
            <div class="step-math-block">$$\\vec{r}(t) = \\left(\\cos\\left(\\frac{qB}{m}t\\right),\\ \\sin\\left(\\frac{qB}{m}t\\right),\\ t\\right)$$</div>
            <p><strong>原点を中心とした xy 平面上を半径 1 で回転しながら z 軸正方向へ等速運動するらせん運動</strong>。</p>
          `,
          blanks: [
            { label: "(o) ∫v_x dt", type: "formula", answerTex: "\\cos(\\omega t)" },
            { label: "(p) ∫v_y dt", type: "formula", answerTex: "\\sin(\\omega t)" },
            { label: "(q) ∫v_z dt", type: "formula", answerTex: "t" },
            { label: "(r) C₁", type: "value", answerTex: "0" },
            { label: "(s) C₂", type: "value", answerTex: "0" },
            { label: "(t) C₃", type: "value", answerTex: "0" },
            { label: "(u) x(t)", type: "formula", answerTex: "\\cos\\left(\\frac{qB}{m}t\\right)" },
            { label: "(v) y(t)", type: "formula", answerTex: "\\sin\\left(\\frac{qB}{m}t\\right)" },
            { label: "(w) z(t)", type: "formula", answerTex: "t" }
          ]
        }
      ],
      simulator: {
        title: "3Dらせん運動アニメーション調整",
        description: "ω と v_z を変えて、緑（速度v）と赤（力F）が常に直交する様子を見よう！",
        params: [
          { key: "omega", label: "ω = qB/m [rad/s]", defaultVal: 1.5, min: 0.5, max: 4.0, step: 0.25 },
          { key: "vz", label: "z軸速度 v_z", defaultVal: 1.0, min: 0.2, max: 2.5, step: 0.1 }
        ],
        compute(v) {
          const T = (2 * Math.PI) / v.omega;
          return {
            summaryRows: [{ label: "1周の周期 T", value: `${T.toFixed(2)} s` }, { label: "ピッチ (1周の高さ)", value: `${(v.vz * T).toFixed(2)}` }],
            notes: ["ローレンツ力は常に速度と垂直なので仕事をせず、速さは変わりません。"],
            visualOverrides: { omega: v.omega, vz: v.vz }
          };
        }
      }
    }
  );
})();
