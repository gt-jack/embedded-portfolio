/**
 * Floating Hardware Modules Background Layer
 * Renders crisp architectural/blueprint SVG silhouettes of real embedded modules
 * (ESP32, OLED, HC-SR04, QFP MCU, Servo, Buck Module, Resistors, Caps, Gears, Traces)
 * gently floating behind the page with smooth scroll + mouse parallax.
 * Respects prefers-reduced-motion.
 */
(function () {
  const container = document.getElementById("floating-hw-bg");
  if (!container) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SVGS = {
    esp32: `<svg viewBox="0 0 120 170" fill="rgba(10,10,12,0.5)" stroke="currentColor" stroke-width="2">
      <rect x="18" y="8" width="84" height="154" rx="5"/>
      <rect x="28" y="22" width="64" height="54" rx="2"/>
      <path d="M36 30 h48 v38 h-48 z" stroke-dasharray="3 3" opacity="0.6"/>
      <path d="M34 15 v-7 M42 15 v-7 M50 15 v-7 M58 15 v-7 M66 15 v-7 M74 15 v-7 M82 15 v-7" stroke-width="1.4"/>
      <rect x="44" y="138" width="32" height="20" rx="2"/>
      <circle cx="30" cy="144" r="3"/><circle cx="90" cy="144" r="3"/>
      <path d="M12 28 h6 M12 40 h6 M12 52 h6 M12 64 h6 M12 76 h6 M12 88 h6 M12 100 h6 M12 112 h6 M12 124 h6"/>
      <path d="M102 28 h6 M102 40 h6 M102 52 h6 M102 64 h6 M102 76 h6 M102 88 h6 M102 100 h6 M102 112 h6 M102 124 h6"/>
      <rect x="46" y="92" width="28" height="22" rx="1"/>
      <text x="60" y="54" text-anchor="middle" font-size="9" font-family="JetBrains Mono, monospace" fill="currentColor" stroke="none" opacity="0.8">ESP32</text>
    </svg>`,

    oled: `<svg viewBox="0 0 130 120" fill="rgba(10,10,12,0.5)" stroke="currentColor" stroke-width="2">
      <rect x="8" y="8" width="114" height="104" rx="4"/>
      <circle cx="18" cy="18" r="4"/><circle cx="112" cy="18" r="4"/>
      <circle cx="18" cy="102" r="4"/><circle cx="112" cy="102" r="4"/>
      <rect x="16" y="28" width="98" height="58" rx="2"/>
      <rect x="22" y="34" width="86" height="46" stroke-dasharray="4 3" opacity="0.55"/>
      <path d="M30 62 q14 -18 28 0 t28 -8" stroke-width="1.5"/>
      <circle cx="48" cy="16" r="2.6"/><circle cx="56" cy="16" r="2.6"/>
      <circle cx="64" cy="16" r="2.6"/><circle cx="72" cy="16" r="2.6"/>
      <text x="65" y="100" text-anchor="middle" font-size="8" font-family="JetBrains Mono, monospace" fill="currentColor" stroke="none" opacity="0.75">SSD1306</text>
    </svg>`,

    qfp: `<svg viewBox="0 0 120 120" fill="rgba(10,10,12,0.5)" stroke="currentColor" stroke-width="2">
      <rect x="28" y="28" width="64" height="64" rx="3"/>
      <rect x="38" y="38" width="44" height="44" stroke-dasharray="2 3" opacity="0.55"/>
      <circle cx="36" cy="36" r="2.5" fill="currentColor"/>
      <path d="M36 14 v14 M46 14 v14 M56 14 v14 M66 14 v14 M76 14 v14 M86 14 v14"/>
      <path d="M36 92 v14 M46 92 v14 M56 92 v14 M66 92 v14 M76 92 v14 M86 92 v14"/>
      <path d="M14 36 h14 M14 46 h14 M14 56 h14 M14 66 h14 M14 76 h14 M14 86 h14"/>
      <path d="M92 36 h14 M92 46 h14 M92 56 h14 M92 66 h14 M92 76 h14 M92 86 h14"/>
      <text x="60" y="64" text-anchor="middle" font-size="9" font-family="JetBrains Mono, monospace" fill="currentColor" stroke="none" opacity="0.75">MCU</text>
    </svg>`,

    ultrasonic: `<svg viewBox="0 0 170 86" fill="rgba(10,10,12,0.5)" stroke="currentColor" stroke-width="2">
      <rect x="10" y="10" width="150" height="62" rx="4"/>
      <circle cx="46" cy="41" r="23"/><circle cx="46" cy="41" r="14" stroke-dasharray="3 2"/>
      <circle cx="124" cy="41" r="23"/><circle cx="124" cy="41" r="14" stroke-dasharray="3 2"/>
      <rect x="77" y="31" width="16" height="20" rx="2"/>
      <path d="M74 72 v10 M81 72 v10 M89 72 v10 M96 72 v10"/>
      <text x="85" y="22" text-anchor="middle" font-size="7" font-family="JetBrains Mono, monospace" fill="currentColor" stroke="none" opacity="0.75">HC-SR04</text>
    </svg>`,

    servo: `<svg viewBox="0 0 150 110" fill="rgba(10,10,12,0.5)" stroke="currentColor" stroke-width="2">
      <rect x="30" y="26" width="84" height="58" rx="3"/>
      <rect x="12" y="42" width="18" height="12" rx="2"/>
      <rect x="114" y="42" width="18" height="12" rx="2"/>
      <circle cx="21" cy="48" r="2.2"/><circle cx="123" cy="48" r="2.2"/>
      <circle cx="88" cy="54" r="18"/>
      <circle cx="88" cy="54" r="6"/>
      <path d="M88 30 l28 -16 a6 6 0 0 1 6 10 l-28 16" stroke-width="1.5"/>
      <path d="M36 84 v18 M44 84 v18 M52 84 v18"/>
      <text x="58" y="60" text-anchor="middle" font-size="7" font-family="JetBrains Mono, monospace" fill="currentColor" stroke="none" opacity="0.7">SERVO</text>
    </svg>`,

    resistor: `<svg viewBox="0 0 140 50" fill="none" stroke="currentColor" stroke-width="1.8">
      <path d="M6 25 h26 l6 -11 l10 22 l10 -22 l10 22 l10 -22 l10 22 l10 -22 l6 11 h28"/>
      <circle cx="6" cy="25" r="3"/><circle cx="134" cy="25" r="3"/>
    </svg>`,

    buck: `<svg viewBox="0 0 150 92" fill="rgba(10,10,12,0.5)" stroke="currentColor" stroke-width="2">
      <rect x="8" y="8" width="134" height="76" rx="4"/>
      <circle cx="18" cy="18" r="3.5"/><circle cx="132" cy="74" r="3.5"/>
      <rect x="26" y="22" width="38" height="38" rx="4"/>
      <circle cx="45" cy="41" r="10" stroke-dasharray="3 2"/>
      <rect x="78" y="20" width="24" height="24" rx="2"/>
      <rect x="112" y="26" width="16" height="40" rx="2"/>
      <circle cx="84" cy="64" r="11"/><circle cx="84" cy="64" r="4"/>
      <text x="45" y="74" text-anchor="middle" font-size="7" font-family="JetBrains Mono, monospace" fill="currentColor" stroke="none" opacity="0.75">12V→5V</text>
    </svg>`,

    capacitor: `<svg viewBox="0 0 70 110" fill="none" stroke="currentColor" stroke-width="1.8">
      <rect x="14" y="12" width="42" height="62" rx="6"/>
      <path d="M14 26 h42 M26 74 v24 M44 74 v24"/>
      <path d="M22 40 h8 M26 36 v8" stroke-width="1.6"/>
      <text x="35" y="60" text-anchor="middle" font-size="8" font-family="JetBrains Mono, monospace" fill="currentColor" stroke="none" opacity="0.75">uF</text>
    </svg>`,

    gear: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.6">
      <circle cx="50" cy="50" r="22"/>
      <circle cx="50" cy="50" r="9"/>
      <path d="M46 10 h8 l2 12 a28 28 0 0 1 8 3 l10 -7 l6 6 l-7 10 a28 28 0 0 1 3 8 l12 2 v8 l-12 2 a28 28 0 0 1 -3 8 l7 10 l-6 6 l-10 -7 a28 28 0 0 1 -8 3 l-2 12 h-8 l-2 -12 a28 28 0 0 1 -8 -3 l-10 7 l-6 -6 l7 -10 a28 28 0 0 1 -3 -8 l-12 -2 v-8 l12 -2 a28 28 0 0 1 3 -8 l-7 -10 l6 -6 l10 7 a28 28 0 0 1 8 -3 z"/>
    </svg>`
  };

  // Curated floating positions distributed with depth-of-field layers (far / mid / near)
  const items = [
    { type: "esp32", x: "80%", y: "8%", size: 168, rot: 12, depth: 0.36, layer: "near", dur: 18, delay: 0, tone: "accent" },
    { type: "oled", x: "3%", y: "18%", size: 142, rot: -11, depth: 0.24, layer: "mid", dur: 22, delay: -4, tone: "ink" },
    { type: "qfp", x: "87%", y: "42%", size: 138, rot: -18, depth: 0.4, layer: "near", dur: 19, delay: -2, tone: "ink" },
    { type: "ultrasonic", x: "5%", y: "54%", size: 158, rot: 9, depth: 0.26, layer: "mid", dur: 24, delay: -6, tone: "olive" },
    { type: "resistor", x: "44%", y: "11%", size: 112, rot: -6, depth: 0.14, layer: "far", dur: 20, delay: -1, tone: "accent" },
    { type: "buck", x: "74%", y: "72%", size: 160, rot: -10, depth: 0.34, layer: "near", dur: 23, delay: -8, tone: "olive" },
    { type: "servo", x: "17%", y: "79%", size: 148, rot: 14, depth: 0.3, layer: "mid", dur: 21, delay: -5, tone: "ink" },
    { type: "capacitor", x: "60%", y: "34%", size: 62, rot: 16, depth: 0.12, layer: "far", dur: 17, delay: -3, tone: "accent" },
    { type: "gear", x: "32%", y: "66%", size: 82, rot: 0, depth: 0.12, layer: "far", dur: 28, delay: -7, tone: "ink", spin: true },
    { type: "qfp", x: "25%", y: "35%", size: 70, rot: 24, depth: 0.11, layer: "far", dur: 25, delay: -9, tone: "olive" },
    { type: "resistor", x: "62%", y: "86%", size: 116, rot: 11, depth: 0.22, layer: "mid", dur: 20, delay: -4, tone: "ink" },
    { type: "gear", x: "90%", y: "82%", size: 82, rot: 0, depth: 0.2, layer: "mid", dur: 30, delay: -2, tone: "accent", spin: true }
  ];

  // Add animated PCB trace paths with traveling glowing signal pulses
  const traceLayer = document.createElement("div");
  traceLayer.className = "hw-traces";
  traceLayer.innerHTML = `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
    <defs>
      <filter id="pulseGlow" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="3.5" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    <!-- Static dashed PCB routing traces -->
    <path id="trace-h1" d="M-40 180 H260 L320 240 H620 L680 180 H1120 L1180 240 H1500" stroke="currentColor" stroke-width="1.2" stroke-dasharray="6 8"/>
    <path id="trace-h2" d="M-40 520 H180 L240 460 H540 L600 520 H980 L1040 460 H1500" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 10"/>
    <path id="trace-v1" d="M220 -20 V190 L280 250 V540 L220 600 V920" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 9"/>
    <path id="trace-v2" d="M1180 -20 V260 L1120 320 V680 L1180 740 V920" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 9"/>

    <!-- Glowing embedded signal pulses traveling along traces -->
    <path class="hw-pulse-streak hw-pulse-1" d="M-40 180 H260 L320 240 H620 L680 180 H1120 L1180 240 H1500" stroke="#facc15" stroke-width="2.6" stroke-linecap="round" filter="url(#pulseGlow)"/>
    <path class="hw-pulse-streak hw-pulse-2" d="M-40 520 H180 L240 460 H540 L600 520 H980 L1040 460 H1500" stroke="#f4f4f5" stroke-width="2.2" stroke-linecap="round" filter="url(#pulseGlow)"/>
    <path class="hw-pulse-streak hw-pulse-3" d="M220 -20 V190 L280 250 V540 L220 600 V920" stroke="#facc15" stroke-width="2.4" stroke-linecap="round" filter="url(#pulseGlow)"/>
    <path class="hw-pulse-streak hw-pulse-4" d="M1180 -20 V260 L1120 320 V680 L1180 740 V920" stroke="#e4e4e7" stroke-width="2.2" stroke-linecap="round" filter="url(#pulseGlow)"/>

    <!-- Via pads -->
    <circle cx="320" cy="240" r="4.5" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="680" cy="180" r="4.5" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="1040" cy="460" r="4.5" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="280" cy="250" r="3.5" fill="#facc15" opacity="0.78"/>
    <circle cx="1120" cy="320" r="3.5" fill="#f4f4f5" opacity="0.72"/>
  </svg>`;
  container.appendChild(traceLayer);

  const nodes = items.map((cfg) => {
    const el = document.createElement("div");
    el.className = `hw-float hw-tone-${cfg.tone} hw-depth-${cfg.layer}${cfg.spin ? " hw-spin" : ""}`;
    el.style.left = cfg.x;
    el.style.top = cfg.y;
    el.style.width = `${cfg.size}px`;
    el.style.setProperty("--base-rot", `${cfg.rot}deg`);
    el.style.setProperty("--float-dur", `${cfg.dur}s`);
    el.style.setProperty("--float-delay", `${cfg.delay}s`);

    const inner = document.createElement("div");
    inner.className = "hw-float-inner";
    inner.innerHTML = SVGS[cfg.type] || "";
    el.appendChild(inner);
    container.appendChild(el);

    return { el, depth: cfg.depth };
  });

  if (reducedMotion) return;

  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let scrollY = window.scrollY || 0;

  window.addEventListener(
    "pointermove",
    (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    () => {
      scrollY = window.scrollY || 0;
    },
    { passive: true }
  );

  function tick() {
    curX += (targetX - curX) * 0.05;
    curY += (targetY - curY) * 0.05;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const tx = curX * 36 * n.depth;
      const ty = curY * 28 * n.depth - (scrollY * n.depth * 0.12);
      n.el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
    }

    window.requestAnimationFrame(tick);
  }

  window.requestAnimationFrame(tick);
})();
