/* =========================================================
   物理学II 後期テスト攻略: 全25問 動くアニメーション図解 (visuals.js)
   - CSS @keyframes SVGアニメーション（軽量60fps）
   - 5問（11-1, 11-3, 11-4, 12-1, 12-4）は連続 Canvas/RAF アニメーション
   - 一時停止トグル連動 & 切替時の確実なクリーンアップ
   ========================================================= */
(function () {
  window.PhysicsApp = window.PhysicsApp || {};
  const App = window.PhysicsApp;

  let activeRafId = null;
  let globalPaused = false;

  function stopAnimation() {
    if (activeRafId !== null) {
      cancelAnimationFrame(activeRafId);
      activeRafId = null;
    }
  }

  function svgWrap(inner, w = 520, h = 210) {
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;">
      <defs>
        <marker id="mRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#E63946"/></marker>
        <marker id="mBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/></marker>
        <marker id="mGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
        <marker id="mAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706"/></marker>
        <marker id="mDark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker>
      </defs>
      ${inner}
    </svg>`;
  }

  /**
   * ctx.roundRect 非対応のモバイルブラウザでも動作する角丸矩形塗りつぶしヘルパー
   */
  function fillRoundRect(ctx, x, y, w, h, r) {
    if (h <= 0 || w <= 0) return;
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
    ctx.fill();
  }

  // ---- 6-1: 2点電荷の電場（波紋＋矢印伸び＋合成ポップ） ----
  function draw6_1(state, ov) {
    const mode = state.mode || "p_dist";
    if (mode === "p_dist" || mode === "p_sum") {
      const eA = ov.eA || 540, eB = ov.eB || 1500, eP = ov.eP || 960;
      const scale = 72 / Math.max(eB, 1);
      const lenA = Math.max(22, eA * scale);
      const lenB = Math.max(32, eB * scale);
      const lenP = Math.max(20, Math.abs(eP) * scale);
      return svgWrap(`
        <line x1="25" y1="125" x2="495" y2="125" stroke="#CBD5E1" stroke-width="2"/>
        <!-- 湧き出し・吸い込み波紋 -->
        <circle cx="95" cy="125" r="22" fill="none" stroke="#E63946" stroke-width="2" class="anim-pulse"/>
        <circle cx="245" cy="125" r="24" fill="none" stroke="#2563EB" stroke-width="2" class="anim-pulse-in"/>
        <circle cx="95" cy="125" r="16" fill="#E63946"/><text x="95" y="130" text-anchor="middle" fill="#fff" font-size="15" font-weight="900">+</text>
        <text x="95" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">A (+Q)</text>
        <circle cx="170" cy="125" r="3" fill="#64748B"/><text x="170" y="146" text-anchor="middle" font-size="10" fill="#64748B">O</text>
        <circle cx="245" cy="125" r="16" fill="#2563EB"/><text x="245" y="130" text-anchor="middle" fill="#fff" font-size="17" font-weight="900">−</text>
        <text x="245" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">B (−Q)</text>
        <circle cx="385" cy="125" r="7" fill="#0F172A"/><text x="385" y="158" text-anchor="middle" font-size="12" font-weight="900">P</text>
        <!-- 距離表示 -->
        <line x1="95" y1="184" x2="385" y2="184" stroke="#E63946" stroke-width="1.5" marker-start="url(#mRed)" marker-end="url(#mRed)"/>
        <text x="240" y="199" text-anchor="middle" font-size="10" font-weight="700" fill="#E63946">d_AP = ${ov.op ? (ov.op + ov.L / 2).toFixed(2) : "0.50"} m</text>
        <line x1="245" y1="170" x2="385" y2="170" stroke="#2563EB" stroke-width="1.5" marker-start="url(#mBlue)" marker-end="url(#mBlue)"/>
        <text x="315" y="167" text-anchor="middle" font-size="10" font-weight="700" fill="#2563EB">d_BP = ${ov.op ? (ov.op - ov.L / 2).toFixed(2) : "0.30"} m</text>
        <!-- 矢印 -->
        <line x1="385" y1="100" x2="${385 + lenA}" y2="100" stroke="#E63946" stroke-width="3.5" marker-end="url(#mRed)" class="anim-grow"/>
        <text x="${385 + lenA / 2}" y="90" text-anchor="middle" font-size="10" font-weight="800" fill="#E63946">E←A</text>
        <line x1="385" y1="74" x2="${385 - lenB}" y2="74" stroke="#2563EB" stroke-width="3.5" marker-end="url(#mBlue)"/>
        <text x="${385 - lenB / 2}" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#2563EB">E←B (大!)</text>
        ${mode === "p_sum" ? `
          <g class="anim-pop">
            <rect x="135" y="12" width="235" height="40" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
            <text x="220" y="29" text-anchor="middle" font-size="10" font-weight="800" fill="#065F46">合成 E_P（B→A向き）</text>
            <line x1="340" y1="38" x2="${340 - lenP}" y2="38" stroke="#059669" stroke-width="4" marker-end="url(#mGreen)"/>
          </g>
        ` : ""}
      `);
    }
    return svgWrap(`
      <polygon points="155,172 325,172 240,46" fill="#FFFBEB" stroke="#94A3B8" stroke-dasharray="5 5" stroke-width="2"/>
      <circle cx="155" cy="172" r="20" fill="none" stroke="#E63946" stroke-width="1.8" class="anim-pulse"/>
      <circle cx="325" cy="172" r="20" fill="none" stroke="#2563EB" stroke-width="1.8" class="anim-pulse-in"/>
      <circle cx="155" cy="172" r="14" fill="#E63946"/><text x="155" y="177" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">+</text>
      <text x="140" y="198" text-anchor="middle" font-size="11" font-weight="700">A</text>
      <circle cx="325" cy="172" r="14" fill="#2563EB"/><text x="325" y="177" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">−</text>
      <text x="340" y="198" text-anchor="middle" font-size="11" font-weight="700">B</text>
      <circle cx="240" cy="46" r="6" fill="#0F172A"/><text x="240" y="28" text-anchor="middle" font-size="12" font-weight="900">Q (正三角形)</text>
      <line x1="240" y1="46" x2="274" y2="-2" stroke="#E63946" stroke-width="2.5" marker-end="url(#mRed)"/>
      <line x1="240" y1="46" x2="274" y2="96" stroke="#2563EB" stroke-width="2.5" marker-end="url(#mBlue)"/>
      <line x1="240" y1="46" x2="240" y2="8" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3" class="anim-blink"/>
      <line x1="240" y1="46" x2="240" y2="88" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3" class="anim-blink"/>
      <text x="172" y="22" font-size="10" fill="#64748B" font-weight="700">y成分は打ち消し0！</text>
      <line x1="240" y1="46" x2="345" y2="46" stroke="#059669" stroke-width="4.5" marker-end="url(#mGreen)" class="anim-grow"/>
      <g class="anim-pop">
        <rect x="355" y="30" width="128" height="32" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
        <text x="419" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#065F46">x成分が2倍合体！</text>
      </g>
    `);
  }

  // ---- 6-2: ガウスの法則 ----
  function draw6_2(state, ov) {
    const ratio = ov.ratio !== undefined ? ov.ratio : state.mode === "outer" ? 1.5 : 0.65;
    const gx = 125, gy = 108, aR = 46;
    const rPx = Math.min(82, Math.max(8, ratio * aR));
    const px = 275 + (ratio / 3) * 205;
    const py = 175 - (ratio < 1 ? ratio : 1 / (ratio * ratio)) * 120;
    return svgWrap(`
      <circle cx="${gx}" cy="${gy}" r="${aR}" fill="rgba(230,57,70,0.16)" stroke="#E63946" stroke-width="2.5"/>
      <line x1="${gx}" y1="${gy}" x2="${gx + 76}" y2="${gy}" stroke="#F59E0B" stroke-width="2" class="anim-flow"/>
      <line x1="${gx}" y1="${gy}" x2="${gx - 76}" y2="${gy}" stroke="#F59E0B" stroke-width="2" class="anim-flow"/>
      <line x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy - 76}" stroke="#F59E0B" stroke-width="2" class="anim-flow"/>
      <line x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy + 76}" stroke="#F59E0B" stroke-width="2" class="anim-flow"/>
      <circle cx="${gx}" cy="${gy}" r="${rPx}" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="6 4" class="anim-spin"/>
      <text x="${gx}" y="20" text-anchor="middle" font-size="11" font-weight="800" fill="#2563EB">ガウス球 r/a = ${ratio.toFixed(2)}</text>
      <text x="${gx}" y="${gy + aR + 22}" text-anchor="middle" font-size="10" font-weight="700" fill="#E63946">帯電球 (半径 a)</text>
      <line x1="275" y1="175" x2="495" y2="175" stroke="#334155" stroke-width="2" marker-end="url(#mDark)"/>
      <line x1="275" y1="175" x2="275" y2="32" stroke="#334155" stroke-width="2" marker-end="url(#mDark)"/>
      <line x1="343" y1="55" x2="343" y2="175" stroke="#CBD5E1" stroke-dasharray="4 4"/>
      <text x="343" y="191" text-anchor="middle" font-size="10" font-weight="700">a</text>
      <text x="268" y="58" text-anchor="end" font-size="9" font-weight="700">1/a²</text>
      <path d="M 275 175 L 343 55 Q 395 148 488 164" fill="none" stroke="#059669" stroke-width="3"/>
      <circle cx="${px}" cy="${py}" r="6" fill="#E63946" stroke="#fff" stroke-width="2" class="anim-pop"/>
      <text x="295" y="108" font-size="9" fill="#065F46" font-weight="700">r/a³</text>
      <text x="415" y="125" font-size="9" fill="#065F46" font-weight="700">1/r²</text>
    `);
  }

  // ---- 7-1: 点電荷の電位 ----
  function draw7_1(state, ov) {
    const V = ov.V || 20.4;
    return svgWrap(`
      <path d="M 60 175 Q 115 24 460 162" fill="none" stroke="#2563EB" stroke-width="3"/>
      <path d="M 60 175 Q 115 24 460 162" fill="none" stroke="#93C5FD" stroke-width="6" opacity="0.4" class="anim-flow"/>
      <line x1="50" y1="175" x2="480" y2="175" stroke="#334155" stroke-width="2" marker-end="url(#mDark)"/>
      <line x1="50" y1="175" x2="50" y2="24" stroke="#334155" stroke-width="2" marker-end="url(#mDark)"/>
      <circle cx="50" cy="175" r="18" fill="none" stroke="#E63946" stroke-width="2" class="anim-pulse"/>
      <circle cx="50" cy="175" r="12" fill="#E63946"/><text x="50" y="179" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">+</text>
      <text x="486" y="179" font-size="11" font-weight="700">d</text>
      <rect x="240" y="42" width="210" height="58" rx="12" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2" class="anim-pop"/>
      <text x="345" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">V = kQ/d（1乗で減る！）</text>
      <text x="345" y="88" text-anchor="middle" font-size="18" font-weight="900" fill="#B45309" font-family="JetBrains Mono">${App.helpers.fmtSig(V)} [V]</text>
    `);
  }

  // ---- 7-2: E = -grad φ（等電位線を転がる球） ----
  function draw7_2(state, ov) {
    const x0 = ov.x0 !== undefined ? ov.x0 : 2, y0 = ov.y0 !== undefined ? ov.y0 : 1;
    const cx = 250 + x0 * 35, cy = 112 - y0 * 32;
    const ex = ov.ex2 !== undefined ? ov.ex2 : 4, ey = ov.ey2 !== undefined ? ov.ey2 : 3;
    const mag = Math.hypot(ex, ey) || 1;
    const vx = (ex / mag) * 46, vy = -(ey / mag) * 46;
    return svgWrap(`
      <rect x="40" y="16" width="440" height="178" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
      <ellipse cx="250" cy="112" rx="42" ry="30" fill="none" stroke="#93C5FD" stroke-width="1.5"/>
      <ellipse cx="250" cy="112" rx="92" ry="56" fill="none" stroke="#60A5FA" stroke-width="1.5"/>
      <ellipse cx="250" cy="112" rx="145" ry="78" fill="none" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="6 4" class="anim-spin"/>
      <circle cx="${cx}" cy="${cy}" r="6" fill="#0F172A"/>
      <line x1="${cx}" y1="${cy}" x2="${cx + vx}" y2="${cy + vy}" stroke="#E63946" stroke-width="4" marker-end="url(#mRed)"/>
      <circle cx="${cx + vx * 0.4}" cy="${cy + vy * 0.4}" r="5" fill="#F59E0B" class="anim-pulse"/>
      <text x="58" y="38" font-size="11" font-weight="800" fill="#2563EB">青：等電位線（山の等高線）</text>
      <text x="58" y="55" font-size="11" font-weight="800" fill="#E63946">赤：E = −grad φ（下り坂向き）</text>
    `);
  }

  // ---- 7-3: 電場の積分 ----
  function draw7_3(state, ov) {
    const rA = ov.rA || 1.0, rB = ov.rB || 2.5;
    const xA = 75 + Math.min(rA, rB) * 90, xB = 75 + Math.max(rA, rB) * 90;
    const yFn = (r) => 176 - Math.min(138, 110 / (r * r));
    let area = `M ${xA} 176 `;
    for (let x = xA; x <= xB; x += 4) area += `L ${x} ${yFn((x - 75) / 90)} `;
    area += `L ${xB} 176 Z`;
    let curve = "";
    for (let r = 0.85; r <= 4.5; r += 0.1) curve += `${r === 0.85 ? "M" : "L"} ${75 + r * 90} ${yFn(r)} `;
    return svgWrap(`
      <path d="${area}" fill="rgba(245,158,11,0.32)"/>
      <path d="${curve}" fill="none" stroke="#2563EB" stroke-width="3"/>
      <path d="${curve}" fill="none" stroke="#93C5FD" stroke-width="5" opacity="0.45" class="anim-flow"/>
      <line x1="60" y1="176" x2="480" y2="176" stroke="#334155" stroke-width="2" marker-end="url(#mDark)"/>
      <line x1="60" y1="176" x2="60" y2="24" stroke="#334155" stroke-width="2" marker-end="url(#mDark)"/>
      <text x="${xA}" y="194" text-anchor="middle" font-size="11" font-weight="800">r_A</text>
      <text x="${xB}" y="194" text-anchor="middle" font-size="11" font-weight="800">r_B</text>
      <text x="${(xA + xB) / 2}" y="160" text-anchor="middle" font-size="11" font-weight="900" fill="#92400E">面積 = 仕事 W</text>
    `);
  }

  // ---- 7-4: 直線上の A,B,C,D ----
  function draw7_4(state, ov) {
    const nA = ov.nA || 1, nD = ov.nD || 2;
    const isB = state.mode === "pointB", isC = state.mode === "pointC";
    return svgWrap(`
      <line x1="40" y1="118" x2="480" y2="118" stroke="#94A3B8" stroke-width="2"/>
      <circle cx="85" cy="118" r="18" fill="#E63946"/><text x="85" y="123" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">+${nA}Q</text>
      <text x="85" y="152" text-anchor="middle" font-size="11" font-weight="800">A</text>
      <circle cx="202" cy="118" r="${isB ? 10 : 7}" fill="${isB ? "#D97706" : "#0F172A"}" class="${isB ? "anim-pop" : ""}"/>
      <text x="202" y="152" text-anchor="middle" font-size="11" font-weight="800">B</text>
      <circle cx="318" cy="118" r="${isC ? 10 : 7}" fill="${isC ? "#D97706" : "#0F172A"}" class="${isC ? "anim-pop" : ""}"/>
      <text x="318" y="152" text-anchor="middle" font-size="11" font-weight="800">C</text>
      <circle cx="435" cy="118" r="20" fill="#E63946"/><text x="435" y="123" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">+${nD}Q</text>
      <text x="435" y="152" text-anchor="middle" font-size="11" font-weight="800">D</text>
      <line x1="202" y1="86" x2="262" y2="86" stroke="#E63946" stroke-width="3" marker-end="url(#mRed)" class="anim-grow"/>
      <line x1="202" y1="68" x2="162" y2="68" stroke="#2563EB" stroke-width="3" marker-end="url(#mBlue)"/>
      <line x1="318" y1="86" x2="348" y2="86" stroke="#E63946" stroke-width="3" marker-end="url(#mRed)"/>
      <line x1="318" y1="68" x2="245" y2="68" stroke="#2563EB" stroke-width="3.5" marker-end="url(#mBlue)"/>
      <rect x="95" y="166" width="330" height="32" rx="16" fill="#FFFBEB" stroke="#F59E0B"/>
      <text x="260" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="#92400E">電場は矢印の引き算！ 電位 V はそのまま足し算！</text>
    `);
  }

  // ---- 8-1: 平行板キャパシター ----
  function draw8_1(state, ov) {
    const gap = 50 + (ov.dNorm || 0.35) * 80;
    const x1 = 260 - gap / 2, x2 = 260 + gap / 2;
    return svgWrap(`
      <rect x="${x1 - 14}" y="38" width="14" height="130" rx="3" fill="#E63946"/>
      <rect x="${x2}" y="38" width="14" height="130" rx="3" fill="#2563EB"/>
      <rect x="${x1}" y="38" width="${gap}" height="130" fill="rgba(245,158,11,0.16)"/>
      <line x1="${x1 + 4}" y1="64" x2="${x2 - 4}" y2="64" stroke="#E63946" stroke-width="2.5" class="anim-flow"/>
      <line x1="${x1 + 4}" y1="103" x2="${x2 - 4}" y2="103" stroke="#E63946" stroke-width="2.5" class="anim-flow"/>
      <line x1="${x1 + 4}" y1="142" x2="${x2 - 4}" y2="142" stroke="#E63946" stroke-width="2.5" class="anim-flow"/>
      <text x="${x1 - 24}" y="108" text-anchor="end" font-size="13" font-weight="900" fill="#E63946">+Q</text>
      <text x="${x2 + 24}" y="108" text-anchor="start" font-size="13" font-weight="900" fill="#2563EB">−Q</text>
      <text x="260" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#BE123C">超注意：1 cm² = 10⁻⁴ m²！</text>
      <text x="260" y="192" text-anchor="middle" font-size="11" font-weight="700">間隔 d ／ 比誘電率 ε_r</text>
    `);
  }

  // ---- 8-2: 3個キャパシター回路（電荷粒フロー） ----
  function draw8_2(state, ov) {
    const CA = ov.CA || 18, CB = ov.CB || 3, CC = ov.CC || 6, V = ov.V || 12;
    return svgWrap(`
      <polyline points="85,158 85,62 185,62" fill="none" stroke="#334155" stroke-width="3"/>
      <polyline points="85,158 85,62 185,62" fill="none" stroke="#F59E0B" stroke-width="4" class="anim-flow"/>
      <line x1="185" y1="44" x2="185" y2="80" stroke="#E63946" stroke-width="4"/>
      <line x1="198" y1="44" x2="198" y2="80" stroke="#2563EB" stroke-width="4"/>
      <text x="191" y="34" text-anchor="middle" font-size="11" font-weight="800">C_A=${CA}μF</text>
      <line x1="198" y1="62" x2="275" y2="62" stroke="#334155" stroke-width="3"/>
      <polyline points="275,62 275,36 335,36" fill="none" stroke="#334155" stroke-width="2.5"/>
      <line x1="335" y1="22" x2="335" y2="50" stroke="#E63946" stroke-width="3.5"/>
      <line x1="346" y1="22" x2="346" y2="50" stroke="#2563EB" stroke-width="3.5"/>
      <polyline points="346,36 405,36 405,62" fill="none" stroke="#334155" stroke-width="2.5"/>
      <text x="340" y="16" text-anchor="middle" font-size="10" font-weight="800">C_B=${CB}μF</text>
      <polyline points="275,62 275,92 335,92" fill="none" stroke="#334155" stroke-width="2.5"/>
      <line x1="335" y1="78" x2="335" y2="106" stroke="#E63946" stroke-width="3.5"/>
      <line x1="346" y1="78" x2="346" y2="106" stroke="#2563EB" stroke-width="3.5"/>
      <polyline points="346,92 405,92 405,62" fill="none" stroke="#334155" stroke-width="2.5"/>
      <text x="340" y="122" text-anchor="middle" font-size="10" font-weight="800">C_C=${CC}μF</text>
      <polyline points="405,62 445,62 445,158 272,158" fill="none" stroke="#334155" stroke-width="3"/>
      <polyline points="85,158 258,158" fill="none" stroke="#334155" stroke-width="3"/>
      <line x1="258" y1="140" x2="258" y2="176" stroke="#0F172A" stroke-width="3"/>
      <line x1="272" y1="148" x2="272" y2="168" stroke="#0F172A" stroke-width="5"/>
      <text x="265" y="196" text-anchor="middle" font-size="12" font-weight="800">電源 V = ${V} V</text>
    `);
  }

  // ---- 8-3: 金属板スライドイン ----
  function draw8_3(state, ov) {
    const td = ov.td !== undefined ? ov.td : 0.4;
    const sw = ov.sw || (state.mode === "switch_open" ? "open" : "closed");
    const mW = td * 140, mx = 260 - mW / 2;
    const uRatio = sw === "closed" ? 1 / (1 - td) : 1 - td;
    return svgWrap(`
      <rect x="172" y="42" width="12" height="122" fill="#E63946"/>
      <rect x="336" y="42" width="12" height="122" fill="#2563EB"/>
      <g class="anim-slide-in">
        <rect x="${mx}" y="48" width="${mW}" height="110" rx="4" fill="#64748B" stroke="#1E293B" stroke-width="2"/>
        <text x="260" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">金属(E=0)</text>
      </g>
      <text x="260" y="186" text-anchor="middle" font-size="11" font-weight="800">すき間 = d − t　｜　エネルギー倍率: ×${uRatio.toFixed(2)}</text>
      <rect x="120" y="8" width="280" height="26" rx="13" fill="${sw === "closed" ? "#ECFDF5" : "#FFF1F2"}" stroke="${sw === "closed" ? "#059669" : "#E63946"}"/>
      <text x="260" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="${sw === "closed" ? "#065F46" : "#9F1239"}">
        ${sw === "closed" ? "スイッチ閉 (V一定) → 増加 (+)" : "スイッチ開 (Q一定) → 減少 (−)"}
      </text>
    `);
  }

  // ---- 9-1: I-V グラフ + 電流フロー ----
  function draw9_1(state, ov) {
    const R1 = ov.R1 || 30, R2 = ov.R2 || 20;
    const yAt = (R) => Math.max(30, 174 - (100 / R) * 24);
    return svgWrap(`
      <line x1="65" y1="174" x2="290" y2="174" stroke="#334155" stroke-width="2" marker-end="url(#mDark)"/>
      <line x1="65" y1="174" x2="65" y2="22" stroke="#334155" stroke-width="2" marker-end="url(#mDark)"/>
      <line x1="65" y1="174" x2="270" y2="${yAt(R2)}" stroke="#E63946" stroke-width="3.5" class="anim-grow"/>
      <line x1="65" y1="174" x2="270" y2="${yAt(R1)}" stroke="#2563EB" stroke-width="3.5" class="anim-grow"/>
      <text x="276" y="${yAt(R2) + 4}" font-size="11" font-weight="800" fill="#E63946">R₂=${R2}Ω</text>
      <text x="276" y="${yAt(R1) + 4}" font-size="11" font-weight="800" fill="#2563EB">R₁=${R1}Ω</text>
      <rect x="345" y="45" width="145" height="110" rx="10" fill="none" stroke="#334155" stroke-width="2.5"/>
      <rect x="345" y="45" width="145" height="110" rx="10" fill="none" stroke="#059669" stroke-width="3" class="anim-flow"/>
      <text x="417" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#065F46">R = V ÷ I</text>
      <text x="175" y="196" text-anchor="middle" font-size="10" fill="#64748B">傾きが急なほど抵抗は小さい！</text>
    `);
  }

  // ---- 9-2: キルヒホッフ 2ループ電流フロー ----
  function draw9_2(state, ov) {
    return svgWrap(`
      <rect x="95" y="34" width="240" height="68" fill="rgba(230,57,70,0.05)" stroke="#334155" stroke-width="2.5"/>
      <rect x="95" y="34" width="240" height="68" fill="none" stroke="#E63946" stroke-width="3" class="anim-flow"/>
      <rect x="95" y="102" width="330" height="74" fill="rgba(37,99,235,0.05)" stroke="#334155" stroke-width="2.5"/>
      <rect x="95" y="102" width="330" height="74" fill="none" stroke="#2563EB" stroke-width="3" class="anim-flow"/>
      <circle cx="95" cy="102" r="6" fill="#0F172A"/><text x="80" y="106" text-anchor="end" font-size="12" font-weight="900">A</text>
      <circle cx="335" cy="102" r="7" fill="#E63946" class="anim-pulse"/>
      <circle cx="335" cy="102" r="6" fill="#E63946"/><text x="335" y="88" text-anchor="middle" font-size="11" font-weight="900" fill="#E63946">B(合流)</text>
      <text x="215" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#E63946">I₁=${(ov.I1 ?? 0.11).toFixed(2)}A</text>
      <text x="215" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="#D97706">I₂=${(ov.I2 ?? 0.25).toFixed(2)}A (R₂)</text>
      <text x="380" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="#2563EB">I₃=${(ov.I3 ?? 0.36).toFixed(2)}A</text>
    `);
  }

  // ---- 9-3: ニクロム線赤熱 & 熱波 ----
  function draw9_3(state, ov) {
    const h = 22 + (ov.rNorm ?? 0.5) * 38;
    const w = 180 + (ov.lNorm ?? 0.4) * 140;
    const x = 260 - w / 2, y = 112 - h / 2;
    return svgWrap(`
      <path d="M ${x + 40} ${y - 8} Q ${x + 50} ${y - 24} ${x + 40} ${y - 36}" fill="none" stroke="#EF4444" stroke-width="3" stroke-linecap="round" class="anim-heat"/>
      <path d="M 260 ${y - 8} Q 270 ${y - 26} 260 ${y - 40}" fill="none" stroke="#F97316" stroke-width="3" stroke-linecap="round" class="anim-heat"/>
      <path d="M ${x + w - 40} ${y - 8} Q ${x + w - 30} ${y - 24} ${x + w - 40} ${y - 36}" fill="none" stroke="#EF4444" stroke-width="3" stroke-linecap="round" class="anim-heat"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#FEE2E2" stroke="#E63946" stroke-width="2.5"/>
      <line x1="${x + 12}" y1="112" x2="${x + w - 12}" y2="112" stroke="#F59E0B" stroke-width="4" class="anim-flow-fast"/>
      <text x="260" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">半径 1/10 → 抵抗 100倍（ジュール熱 Q = RI²t）</text>
    `);
  }

  // ---- 9-4: RC過渡（電流ルート切替アニメ） ----
  function draw9_4(state, ov) {
    const isT0 = (ov.phase || state.mode || "inf") === "t0";
    return svgWrap(`
      <rect x="95" y="88" width="210" height="82" fill="none" stroke="#334155" stroke-width="2.5"/>
      <polyline points="305,126 425,126 425,170 305,170" fill="none" stroke="#334155" stroke-width="2.5"/>
      <polyline points="95,88 95,40 190,40" fill="none" stroke="${isT0 ? "#E63946" : "#CBD5E1"}" stroke-width="${isT0 ? 4 : 2}"/>
      <polyline points="208,40 305,40 305,88" fill="none" stroke="${isT0 ? "#E63946" : "#CBD5E1"}" stroke-width="${isT0 ? 4 : 2}"/>
      ${isT0 ? `<polyline points="95,88 95,40 305,40 305,88" fill="none" stroke="#FCA5A5" stroke-width="4" class="anim-flow-fast"/>` : `<line x1="95" y1="88" x2="305" y2="88" stroke="#34D399" stroke-width="4" class="anim-flow"/>`}
      <line x1="190" y1="24" x2="190" y2="56" stroke="#2563EB" stroke-width="4"/>
      <line x1="208" y1="24" x2="208" y2="56" stroke="#2563EB" stroke-width="4"/>
      <rect x="172" y="76" width="54" height="24" rx="4" fill="#fff" stroke="${isT0 ? "#94A3B8" : "#059669"}" stroke-width="2.5"/>
      <text x="199" y="92" text-anchor="middle" font-size="11" font-weight="800">R₁</text>
      <rect x="338" y="114" width="54" height="24" rx="4" fill="#fff" stroke="#0F172A" stroke-width="2.5"/>
      <text x="365" y="130" text-anchor="middle" font-size="11" font-weight="800">R₂</text>
      <rect x="130" y="176" width="260" height="28" rx="14" fill="${isT0 ? "#FFF1F2" : "#ECFDF5"}" stroke="${isT0 ? "#E63946" : "#059669"}"/>
      <text x="260" y="194" text-anchor="middle" font-size="11" font-weight="800" fill="${isT0 ? "#9F1239" : "#065F46"}">
        ${isT0 ? "直後：上ルート(C)へ全開！" : "十分後：C満タン→下ルート(R₁)のみ！"}
      </text>
    `);
  }

  // ---- 10-1: 直線電流 ----
  function draw10_1() {
    return svgWrap(`
      <ellipse cx="260" cy="112" rx="130" ry="44" fill="none" stroke="#2563EB" stroke-width="3" class="anim-flow"/>
      <ellipse cx="260" cy="112" rx="76" ry="26" fill="none" stroke="#60A5FA" stroke-width="2.5" class="anim-flow-fast"/>
      <line x1="260" y1="184" x2="260" y2="26" stroke="#E63946" stroke-width="5" marker-end="url(#mRed)"/>
      <text x="276" y="40" font-size="12" font-weight="900" fill="#E63946">電流 I</text>
      <text x="260" y="198" text-anchor="middle" font-size="12" font-weight="800" fill="#2563EB">直線は π あり：H = |I| / (2πd)</text>
    `);
  }

  // ---- 10-2: 円形電流 ----
  function draw10_2() {
    return svgWrap(`
      <ellipse cx="260" cy="110" rx="122" ry="46" fill="none" stroke="#E63946" stroke-width="5"/>
      <ellipse cx="260" cy="110" rx="122" ry="46" fill="none" stroke="#FEF08A" stroke-width="4" class="anim-flow"/>
      <line x1="260" y1="176" x2="260" y2="24" stroke="#2563EB" stroke-width="4" marker-end="url(#mBlue)"/>
      <text x="280" y="42" font-size="12" font-weight="900" fill="#2563EB">中心磁場</text>
      <text x="260" y="198" text-anchor="middle" font-size="12" font-weight="800" fill="#E63946">円形は π なし：H = |I| / (2a)</text>
    `);
  }

  // ---- 10-3: アンペールの法則 ----
  function draw10_3(state, ov) {
    const ratio = ov.ratio !== undefined ? ov.ratio : 0.6;
    const gx = 125, gy = 108, aR = 46, rPx = Math.min(82, Math.max(8, ratio * aR));
    const px = 275 + (ratio / 3) * 205;
    const py = 175 - (ratio < 1 ? ratio : 1 / ratio) * 120;
    return svgWrap(`
      <circle cx="${gx}" cy="${gy}" r="${aR}" fill="rgba(37,99,235,0.14)" stroke="#2563EB" stroke-width="2.5"/>
      <circle cx="${gx}" cy="${gy}" r="${rPx}" fill="none" stroke="#E63946" stroke-width="3" stroke-dasharray="7 5" class="anim-spin"/>
      <text x="${gx}" y="${gy + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#2563EB">I 均一</text>
      <line x1="275" y1="175" x2="495" y2="175" stroke="#334155" stroke-width="2" marker-end="url(#mDark)"/>
      <line x1="275" y1="175" x2="275" y2="32" stroke="#334155" stroke-width="2" marker-end="url(#mDark)"/>
      <path d="M 275 175 L 343 55 Q 405 110 488 136" fill="none" stroke="#059669" stroke-width="3"/>
      <circle cx="${px}" cy="${py}" r="6" fill="#E63946" stroke="#fff" stroke-width="2"/>
      <text x="295" y="108" font-size="9" fill="#065F46" font-weight="700">∝ r/a²</text>
      <text x="420" y="98" font-size="9" fill="#065F46" font-weight="700">∝ 1/r</text>
    `);
  }

  // ---- 10-4: 2本逆向き電流（回転リング） ----
  function draw10_4(state, ov) {
    const mode = ov.mode || state.mode || "D";
    return svgWrap(`
      <circle cx="195" cy="145" r="46" fill="none" stroke="#FCA5A5" stroke-width="2" stroke-dasharray="6 5" class="anim-spin-rev"/>
      <circle cx="325" cy="145" r="46" fill="none" stroke="#93C5FD" stroke-width="2" stroke-dasharray="6 5" class="anim-spin"/>
      <circle cx="195" cy="145" r="13" fill="#E63946"/><circle cx="195" cy="145" r="4" fill="#fff"/>
      <text x="195" y="176" text-anchor="middle" font-size="11" font-weight="700">A(⊙ 反時計)</text>
      <circle cx="325" cy="145" r="13" fill="#2563EB"/><text x="325" y="150" text-anchor="middle" fill="#fff" font-size="15" font-weight="900">×</text>
      <text x="325" y="176" text-anchor="middle" font-size="11" font-weight="700">B(⊗ 時計)</text>
      ${mode === "O" ? `
        <line x1="260" y1="145" x2="260" y2="62" stroke="#059669" stroke-width="4.5" marker-end="url(#mGreen)"/>
        <text x="305" y="74" font-size="11" font-weight="900" fill="#065F46">O: +y 2倍!</text>
      ` : mode === "C" ? `
        <line x1="395" y1="145" x2="395" y2="108" stroke="#E63946" stroke-width="3" marker-end="url(#mRed)"/>
        <line x1="395" y1="145" x2="395" y2="202" stroke="#2563EB" stroke-width="3.5" marker-end="url(#mBlue)"/>
        <text x="435" y="149" font-size="11" font-weight="800">C(2a,0)</text>
      ` : `
        <circle cx="260" cy="48" r="5" fill="#0F172A"/>
        <line x1="260" y1="48" x2="202" y2="18" stroke="#E63946" stroke-width="3" marker-end="url(#mRed)"/>
        <line x1="260" y1="48" x2="318" y2="18" stroke="#2563EB" stroke-width="3" marker-end="url(#mBlue)"/>
        <line x1="260" y1="48" x2="260" y2="4" stroke="#059669" stroke-width="4" marker-end="url(#mGreen)"/>
        <text x="368" y="34" font-size="11" font-weight="800" fill="#065F46">x消えて +yのみ!</text>
      `}
    `);
  }

  // ---- 11-1: Φ(t) スキャン連続アニメーション (Canvas/RAF) ----
  function mount11_1Canvas(container, ov) {
    stopAnimation();
    container.innerHTML = `<canvas width="520" height="205" style="width:100%;height:auto;display:block;border-radius:10px;background:#fff;border:1px solid #e2e8f0;"></canvas>`;
    const canvas = container.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const p = [0, ov.p1 ?? 2, ov.p2 ?? 6, ov.p3 ?? 6, ov.p4 ?? 0];
    const vs = [-(p[1] - p[0]) / 0.1, -(p[2] - p[1]) / 0.1, -(p[3] - p[2]) / 0.1, -(p[4] - p[3]) / 0.1];
    let t = 0;

    function frame() {
      ctx.clearRect(0, 0, 520, 205);
      const sec = Math.floor(t * 4) % 4;
      const curX = 60 + (t % 1) * 300;

      // Φグラフ
      ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(60, 96); ctx.lineTo(360, 96); ctx.stroke();
      ctx.strokeStyle = "#2563EB"; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 4; i++) {
        const x = 60 + i * 75, y = 94 - p[i] * 9;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Vグラフ
      ctx.strokeStyle = "#CBD5E1";
      ctx.beginPath(); ctx.moveTo(60, 160); ctx.lineTo(360, 160); ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const y = 160 - Math.max(-36, Math.min(36, vs[i] * 0.55));
        ctx.strokeStyle = i === sec ? "#E63946" : "#94A3B8";
        ctx.lineWidth = i === sec ? 5 : 2.5;
        ctx.beginPath(); ctx.moveTo(60 + i * 75, y); ctx.lineTo(135 + i * 75, y); ctx.stroke();
      }

      // スキャンライン
      ctx.strokeStyle = "rgba(245,158,11,0.75)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(curX, 16); ctx.lineTo(curX, 192); ctx.stroke();

      // 右側ライブ表示パネル
      ctx.fillStyle = "#0F172A";
      fillRoundRect(ctx, 382, 26, 122, 150, 12);
      ctx.fillStyle = "#94A3B8"; ctx.font = "bold 11px JetBrains Mono"; ctx.textAlign = "center";
      ctx.fillText(`区間 ${["A", "B", "C", "D"][sec]}`, 443, 58);
      ctx.fillStyle = vs[sec] > 0 ? "#34D399" : vs[sec] < 0 ? "#FB7185" : "#E2E8F0";
      ctx.font = "bold 24px JetBrains Mono";
      ctx.fillText(`${vs[sec] > 0 ? "+" : ""}${vs[sec].toFixed(0)}V`, 443, 102);
      ctx.fillStyle = "#FDE68A"; ctx.font = "bold 10px sans-serif";
      ctx.fillText("V = −dΦ/dt", 443, 134);

      if (!globalPaused) t = (t + 0.0045) % 1;
      activeRafId = requestAnimationFrame(frame);
    }
    frame();
  }

  // ---- 11-2: 3本平行導線 ----
  function draw11_2(state, ov) {
    const dAB = ov.dAB || 8, dBC = Math.min(18, ov.dBC || 5.3);
    const total = dAB + dBC;
    const xA = 80, xB = 80 + (dAB / total) * 340, xC = 420;
    return svgWrap(`
      <line x1="${xA}" y1="36" x2="${xA}" y2="176" stroke="#E63946" stroke-width="5"/>
      <line x1="${xA}" y1="176" x2="${xA}" y2="36" stroke="#FCA5A5" stroke-width="3" class="anim-flow"/>
      <line x1="${xB}" y1="36" x2="${xB}" y2="176" stroke="#2563EB" stroke-width="5"/>
      <line x1="${xB}" y1="36" x2="${xB}" y2="176" stroke="#93C5FD" stroke-width="3" class="anim-flow"/>
      <line x1="${xC}" y1="36" x2="${xC}" y2="176" stroke="#059669" stroke-width="5"/>
      <line x1="${xC}" y1="36" x2="${xC}" y2="176" stroke="#6EE7B7" stroke-width="3" class="anim-flow"/>
      <text x="${xA}" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#E63946">A(+)</text>
      <text x="${xB}" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#2563EB">B(−)</text>
      <text x="${xC}" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">C(−)</text>
      <line x1="${xC}" y1="98" x2="${xC + 46}" y2="98" stroke="#E63946" stroke-width="3" marker-end="url(#mRed)"/>
      <line x1="${xC}" y1="118" x2="${xC - 46}" y2="118" stroke="#2563EB" stroke-width="3" marker-end="url(#mBlue)"/>
      <text x="${(xB + xC) / 2}" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">d_BC = ${ov.invalid ? "不可" : dBC.toFixed(1) + " cm"}</text>
    `);
  }

  // ---- 11-3: sin / cos 90°ズレ連続アニメーション (Canvas/RAF) ----
  function mount11_3Canvas(container, ov) {
    stopAnimation();
    container.innerHTML = `<canvas width="520" height="205" style="width:100%;height:auto;display:block;border-radius:10px;background:#fff;border:1px solid #e2e8f0;"></canvas>`;
    const canvas = container.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const da = ov.da !== undefined ? ov.da : 1.0;
    const amp = 56 / Math.pow(1 + da * da, 1.5) * 1.8;
    let phase = 0;

    function frame() {
      ctx.clearRect(0, 0, 520, 205);
      ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(40, 108); ctx.lineTo(490, 108); ctx.stroke();

      // sin (磁束 Φ)
      ctx.strokeStyle = "#2563EB"; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 0; x <= 440; x += 4) {
        const y = 108 - Math.sin((x / 440) * Math.PI * 2 - phase) * Math.min(68, amp);
        if (x === 0) ctx.moveTo(40 + x, y); else ctx.lineTo(40 + x, y);
      }
      ctx.stroke();

      // cos (起電力 |V| の元)
      ctx.strokeStyle = "#E63946"; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 0; x <= 440; x += 4) {
        const y = 108 - Math.cos((x / 440) * Math.PI * 2 - phase) * Math.min(68, amp);
        if (x === 0) ctx.moveTo(40 + x, y); else ctx.lineTo(40 + x, y);
      }
      ctx.stroke();

      ctx.font = "bold 12px sans-serif";
      ctx.fillStyle = "#2563EB"; ctx.fillText("青：Φ ∝ sin(ωt)", 46, 26);
      ctx.fillStyle = "#E63946"; ctx.fillText("赤：V = dΦ/dt ∝ cos(ωt)（90°ズレ）", 175, 26);
      ctx.fillStyle = "#475569"; ctx.font = "bold 11px JetBrains Mono";
      ctx.fillText(`距離比 d/a = ${da.toFixed(1)}`, 390, 192);

      if (!globalPaused) phase += 0.035;
      activeRafId = requestAnimationFrame(frame);
    }
    frame();
  }

  // ---- 11-4: 3D らせん運動（v と F ベクトル付き） ----
  function mountHelixCanvas(container, ov) {
    stopAnimation();
    const omega = ov.omega || 1.5, vz = ov.vz || 1.0;
    container.innerHTML = `<canvas width="520" height="205" style="width:100%;height:auto;display:block;background:#0F172A;border-radius:12px;"></canvas>`;
    const canvas = container.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    let t = 0;
    const project = (x, y, z) => [260 + x * 64 - y * 28, 182 - z * 18 + y * 14];

    function frame() {
      ctx.clearRect(0, 0, 520, 205);
      const [ox, oy] = project(0, 0, 0), [zx, zy] = project(0, 0, 8.6);
      ctx.strokeStyle = "rgba(148,163,184,0.38)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(zx, zy); ctx.stroke();

      ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 2.5;
      ctx.beginPath();
      const maxT = 8 / Math.max(vz, 0.3);
      for (let s = 0; s <= maxT; s += 0.05) {
        const [px, py] = project(Math.cos(omega * s), Math.sin(omega * s), vz * s);
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const ct = t % maxT;
      const x = Math.cos(omega * ct), y = Math.sin(omega * ct), z = vz * ct;
      const [px, py] = project(x, y, z);
      // 速度ベクトル(緑)とローレンツ力(赤)
      const [vx, vy] = project(x - Math.sin(omega * ct) * 0.6, y + Math.cos(omega * ct) * 0.6, z + vz * 0.35);
      const [fx, fy] = project(x * 0.35, y * 0.35, z);
      ctx.strokeStyle = "#34D399"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(vx, vy); ctx.stroke();
      ctx.strokeStyle = "#FB7185"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(fx, fy); ctx.stroke();

      ctx.fillStyle = "#F59E0B";
      ctx.beginPath(); ctx.arc(px, py, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();

      ctx.font = "bold 11px JetBrains Mono";
      ctx.fillStyle = "#34D399"; ctx.fillText("緑: 速度 v", 18, 28);
      ctx.fillStyle = "#FB7185"; ctx.fillText("赤: ローレンツ力 F (⊥ v)", 18, 46);
      ctx.fillStyle = "#94A3B8"; ctx.fillText("B = (0,0,−B) ↓", 405, 28);

      if (!globalPaused) t += 0.025;
      activeRafId = requestAnimationFrame(frame);
    }
    frame();
  }

  // ---- 12-1: 回転コイル連続アニメーション (Canvas/RAF) ----
  function mount12_1Canvas(container, ov) {
    stopAnimation();
    const speed = ov.speed || 1.0;
    container.innerHTML = `<canvas width="520" height="205" style="width:100%;height:auto;display:block;border-radius:10px;background:#fff;border:1px solid #e2e8f0;"></canvas>`;
    const canvas = container.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    let rad = 0;

    function frame() {
      ctx.clearRect(0, 0, 520, 205);
      // 磁場ライン
      ctx.strokeStyle = "#BFDBFE"; ctx.lineWidth = 2;
      for (const yy of [58, 104, 150]) {
        ctx.beginPath(); ctx.moveTo(24, yy); ctx.lineTo(205, yy); ctx.stroke();
      }
      // 回転コイル
      const dx = Math.sin(rad) * 32, dy = Math.cos(rad) * 56;
      ctx.strokeStyle = "#E63946"; ctx.lineWidth = 7; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(114 - dx, 104 + dy); ctx.lineTo(114 + dx, 104 - dy); ctx.stroke();
      ctx.fillStyle = "#E63946"; ctx.font = "bold 12px JetBrains Mono"; ctx.textAlign = "center";
      ctx.fillText(`φ = ${Math.round((rad * 180) / Math.PI)}°`, 114, 188);

      // 右側 I(t) 山グラフ（塗られた面積＝Q）
      ctx.fillStyle = "rgba(245,158,11,0.22)";
      ctx.beginPath(); ctx.moveTo(250, 162);
      for (let a = 0; a <= rad; a += 0.05) {
        ctx.lineTo(250 + (a / Math.PI) * 235, 162 - Math.sin(a) * 112);
      }
      ctx.lineTo(250 + (rad / Math.PI) * 235, 162); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = "#E63946"; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let a = 0; a <= Math.PI; a += 0.05) {
        const x = 250 + (a / Math.PI) * 235, y = 162 - Math.sin(a) * 112;
        if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = "#334155"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(250, 162); ctx.lineTo(492, 162); ctx.stroke();
      ctx.fillStyle = "#059669";
      ctx.beginPath(); ctx.arc(250 + (rad / Math.PI) * 235, 162 - Math.sin(rad) * 112, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#92400E"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("塗った面積 = Q = 2BS/R", 368, 188);

      if (!globalPaused) rad = (rad + 0.02 * speed) % Math.PI;
      activeRafId = requestAnimationFrame(frame);
    }
    frame();
  }

  // ---- 12-2: ソレノイド ----
  function draw12_2(state, ov) {
    const turns = Math.min(13, Math.max(6, Math.round((ov.N || 4000) / 500)));
    let loops = "";
    for (let i = 0; i < turns; i++) {
      const x = 110 + (i / (turns - 1)) * 300;
      loops += `<ellipse cx="${x}" cy="108" rx="11" ry="42" fill="none" stroke="#E63946" stroke-width="3"/>`;
    }
    return svgWrap(`
      <rect x="102" y="76" width="316" height="64" rx="8" fill="rgba(37,99,235,0.09)"/>
      ${loops}
      <line x1="60" y1="108" x2="460" y2="108" stroke="#2563EB" stroke-width="3.5" class="anim-flow"/>
      <text x="260" y="34" text-anchor="middle" font-size="12" font-weight="900">L = μ₀N²S / x　｜　U = ½LI²</text>
      <text x="260" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#2563EB">内部一様磁束密度 B = μ₀nI</text>
    `);
  }

  // ---- 12-3: 変圧器 ----
  function draw12_3(state, ov) {
    const V1 = ov.V1 || 100, V2 = ov.V2 || 300, N1 = ov.N1 || 100, N2 = ov.N2 || 300;
    return svgWrap(`
      <rect x="155" y="42" width="210" height="122" rx="14" fill="none" stroke="#64748B" stroke-width="20"/>
      <rect x="155" y="42" width="210" height="122" rx="14" fill="none" stroke="#38BDF8" stroke-width="4" class="anim-flow"/>
      <text x="102" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#E63946">一次 N₁=${N1}</text>
      <text x="102" y="116" text-anchor="middle" font-size="11" font-weight="700">V₁=${V1}V</text>
      <text x="418" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#2563EB">二次 N₂=${N2}</text>
      <text x="418" y="116" text-anchor="middle" font-size="11" font-weight="700">V₂=${V2.toFixed(0)}V</text>
      <text x="260" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">電力保存：I₁V₁ = I₂V₂</text>
    `);
  }

  // ---- 12-4: RC放電 / LCシーソー連続アニメ (Canvas/RAF) ----
  function mount12_4Canvas(container, state, ov) {
    stopAnimation();
    const mode = ov.mode || (state.mode === "rc" ? "rc" : "lc");
    container.innerHTML = `<canvas width="520" height="205" style="width:100%;height:auto;display:block;border-radius:10px;background:#fff;border:1px solid #e2e8f0;"></canvas>`;
    const canvas = container.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    let t = 0;

    function frame() {
      ctx.clearRect(0, 0, 520, 205);
      if (mode === "rc") {
        ctx.strokeStyle = "#334155"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(75, 170); ctx.lineTo(460, 170); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(75, 170); ctx.lineTo(75, 32); ctx.stroke();
        ctx.strokeStyle = "#E63946"; ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 0; x <= 370; x += 4) {
          const s = (x / 370) * 5;
          const y = 170 - Math.exp(-s) * 128;
          if (x === 0) ctx.moveTo(75 + x, y); else ctx.lineTo(75 + x, y);
        }
        ctx.stroke();
        const s = t % 5;
        const dx = 75 + (s / 5) * 370, dy = 170 - Math.exp(-s) * 128;
        ctx.fillStyle = "#2563EB"; ctx.beginPath(); ctx.arc(dx, dy, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#E63946"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(`RC放電：残り ${(Math.exp(-s) * 100).toFixed(0)}%`, 270, 28);
        if (!globalPaused) t += 0.03;
      } else {
        const uc = Math.cos(t) ** 2, ul = Math.sin(t) ** 2;
        ctx.fillStyle = "#0F172A"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("LC振動：cos²(ωt) + sin²(ωt) = 1（永久シーソー）", 260, 24);
        // 棒グラフ
        ctx.fillStyle = "#E63946";
        fillRoundRect(ctx, 92, 168 - uc * 122, 86, uc * 122, 8);
        ctx.fillStyle = "#2563EB";
        fillRoundRect(ctx, 217, 168 - ul * 122, 86, ul * 122, 8);
        ctx.fillStyle = "#059669";
        fillRoundRect(ctx, 342, 46, 86, 122, 8);
        ctx.strokeStyle = "#059669"; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(60, 46); ctx.lineTo(460, 46); ctx.stroke(); ctx.setLineDash([]);
        ctx.font = "bold 12px JetBrains Mono";
        ctx.fillStyle = "#E63946"; ctx.fillText(`U_C ${(uc * 100).toFixed(0)}%`, 135, 190);
        ctx.fillStyle = "#2563EB"; ctx.fillText(`U_L ${(ul * 100).toFixed(0)}%`, 260, 190);
        ctx.fillStyle = "#059669"; ctx.fillText("合計 100%", 385, 190);
        if (!globalPaused) t += 0.032;
      }
      activeRafId = requestAnimationFrame(frame);
    }
    frame();
  }

  const RENDERERS = {
    "6-1": draw6_1, "6-2": draw6_2,
    "7-1": draw7_1, "7-2": draw7_2, "7-3": draw7_3, "7-4": draw7_4,
    "8-1": draw8_1, "8-2": draw8_2, "8-3": draw8_3,
    "9-1": draw9_1, "9-2": draw9_2, "9-3": draw9_3, "9-4": draw9_4,
    "10-1": draw10_1, "10-2": draw10_2, "10-3": draw10_3, "10-4": draw10_4,
    "11-2": draw11_2,
    "12-2": draw12_2, "12-3": draw12_3
  };

  App.renderVisual = function (container, problemId, visualState, visualOverrides) {
    if (!container) return;
    if (problemId === "11-1") return mount11_1Canvas(container, visualOverrides || {});
    if (problemId === "11-3") return mount11_3Canvas(container, visualOverrides || {});
    if (problemId === "11-4") return mountHelixCanvas(container, visualOverrides || {});
    if (problemId === "12-1") return mount12_1Canvas(container, visualOverrides || {});
    if (problemId === "12-4") return mount12_4Canvas(container, visualState || {}, visualOverrides || {});
    stopAnimation();
    const fn = RENDERERS[problemId];
    container.innerHTML = fn ? fn(visualState || {}, visualOverrides || {}) : "";
  };

  App.setVisualPaused = function (paused) {
    globalPaused = Boolean(paused);
  };

  App.stopVisualAnimation = stopAnimation;
})();
