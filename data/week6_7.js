/* =========================================================
   物理学II 後期テスト攻略データ: 共通ヘルパー + 第6回・第7回
   （インラインKaTeX整形 + 実戦ドリル搭載）
   ========================================================= */
(function () {
  window.PhysicsApp = window.PhysicsApp || {};
  const App = window.PhysicsApp;
  App.problems = App.problems || [];
  App.weekMeta = App.weekMeta || [];

  /**
   * 有効数字を指定桁数に丸めて文字列化する
   */
  function fmtSig(num, sig = 2) {
    if (!Number.isFinite(num)) return "—";
    if (num === 0) return "0";
    const abs = Math.abs(num);
    const sign = num < 0 ? "-" : "";
    const rounded = Number(abs.toPrecision(sig));
    const expR = Math.floor(Math.log10(rounded));
    if (expR >= -2 && expR <= 1) {
      return sign + rounded.toPrecision(sig);
    }
    const mantissa = (rounded / Math.pow(10, expR)).toFixed(sig - 1);
    return `${sign}${mantissa} × 10^${expR}`;
  }

  /**
   * 配列からランダムに1つ選ぶ
   */
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function gcd(a, b) {
    let x = Math.abs(Math.round(a));
    let y = Math.abs(Math.round(b));
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x || 1;
  }

  function fmtFrac(num, den) {
    if (num === 0) return "0";
    const sign = num * den < 0 ? "-" : "";
    const g = gcd(num, den);
    const n = Math.abs(Math.round(num)) / g;
    const d = Math.abs(Math.round(den)) / g;
    return d === 1 ? `${sign}${n}` : `${sign}${n}/${d}`;
  }

  App.helpers = { fmtSig, pick, gcd, fmtFrac };

  // 章カラー定義（朝日新聞ABC予想特集のように回ごとに色分け）
  App.weekMeta.push(
    { week: 6, label: "第6回", topic: "電場・ガウスの法則", color: "#16a34a", soft: "#f0fdf4", border: "#bbf7d0" },
    { week: 7, label: "第7回", topic: "電位・grad・仕事", color: "#ea580c", soft: "#fff7ed", border: "#fed7aa" }
  );

  // =========================================================
  // 第6回: 静電場・クーロンの法則・ガウスの法則
  // =========================================================
  App.problems.push(
    {
      id: "6-1",
      week: 6,
      number: 1,
      title: "2つの点電荷がつくる電場（直線上 & 正三角形）",
      subtitle: "プラスから湧き出てマイナスへ吸い込まれる矢印を合成するだけ！",
      difficulty: "★★☆",
      tags: ["クーロンの法則", "ベクトル合成", "よく出る"],
      statement:
        "2個の点電荷 A, B がそれぞれ $Q_A = +1.5\\times 10^{-8}\\ \\mathrm{C}$、$Q_B = -1.5\\times 10^{-8}\\ \\mathrm{C}$ で、$0.20\\ \\mathrm{m}$ 隔てて置かれている（$k = 9.0\\times 10^9\\ \\mathrm{Nm^2/C^2}$）。(1) 中心 O から B の向きに $0.40\\ \\mathrm{m}$ 離れた点 P の電場、(2) A, B からそれぞれ $0.20\\ \\mathrm{m}$ 離れた点 Q の電場の強さと向きを求めよ。",
      monkeySummary:
        "電場は「+1 C の小人を置いたときに受ける力」！+からは逃げ、−には寄っていく矢印を2本描いて、まっすぐなら引き算、斜めなら横(cos)と縦(sin)に分けて足し算するだけだウキ！",
      formulas: [
        "|\\vec{E}| = \\frac{k|Q|}{d^2}",
        "E_x = E\\cos\\theta,\\quad E_y = E\\sin\\theta",
        "k = 9.0 \\times 10^9\\ \\mathrm{Nm^2/C^2}"
      ],
      traps: [
        "点 P への距離は $0.40\\ \\mathrm{m}$ ではない！中心から B まで $0.10\\ \\mathrm{m}$ あるので、$d_{AP} = 0.50\\ \\mathrm{m}$、$d_{BP} = 0.30\\ \\mathrm{m}$。",
        "(2) の $x$ 成分で、$Q_B$ は負だが $\\cos(2\\pi/3) = -1/2$ も負！マイナス×マイナス＝プラスになり、2つが同じ向きに強め合う！"
      ],
      steps: [
        {
          stepNo: 1,
          title: "点Pまでの距離を正しく測る",
          visualState: { mode: "p_dist" },
          monkeyTip: "真ん中（原点O）から $0.40\\ \\mathrm{m}$ 離れているだけ。Aは後ろに $0.10\\ \\mathrm{m}$、Bは前に $0.10\\ \\mathrm{m}$！",
          explanationHtml: `
            <p>A と B の間隔は $0.20\\ \\mathrm{m}$ なので、中心 O を原点とすると A は $-0.10\\ \\mathrm{m}$、B は $+0.10\\ \\mathrm{m}$ にあります。</p>
            <ul>
              <li>A から P までの距離：$d_{AP} = 0.40 + 0.10 = 0.50\\ \\mathrm{m}$</li>
              <li>B から P までの距離：$d_{BP} = 0.40 - 0.10 = 0.30\\ \\mathrm{m}$</li>
            </ul>
            <p>プラス電荷 A が P に作る電場 $\\vec{E}_{P\\leftarrow A}$ は<strong>右向き（A→B）</strong>、マイナス電荷 B が P に作る電場 $\\vec{E}_{P\\leftarrow B}$ は<strong>左向き（B→A）</strong>です。</p>
          `,
          blanks: [
            { label: "(a) 距離 d_AP [m]", type: "value", answerTex: "0.50", note: "中心0.40 + 半分0.10" },
            { label: "(b) |E_{P←A}| の式", type: "formula", answerTex: "\\frac{k|Q_A|}{d_{AP}^2}" },
            { label: "(c) |E_{P←A}| の値", type: "value", answerTex: "5.4 \\times 10^2\\ \\mathrm{[N/C]}" },
            { label: "(d) 距離 d_BP [m]", type: "value", answerTex: "0.30", note: "中心0.40 − 半分0.10" },
            { label: "(e) |E_{P←B}| の式", type: "formula", answerTex: "\\frac{k|Q_B|}{d_{BP}^2}" },
            { label: "(f) |E_{P←B}| の値", type: "value", answerTex: "1.5 \\times 10^3\\ \\mathrm{[N/C]}" }
          ]
        },
        {
          stepNo: 2,
          title: "逆向きの矢印を引き算して点Pの電場を決定",
          visualState: { mode: "p_sum" },
          monkeyTip: "Bの方が近いから引っ張る力がデカい！大きい方(B)から小さい方(A)を引けばOK。",
          explanationHtml: `
            <p>点 P では $E_{P\\leftarrow B}$（左向き、$1500\\ \\mathrm{N/C}$）と $E_{P\\leftarrow A}$（右向き、$540\\ \\mathrm{N/C}$）が逆向きにぶつかります。</p>
            <div class="step-math-block">$$|E_P| = 1500 - 540 = 960 = 9.6 \\times 10^2\\ \\mathrm{[N/C]}$$</div>
            <p>勝つのは近い B なので、向きは <strong>B から A の向き</strong>です。</p>
          `,
          blanks: [
            { label: "(g) |E_P| の値", type: "value", answerTex: "9.6 \\times 10^2\\ \\mathrm{[N/C]}", note: "向きはBからAの向き" }
          ]
        },
        {
          stepNo: 3,
          title: "正三角形の点Q：角度をθ_A, θ_Bで成分分解",
          visualState: { mode: "q_decomp" },
          monkeyTip: "斜めの矢印は「横(cos)」と「縦(sin)」に分ければ怖くない！符号つき $Q_A, Q_B$ のまま式に書けば自動で向きが合うぞ。",
          explanationHtml: `
            <p>点 Q は A からも B からも $0.20\\ \\mathrm{m}$ なので、<strong>三角形 ABQ は正三角形</strong>です！</p>
            <ul>
              <li>A→Q の角度：$\\theta_A = 60^\\circ = \\frac{\\pi}{3}$</li>
              <li>B→Q の角度：$\\theta_B = 120^\\circ = \\frac{2\\pi}{3}$</li>
            </ul>
            <p>※ Q は上側にも下側にも取れるため、$y$ 成分には $\\pm$ が付きます。</p>
          `,
          blanks: [
            { label: "(h) E_{Q←A} の x成分", type: "formula", answerTex: "\\frac{kQ_A}{d_{AQ}^2}\\cos\\theta_A" },
            { label: "(i) E_{Q←A} の y成分", type: "formula", answerTex: "\\frac{kQ_A}{d_{AQ}^2}\\sin\\theta_A" },
            { label: "(j) E_{Q←B} の x成分", type: "formula", answerTex: "\\frac{kQ_B}{d_{BQ}^2}\\cos\\theta_B" },
            { label: "(k) E_{Q←B} の y成分", type: "formula", answerTex: "\\frac{kQ_B}{d_{BQ}^2}\\sin\\theta_B" },
            { label: "(l) θ_A", type: "formula", answerTex: "\\frac{\\pi}{3}" },
            { label: "(m) θ_B", type: "formula", answerTex: "\\frac{2\\pi}{3}" }
          ]
        },
        {
          stepNo: 4,
          title: "縦成分はゼロ、横成分は2倍に合体！",
          visualState: { mode: "q_sum" },
          monkeyTip: "上への押しと下への引きが同じ大きさだから縦はチャラ！横は「+×+」と「−×−」で両方右向きに合体だ！",
          explanationHtml: `
            <p>$y$ 成分は $\\sin(\\pi/3)=\\sin(2\\pi/3)=\\frac{\\sqrt{3}}{2}$ ですが、$Q_A=-Q_B$ なので<strong>打ち消し合って $0$</strong> になります。</p>
            <p>$x$ 成分は両方とも右向き（$+1687.5\\ \\mathrm{N/C}$）に揃います！</p>
            <div class="step-math-block">$$1687.5 + 1687.5 = 3375 \\approx 3.4 \\times 10^3\\ \\mathrm{[N/C]}$$</div>
            <p>向きは<strong>直線 AB に平行で A から B の向き</strong>です。</p>
          `,
          blanks: [
            { label: "(n) 垂直成分の和", type: "value", answerTex: "0" },
            { label: "(o) |E_Q| の値", type: "value", answerTex: "3.4 \\times 10^3\\ \\mathrm{[N/C]}", note: "A→B向き・有効数字2桁" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const q = useDefault ? 1.5 : pick([1.0, 1.5, 2.0, 2.5, 3.0]);
          const L = useDefault ? 0.2 : pick([0.2, 0.4]);
          const op = useDefault ? 0.4 : pick([0.3, 0.4, 0.5, 0.6]);
          const k = 9.0e9;
          const Q = q * 1e-8;
          const dAP = op + L / 2;
          const dBP = op - L / 2;
          const eA = (k * Q) / (dAP * dAP);
          const eB = (k * Q) / (dBP * dBP);
          const eP = eB - eA;
          const eQ = (k * Q) / (L * L);
          return {
            promptHtml: `$Q_A = +${q.toFixed(1)}\\times 10^{-8}\\ \\mathrm{C}$、$Q_B = -${q.toFixed(1)}\\times 10^{-8}\\ \\mathrm{C}$、A–B 間隔 $${L.toFixed(2)}\\ \\mathrm{m}$、中心 O から点 P まで $${op.toFixed(2)}\\ \\mathrm{m}$ のとき、点 P と正三角形の頂点 Q の電場の強さを求めよ。`,
            hint: `まず $d_{AP} = ${dAP.toFixed(2)}\\ \\mathrm{m}$、$d_{BP} = ${dBP.toFixed(2)}\\ \\mathrm{m}$ を使って $|E_P| = |E_{P\\leftarrow B}| - |E_{P\\leftarrow A}|$。点 Q は $\\cos(\\pi/3)=1/2$ なので $k|Q|/L^2$ と一致！`,
            fields: [
              { key: "eP", label: "(1) 点Pの電場の強さ |E_P|", unit: "N/C", answer: eP, displayAns: `${fmtSig(eP)} [N/C]`, placeholder: "例: 9.6e2 または 960" },
              { key: "eQ", label: "(2) 点Qの電場の強さ |E_Q|", unit: "N/C", answer: eQ, displayAns: `${fmtSig(eQ)} [N/C]`, placeholder: "例: 3.4e3 または 3400" }
            ],
            solutionHtml: `
              <div>$d_{AP} = ${dAP.toFixed(2)}\\ \\mathrm{m} \\Rightarrow |E_{P\\leftarrow A}| = ${fmtSig(eA)}\\ \\mathrm{N/C}$</div>
              <div>$d_{BP} = ${dBP.toFixed(2)}\\ \\mathrm{m} \\Rightarrow |E_{P\\leftarrow B}| = ${fmtSig(eB)}\\ \\mathrm{N/C}$</div>
              <div>$|E_P| = ${fmtSig(eB)} - ${fmtSig(eA)} = \\mathbf{${fmtSig(eP)}\\ \\mathrm{[N/C]}}$（B→A向き）</div>
              <div>$|E_Q| = 2 \\times \\frac{k|Q|}{${L.toFixed(2)}^2}\\cos\\frac{\\pi}{3} = \\mathbf{${fmtSig(eQ)}\\ \\mathrm{[N/C]}}$（A→B向き）</div>
            `
          };
        }
      },
      simulator: {
        title: "自由実験：電場スライダー",
        description: "電荷 Q・間隔 L・点Pまでの距離を動かして矢印の変化を見よう。",
        params: [
          { key: "q", label: "|Q| (×10⁻⁸ C)", defaultVal: 1.5, min: 0.5, max: 5.0, step: 0.1 },
          { key: "L", label: "A–B 間隔 L [m]", defaultVal: 0.2, min: 0.1, max: 0.6, step: 0.02 },
          { key: "op", label: "中心O–点P [m]", defaultVal: 0.4, min: 0.2, max: 1.0, step: 0.02 }
        ],
        compute(v) {
          const k = 9.0e9;
          const Q = v.q * 1e-8;
          const L = v.L;
          const op = Math.max(v.op, L / 2 + 0.05);
          const dAP = op + L / 2;
          const dBP = op - L / 2;
          const eA = (k * Q) / (dAP * dAP);
          const eB = (k * Q) / (dBP * dBP);
          const eP = eB - eA;
          const eQx = (k * Q) / (L * L);
          return {
            summaryRows: [
              { label: "d_AP / d_BP", value: `${dAP.toFixed(2)} m / ${dBP.toFixed(2)} m` },
              { label: "|E_{P←A}|", value: `${fmtSig(eA)} [N/C]` },
              { label: "|E_{P←B}|", value: `${fmtSig(eB)} [N/C]` },
              { label: "|E_P| (B→A向き)", value: `${fmtSig(eP)} [N/C]` },
              { label: "|E_Q| (A→B向き)", value: `${fmtSig(eQx)} [N/C]` }
            ],
            notes: ["点Qでは縦成分が消え、横成分がちょうど k|Q|/L² になります。"],
            visualOverrides: { q: v.q, L, op, eA, eB, eP, eQx }
          };
        }
      }
    },
    {
      id: "6-2",
      week: 6,
      number: 2,
      title: "一様帯電球の電場（ガウスの法則）",
      subtitle: "外側は点電荷と同じ $1/r^2$、内側は中心から比例して増える $r/a^3$！",
      difficulty: "★★☆",
      tags: ["ガウスの法則", "グラフ図示", "鉄板問題"],
      statement:
        "半径 $a$ の球内に一様な電荷密度で電荷が分布している。全電荷を $Q$、真空の誘電率を $\\varepsilon_0$ とするとき、(1) 電荷密度 $\\rho$、(2) ガウスの法則を用いて距離 $r$ での電場 $|\\vec{E}(r)|$（$r > a$ と $r < a$）、(3) $Q = 4\\pi\\varepsilon_0$ のときのグラフを図示せよ。",
      monkeySummary:
        "ガウスの法則は「半径 $r$ の見えない風船を突き破る矢印の総本数 ＝ 風船の中の電気 ÷ $\\varepsilon_0$」！外は全部入り、中は小さい球の体積ぶんだけだウキ！",
      formulas: [
        "\\iint_S |\\vec{E}_\\perp|\\,dS = \\frac{1}{\\varepsilon_0}\\iiint_V \\rho\\,dV",
        "V_{\\text{球}} = \\frac{4}{3}\\pi r^3,\\quad S_{\\text{球}} = 4\\pi r^2"
      ],
      traps: [
        "左辺の表面積はいつでも「ガウス球」の $4\\pi r^2$（$a^2$ ではない！）。",
        "右辺の体積は $r > a$ なら $\\frac{4}{3}\\pi a^3$、$r < a$ なら $\\frac{4}{3}\\pi r^3$。"
      ],
      steps: [
        {
          stepNo: 1,
          title: "まずは球の密度 ρ を出す",
          visualState: { mode: "density" },
          monkeyTip: "「密度 ＝ 全部 ÷ 体積」。小学校の人口密度と同じ！",
          explanationHtml: `
            <p>半径 $a$ の球の体積に全電荷 $Q$ が均一に詰まっているので、体積で割れば電荷密度 $\\rho$ が出ます。</p>
            <div class="step-math-block">$$\\rho = \\frac{Q}{V} = \\frac{Q}{\\frac{4}{3}\\pi a^3} = \\frac{3Q}{4\\pi a^3}$$</div>
          `,
          blanks: [
            { label: "(a) 球の体積 V", type: "formula", answerTex: "\\frac{4}{3}\\pi a^3" },
            { label: "(b) 電荷密度 ρ", type: "formula", answerTex: "\\frac{3Q}{4\\pi a^3}" }
          ]
        },
        {
          stepNo: 2,
          title: "球の外側 (r > a)：全部の電荷 Q が風船の中",
          visualState: { mode: "outer" },
          monkeyTip: "外から見たら、球だろうが点だろうが「中に $Q$ が全部入っている」ことに変わりなし！",
          explanationHtml: `
            <ul>
              <li>左辺（貫く電気力線）$= 4\\pi r^2 \\cdot |\\vec{E}(r)|$</li>
              <li>右辺（中の電荷 ÷ $\\varepsilon_0$）$= Q / \\varepsilon_0$</li>
            </ul>
            <p>両辺を $4\\pi r^2$ で割れば、いつもの点電荷の公式そのものになります。</p>
          `,
          blanks: [
            { label: "(c) 左辺の表面積", type: "formula", answerTex: "4\\pi r^2" },
            { label: "(d) 電荷がある体積", type: "formula", answerTex: "\\frac{4}{3}\\pi a^3" },
            { label: "(e) 右辺", type: "formula", answerTex: "\\frac{Q}{\\varepsilon_0}" },
            { label: "(f) |E(r)| (r > a)", type: "formula", answerTex: "\\frac{Q}{4\\pi\\varepsilon_0 r^2}" }
          ]
        },
        {
          stepNo: 3,
          title: "球の内側 (r < a)：風船の中は (r/a)³ だけ",
          visualState: { mode: "inner" },
          monkeyTip: "体積は半径の3乗に比例！$r^3$ を表面積 $r^2$ で割るから、最後に $r$ の1乗が残って直線になるぞ。",
          explanationHtml: `
            <div class="step-math-block">$$\\text{右辺} = \\frac{1}{\\varepsilon_0}\\cdot \\frac{3Q}{4\\pi a^3}\\cdot \\frac{4}{3}\\pi r^3 = \\frac{r^3 Q}{a^3\\varepsilon_0}$$</div>
            <p>これを左辺の $4\\pi r^2$ で割ると、$r^3/r^2 = r$ になります。</p>
          `,
          blanks: [
            { label: "(g) 内側の体積", type: "formula", answerTex: "\\frac{4}{3}\\pi r^3" },
            { label: "(h) 右辺", type: "formula", answerTex: "\\frac{r^3 Q}{a^3\\varepsilon_0}" },
            { label: "(i) |E(r)| (r < a)", type: "formula", answerTex: "\\frac{Q}{4\\pi a^3\\varepsilon_0}r" }
          ]
        },
        {
          stepNo: 4,
          title: "Q = 4πε₀ を代入して山型グラフを描く",
          visualState: { mode: "graph" },
          monkeyTip: "$4\\pi\\varepsilon_0$ が約分されて超スッキリ！$r=a$ で高さ $1/a^2$ の頂点がピッタリ繋がるぞ。",
          explanationHtml: `
            <ul>
              <li>$0 \\le r \\le a$：$|\\vec{E}(r)| = \\frac{1}{a^3}r$（原点を通る<strong>直線</strong>）</li>
              <li>$r > a$：$|\\vec{E}(r)| = \\frac{1}{r^2}$（急激に下がる<strong>反比例カーブ</strong>）</li>
            </ul>
            <p>図示では縦軸の頂点 $1/a^2$ と横軸の $a$ を必ず書き込もう！</p>
          `,
          blanks: [
            { label: "(j) r > a の式", type: "formula", answerTex: "\\frac{1}{r^2}" },
            { label: "(k) r < a の式", type: "formula", answerTex: "\\frac{1}{a^3}r" },
            { label: "(l) グラフ形状", type: "value", answerTex: "\\text{直線} \\to (a, 1/a^2) \\to \\text{曲線}" }
          ]
        }
      ],
      simulator: {
        title: "ガウス球スライダー（r/a）",
        description: "半径比 r/a を動かして、内包電荷の割合と電場の山を確認しよう。",
        params: [
          { key: "ratio", label: "半径比 r / a", defaultVal: 0.7, min: 0.1, max: 3.0, step: 0.05 }
        ],
        compute(v) {
          const r = v.ratio;
          const enclosedFrac = r < 1 ? r * r * r : 1;
          const eNorm = r < 1 ? r : 1 / (r * r);
          return {
            summaryRows: [
              { label: "位置", value: r < 1 ? "球の内側 (r < a)" : r === 1 ? "表面 (r = a)" : "球の外側 (r > a)" },
              { label: "内包される電荷", value: `${(enclosedFrac * 100).toFixed(1)} % of Q` },
              { label: "電場 |E(r)| (a=1基準)", value: `${eNorm.toFixed(3)}` }
            ],
            notes: [r < 1 ? "内側では体積 r³ / 表面積 r² = r で比例増加。" : "外側では電荷 100% なので 1/r² で減少。"],
            visualOverrides: { ratio: r }
          };
        }
      }
    }
  );

  // =========================================================
  // 第7回: 電位・勾配(grad)・仕事
  // =========================================================
  App.problems.push(
    {
      id: "7-1",
      week: 7,
      number: 1,
      title: "点電荷の電位 V = kQ/d（単位変換チェック）",
      subtitle: "距離に2乗が付かないのが電位！cm を m に直すだけで瞬殺。",
      difficulty: "★☆☆",
      tags: ["電位", "単位変換", "サービス問題"],
      statement:
        "点電荷 $Q$ から $d$ 離れた点の電位 $V$ を求めよ（$k = 9.0\\times 10^9\\ \\mathrm{Nm^2/C^2}$）。(1) $Q=3.4\\times 10^{-9}\\ \\mathrm{C}, d=1.5\\ \\mathrm{m}$、(2) $Q=3.4\\times 10^{-9}\\ \\mathrm{C}, d=15\\ \\mathrm{cm}$、(3) $Q=8.4\\times 10^{-9}\\ \\mathrm{C}, d=67\\ \\mathrm{cm}$。",
      monkeySummary:
        "電場は下に2乗（$d^2$）、電位は1乗（$d$）！しかも $10^9 \\times 10^{-9} = 1$ で消えるから、実質ただの掛け算・割り算だウキ！",
      formulas: ["V = \\frac{kQ}{d}", "1\\ \\mathrm{cm} = 10^{-2}\\ \\mathrm{m}"],
      traps: ["$15\\ \\mathrm{cm} = 0.15\\ \\mathrm{m}$、$67\\ \\mathrm{cm} = 0.67\\ \\mathrm{m}$ の変換を忘れない！", "$d$ を2乗しない！"],
      steps: [
        {
          stepNo: 1,
          title: "10⁹ と 10⁻⁹ を先に消してから計算",
          visualState: { mode: "potential" },
          monkeyTip: "$9.0\\times 10^9$ と $\\times 10^{-9}$ が見えたら即ペアで消せ！",
          explanationHtml: `
            <ul>
              <li>(1) $9.0 \\times 3.4 \\div 1.5 = 20.4 \\to 20\\ \\mathrm{[V]}$</li>
              <li>(2) 距離が $1/10$（$0.15\\ \\mathrm{m}$）なので 10倍 $\\to 2.0\\times 10^2\\ \\mathrm{[V]}$</li>
              <li>(3) $9.0 \\times 8.4 \\div 0.67 = 112.8\\cdots \\to 1.1\\times 10^2\\ \\mathrm{[V]}$</li>
            </ul>
          `,
          blanks: [
            { label: "(a) 電位 V の公式", type: "formula", answerTex: "\\frac{kQ}{d}" },
            { label: "(b) (1) d = 1.5 m", type: "value", answerTex: "20\\ \\mathrm{[V]}" },
            { label: "(c) (2) d = 15 cm", type: "value", answerTex: "2.0 \\times 10^2\\ \\mathrm{[V]}" },
            { label: "(d) (3) d = 67 cm", type: "value", answerTex: "1.1 \\times 10^2\\ \\mathrm{[V]}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const q = useDefault ? 3.4 : pick([2.0, 3.2, 4.5, 6.0, 8.4]);
          const d = useDefault ? 15 : pick([12, 15, 25, 45, 67]);
          const unit = "cm";
          const dM = d * 1e-2;
          const V = (9.0 * q) / dM;
          return {
            promptHtml: `点電荷 $Q = ${q.toFixed(1)}\\times 10^{-9}\\ \\mathrm{C}$ から距離 $d = ${d}\\ \\mathrm{${unit}}$ 離れた点の電位 $V$ を有効数字2桁で求めよ。`,
            hint: `まず $d$ をメートルに直す：$${d}\\ \\mathrm{cm} = ${dM.toFixed(2)}\\ \\mathrm{m}$。あとは $9.0 \\times ${q.toFixed(1)} \\div ${dM.toFixed(2)}$！`,
            fields: [
              { key: "V", label: "電位 V", unit: "V", answer: V, displayAns: `${fmtSig(V)} [V]`, placeholder: "例: 2.0e2 または 200" }
            ],
            solutionHtml: `$V = \\frac{9.0\\times 10^9 \\times ${q.toFixed(1)}\\times 10^{-9}}{${dM.toFixed(2)}} = \\mathbf{${fmtSig(V)}\\ \\mathrm{[V]}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：電位計算機",
        description: "Q と d（単位も変更可）を変えて確認しよう。",
        params: [
          { key: "q", label: "Q (×10⁻⁹ C)", defaultVal: 3.4, min: 0.5, max: 20, step: 0.1 },
          { key: "d", label: "距離 d の数値", defaultVal: 1.5, min: 0.1, max: 200, step: 0.1 },
          {
            key: "unit",
            label: "d の単位",
            defaultVal: "m",
            choices: [{ label: "m", value: "m" }, { label: "cm", value: "cm" }, { label: "mm", value: "mm" }]
          }
        ],
        compute(v) {
          const factor = v.unit === "cm" ? 1e-2 : v.unit === "mm" ? 1e-3 : 1;
          const dM = v.d * factor;
          const V = (9.0 * v.q) / dM;
          return {
            summaryRows: [
              { label: "m 変換後 d", value: `${fmtSig(dM, 3)} m` },
              { label: "有効数字2桁の答え", value: `${fmtSig(V)} [V]` }
            ],
            notes: ["k=9.0×10⁹ と Q の ×10⁻⁹ が消えるため計算がとても簡単です。"],
            visualOverrides: { q: v.q, dM, V }
          };
        }
      }
    },
    {
      id: "7-2",
      week: 7,
      number: 2,
      title: "電位から電場を求める E = −grad φ（偏微分）",
      subtitle: "坂道を下る向きだからマイナスが付く！",
      difficulty: "★★☆",
      tags: ["偏微分", "grad", "合成関数の微分"],
      statement:
        "$xy$ 平面上の電位が (1) $\\phi = -2x-3y$、(2) $\\phi = -x^2-y^3$、(3) $\\phi = e^{-x^2-y^3}$ のとき、点 $(2,1)$ における電場 $\\vec{E}(2,1)$ を求めよ（小数は有効数字2桁）。",
      monkeySummary:
        "ボールは坂の高い方から低い方へ転がる！だから傾き（微分）にマイナスを付けたのが電場だウキ。(3)は「$e$ のかたまりはそのまま、肩の微分を前に出す」だけ！",
      formulas: [
        "\\vec{E}(x,y) = -\\mathrm{grad}\\,\\phi = \\left(-\\frac{\\partial\\phi}{\\partial x},\\ -\\frac{\\partial\\phi}{\\partial y}\\right)",
        "\\frac{d}{dx}e^{f(x)} = f'(x)e^{f(x)}"
      ],
      traps: [
        "マイナスを忘れると符号が逆になる！$-(-)$ でプラスになることを確認。",
        "(3)の $3e^{-5} = 0.02021\\cdots \\to 0.020$（末尾の 0 を落とさない！）。"
      ],
      steps: [
        {
          stepNo: 1,
          title: "公式と (1) 一次式の偏微分",
          visualState: { mode: "case1" },
          monkeyTip: "$x$ で微分するときは $y$ をただの数字扱い！微分したらゼロで消える。",
          explanationHtml: `
            <p>$\\phi(x,y) = -2x - 3y$ の場合：</p>
            <ul>
              <li>$-\\frac{\\partial\\phi}{\\partial x} = -(-2) = 2$</li>
              <li>$-\\frac{\\partial\\phi}{\\partial y} = -(-3) = 3$</li>
            </ul>
          `,
          blanks: [
            { label: "(a) x成分の定義", type: "formula", answerTex: "-\\frac{\\partial\\phi}{\\partial x}" },
            { label: "(b) y成分の定義", type: "formula", answerTex: "-\\frac{\\partial\\phi}{\\partial y}" },
            { label: "(c) (1) E_x(x,y)", type: "formula", answerTex: "2" },
            { label: "(d) (1) E_y(x,y)", type: "formula", answerTex: "3" },
            { label: "(e) (1) E_x(2,1)", type: "value", answerTex: "2" },
            { label: "(f) (1) E_y(2,1)", type: "value", answerTex: "3" }
          ]
        },
        {
          stepNo: 2,
          title: "(2) 多項式 −x² − y³ の偏微分",
          visualState: { mode: "case2" },
          monkeyTip: "肩の数字を前に降ろして1減らすだけ！$(2,1)$ を代入すれば $(4, 3)$。",
          explanationHtml: `
            <ul>
              <li>$E_x = -(-2x) = 2x \\xrightarrow{(2,1)} 4$</li>
              <li>$E_y = -(-3y^2) = 3y^2 \\xrightarrow{(2,1)} 3$</li>
            </ul>
          `,
          blanks: [
            { label: "(g) (2) E_x(x,y)", type: "formula", answerTex: "2x" },
            { label: "(h) (2) E_y(x,y)", type: "formula", answerTex: "3y^2" },
            { label: "(i) (2) E_x(2,1)", type: "value", answerTex: "4" },
            { label: "(j) (2) E_y(2,1)", type: "value", answerTex: "3" }
          ]
        },
        {
          stepNo: 3,
          title: "(3) 指数関数 e^{−x²−y³} の偏微分",
          visualState: { mode: "case3" },
          monkeyTip: "(2)の結果に、元の $e^{-x^2-y^3}$ をペタッとくっつけるだけ！",
          explanationHtml: `
            <div class="step-math-block">$$\\vec{E}(x,y) = \\left(2xe^{-x^2-y^3},\\ 3y^2 e^{-x^2-y^3}\\right)$$</div>
            <p>$(2,1)$ を代入すると肩は $-2^2 - 1^3 = -5$（$e^{-5} \\approx 0.006738$）。</p>
            <ul>
              <li>$4e^{-5} \\approx 0.02695 \\to 0.027$</li>
              <li>$3e^{-5} \\approx 0.02021 \\to 0.020$</li>
            </ul>
          `,
          blanks: [
            { label: "(k) (3) E_x(x,y)", type: "formula", answerTex: "2xe^{-x^2-y^3}" },
            { label: "(l) (3) E_y(x,y)", type: "formula", answerTex: "3y^2e^{-x^2-y^3}" },
            { label: "(m) e表記 E_x(2,1)", type: "formula", answerTex: "4e^{-5}" },
            { label: "(n) e表記 E_y(2,1)", type: "formula", answerTex: "3e^{-5}" },
            { label: "(o) 小数 E_x(2,1)", type: "value", answerTex: "0.027" },
            { label: "(p) 小数 E_y(2,1)", type: "value", answerTex: "0.020", note: "末尾の0を忘れずに" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const x = useDefault ? 2 : pick([1, 2, 3]);
          const y = useDefault ? 1 : pick([1, 2]);
          const ex = 2 * x;
          const ey = 3 * y * y;
          return {
            promptHtml: `$\\phi(x,y) = -x^2 - y^3$ のとき、点 $(${x}, ${y})$ における電場 $\\vec{E}(${x}, ${y}) = (E_x, E_y)$ を求めよ。`,
            hint: `$E_x = -\\partial\\phi/\\partial x = 2x$、$E_y = -\\partial\\phi/\\partial y = 3y^2$（マイナスを忘れずに！）`,
            fields: [
              { key: "ex", label: `E_x(${x},${y})`, unit: "", answer: ex, displayAns: String(ex), placeholder: "例: 4" },
              { key: "ey", label: `E_y(${x},${y})`, unit: "", answer: ey, displayAns: String(ey), placeholder: "例: 3" }
            ],
            solutionHtml: `$E_x = 2\\times${x} = \\mathbf{${ex}}$、$E_y = 3\\times${y}^2 = \\mathbf{${ey}}$`
          };
        }
      },
      simulator: {
        title: "自由実験：座標 (x₀, y₀) 偏微分",
        description: "座標を変えると等電位線上のテスト球が転がる向きと数値が更新されます。",
        params: [
          { key: "x0", label: "x₀", defaultVal: 2, min: -2, max: 3, step: 0.5 },
          { key: "y0", label: "y₀", defaultVal: 1, min: -2, max: 2, step: 0.5 }
        ],
        compute(v) {
          const x = v.x0, y = v.y0;
          const ex2 = 2 * x, ey2 = 3 * y * y;
          const p = -(x * x) - y * y * y;
          const ep = Math.exp(p);
          return {
            summaryRows: [
              { label: "(2) E(x₀,y₀)", value: `(${ex2}, ${ey2})` },
              { label: "指数 −x₀²−y₀³", value: `${p.toFixed(2)}` },
              { label: "(3) 小数 (有効2桁)", value: `(${fmtSig(ex2 * ep)}, ${fmtSig(ey2 * ep)})` }
            ],
            notes: ["等電位線と電場ベクトルはつねに垂直に交わり、低い方へ向きます。"],
            visualOverrides: { x0: x, y0: y, ex2, ey2 }
          };
        }
      }
    },
    {
      id: "7-3",
      week: 7,
      number: 3,
      title: "電場の積分から仕事と電位差を導出",
      subtitle: "$1/r^2$ を積分すると $-1/r$！引き算で $\\frac{1}{r_A}-\\frac{1}{r_B}$。",
      difficulty: "★★☆",
      tags: ["積分", "仕事", "電位差"],
      statement:
        "原点 O に点電荷 $Q$ がある。距離 $r_A$ の点 A から距離 $r_B$ の点 B へ電荷 $q$ を動かすとき、(1) 電場 $E(r)$、(2) 電気力の仕事 $W_{A\\to B}$、(3) 電位差 $V_A - V_B$ を求めよ。",
      monkeySummary:
        "仕事＝力×距離の足し算（積分）！電位差は「仕事から $q$ を割って消しただけ」の 1 C あたりの仕事だウキ！",
      formulas: [
        "W_{A\\to B} = \\int_{r_A}^{r_B} qE(r)\\,dr",
        "\\int \\frac{1}{r^2}\\,dr = -\\frac{1}{r}"
      ],
      traps: ["$[-1/r]_{r_A}^{r_B} = (-1/r_B) - (-1/r_A) = \\frac{1}{r_A} - \\frac{1}{r_B}$！順番が逆にならないよう注意。"],
      steps: [
        {
          stepNo: 1,
          title: "電場を積分して仕事・電位差を出す",
          visualState: { mode: "integral" },
          monkeyTip: "マイナス付きの積分で上下ひっくり返る！最後は $q$ で割るだけ。",
          explanationHtml: `
            <div class="step-math-block">$$E(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$$</div>
            <div class="step-math-block">$$W_{A\\to B} = \\frac{qQ}{4\\pi\\varepsilon_0}\\left[-\\frac{1}{r}\\right]_{r_A}^{r_B} = \\frac{qQ}{4\\pi\\varepsilon_0}\\left(\\frac{1}{r_A}-\\frac{1}{r_B}\\right)$$</div>
            <p>$V_A - V_B = W_{A\\to B}/q$ なので、$q$ を消すだけで (3) の完成です。</p>
          `,
          blanks: [
            { label: "(a) 電場 E(r)", type: "formula", answerTex: "\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}" },
            { label: "(b) 仕事 W_{A→B}", type: "formula", answerTex: "\\frac{qQ}{4\\pi\\varepsilon_0}\\left(\\frac{1}{r_A}-\\frac{1}{r_B}\\right)" },
            { label: "(c) 電位差 V_A − V_B", type: "formula", answerTex: "\\frac{Q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{r_A}-\\frac{1}{r_B}\\right)" }
          ]
        }
      ],
      simulator: {
        title: "積分の面積＝仕事スライダー",
        description: "出発点 r_A と到着点 r_B を動かして面積（仕事）の変化を見よう。",
        params: [
          { key: "rA", label: "出発点 r_A", defaultVal: 1.0, min: 0.5, max: 3.0, step: 0.1 },
          { key: "rB", label: "到着点 r_B", defaultVal: 2.5, min: 0.5, max: 4.0, step: 0.1 }
        ],
        compute(v) {
          const val = 1 / v.rA - 1 / v.rB;
          return {
            summaryRows: [
              { label: "1/r_A − 1/r_B", value: `${val.toFixed(3)}` },
              { label: "仕事の符号", value: val > 0 ? "正（自然に押される）" : val < 0 ? "負（押し返す必要）" : "0" }
            ],
            notes: ["Q, q > 0 のとき遠くへ離れる（r_B > r_A）と仕事は正になります。"],
            visualOverrides: { rA: v.rA, rB: v.rB }
          };
        }
      }
    },
    {
      id: "7-4",
      week: 7,
      number: 4,
      title: "直線上の2点電荷 +Q, +2Q の力・電場・電位差",
      subtitle: "力と電場はベクトル（引き算）、電位はスカラー（そのまま足し算）！",
      difficulty: "★★☆",
      tags: ["ベクトルとスカラー", "分数計算", "超重要"],
      statement:
        "等間隔 $d$ で並んだ点 A, B, C, D がある。A に $+Q$、D に $+2Q$ を置く（$Q>0$）。(1) 点 B に $+q$ を置いたときの力 $|\\vec{F}_B|$、(2) $|\\vec{E}_B|$、(3) $|\\vec{E}_C|$、(4) 電位差 $V_B - V_C$ を求めよ。",
      monkeySummary:
        "力・電場は矢印の押し合い（逆向きは引き算！）、電位はただの高さ（プラス同士はそのまま足し算！）だウキ！",
      formulas: ["F = qE", "|\\vec{E}| = ||\\vec{E}_A|-|\\vec{E}_D||", "V = V_A + V_D"],
      traps: ["$BD = 2d$ を2乗すると $4d^2$！", "電位 $V$ の分母は2乗しない！$V_B - V_C$ はマイナスになる！"],
      steps: [
        {
          stepNo: 1,
          title: "(1)(2) 点Bの力と電場（qを消すだけ！）",
          visualState: { mode: "pointB" },
          monkeyTip: "Dは電気量2倍だけど距離も2倍（2乗で4倍）だから $2/4 = 1/2$ になってAに負けるぞ！",
          explanationHtml: `
            <ul>
              <li>A からの力：$k\\frac{Qq}{d^2}$（右向き）</li>
              <li>D からの力：$k\\frac{2Qq}{(2d)^2} = k\\frac{Qq}{2d^2}$（左向き）</li>
            </ul>
            <p>逆向きなので引き算すると $|\\vec{F}_B| = k\\frac{Qq}{2d^2}$。(2)は $q$ を取るだけです！</p>
          `,
          blanks: [
            { label: "(a) |F_{B←A}|", type: "formula", answerTex: "\\frac{kQq}{d^2}" },
            { label: "(b) |F_{B←D}|", type: "formula", answerTex: "\\frac{kQq}{2d^2}" },
            { label: "(c) |F_B|", type: "formula", answerTex: "k\\frac{Qq}{2d^2}" },
            { label: "(d) |E_{B←A}|", type: "formula", answerTex: "k\\frac{Q}{d^2}" },
            { label: "(e) |E_{B←D}|", type: "formula", answerTex: "k\\frac{Q}{2d^2}" },
            { label: "(f) |E_B|", type: "formula", answerTex: "\\frac{kQ}{2d^2}" }
          ]
        },
        {
          stepNo: 2,
          title: "(3) 点Cの電場（Dが近すぎて圧勝）",
          visualState: { mode: "pointC" },
          monkeyTip: "今度は D が隣（$d$）で2倍パワー！$2 - 1/4 = 7/4$ だ。",
          explanationHtml: `
            <div class="step-math-block">$$|\\vec{E}_C| = \\left|k\\frac{Q}{4d^2} - k\\frac{2Q}{d^2}\\right| = \\frac{7kQ}{4d^2}$$</div>
          `,
          blanks: [
            { label: "(g) |E_{C←A}|", type: "formula", answerTex: "k\\frac{Q}{4d^2}" },
            { label: "(h) |E_{C←D}|", type: "formula", answerTex: "k\\frac{2Q}{d^2}" },
            { label: "(i) |E_C|", type: "formula", answerTex: "\\frac{7kQ}{4d^2}" }
          ]
        },
        {
          stepNo: 3,
          title: "(4) 電位差 V_B − V_C（向きゼロ！そのまま足す）",
          visualState: { mode: "potential_diff" },
          monkeyTip: "電位は「標高」だから右も左も関係なし！Dに近い C の方が高いから $V_B - V_C$ はマイナス。",
          explanationHtml: `
            <p>$V_B = k\\frac{Q}{d} + k\\frac{Q}{d} = \\frac{2kQ}{d}$、$V_C = k\\frac{Q}{2d} + k\\frac{2Q}{d} = \\frac{5kQ}{2d}$</p>
            <div class="step-math-block">$$V_B - V_C = \\frac{2kQ}{d} - \\frac{5kQ}{2d} = -\\frac{kQ}{2d}$$</div>
          `,
          blanks: [
            { label: "(j) V_{B←A}", type: "formula", answerTex: "k\\frac{Q}{d}" },
            { label: "(k) V_{B←D}", type: "formula", answerTex: "k\\frac{Q}{d}" },
            { label: "(l) V_B", type: "formula", answerTex: "\\frac{2kQ}{d}" },
            { label: "(m) V_{C←A}", type: "formula", answerTex: "k\\frac{Q}{2d}" },
            { label: "(n) V_{C←D}", type: "formula", answerTex: "k\\frac{2Q}{d}" },
            { label: "(o) V_C", type: "formula", answerTex: "\\frac{5kQ}{2d}" },
            { label: "(p) V_B − V_C", type: "formula", answerTex: "-\\frac{kQ}{2d}" }
          ]
        }
      ],
      drill: {
        generate(useDefault) {
          const nA = useDefault ? 1 : pick([1, 2, 3]);
          const nD = useDefault ? 2 : pick([2, 3, 4, 5]);
          const eB = Math.abs(4 * nA - nD) / 4;
          const eC = Math.abs(nA - 4 * nD) / 4;
          const dv = (nA - nD) / 2;
          return {
            promptHtml: `点 A に $+${nA}Q$、点 D に $+${nD}Q$ を置くとき、$|\\vec{E}_B|$（$\\frac{kQ}{d^2}$ の係数）、$|\\vec{E}_C|$（同係数）、$V_B - V_C$（$\\frac{kQ}{d}$ の係数）を分数または小数で答えよ。`,
            hint: `電場は逆向きなので引き算（分母 $4$ に通分）、電位はそのまま足し算（分母 $2$ に通分）！`,
            fields: [
              { key: "eB", label: "|E_B| の係数 (×kQ/d²)", unit: "", answer: eB, displayAns: fmtFrac(Math.abs(4 * nA - nD), 4), placeholder: "例: 1/2" },
              { key: "eC", label: "|E_C| の係数 (×kQ/d²)", unit: "", answer: eC, displayAns: fmtFrac(Math.abs(nA - 4 * nD), 4), placeholder: "例: 7/4" },
              { key: "dv", label: "V_B − V_C の係数 (×kQ/d)", unit: "", answer: dv, displayAns: fmtFrac(nA - nD, 2), placeholder: "例: -1/2" }
            ],
            solutionHtml: `$|E_B| = ${fmtFrac(Math.abs(4 * nA - nD), 4)}\\frac{kQ}{d^2}$、$|E_C| = ${fmtFrac(Math.abs(nA - 4 * nD), 4)}\\frac{kQ}{d^2}$、$V_B-V_C = ${fmtFrac(nA - nD, 2)}\\frac{kQ}{d}$`
          };
        }
      },
      simulator: {
        title: "自由実験：電荷倍率チェンジ",
        description: "Aの +n_A Q と Dの +n_D Q を変えて分数結果をリアルタイム確認。",
        params: [
          { key: "nA", label: "点Aの倍率 n_A", defaultVal: 1, min: 1, max: 5, step: 1 },
          { key: "nD", label: "点Dの倍率 n_D", defaultVal: 2, min: 1, max: 6, step: 1 }
        ],
        compute(v) {
          return {
            summaryRows: [
              { label: "|E_B| (×kQ/d²)", value: fmtFrac(Math.abs(4 * v.nA - v.nD), 4) },
              { label: "|E_C| (×kQ/d²)", value: fmtFrac(Math.abs(v.nA - 4 * v.nD), 4) },
              { label: "V_B − V_C (×kQ/d)", value: fmtFrac(v.nA - v.nD, 2) }
            ],
            notes: ["デフォルト (1, 2) で 1/2, 7/4, −1/2 と模範解答に完全一致。"],
            visualOverrides: { nA: v.nA, nD: v.nD }
          };
        }
      }
    }
  );
})();
