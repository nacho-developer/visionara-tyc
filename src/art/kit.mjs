// ../Visionara/src/components/art/paper-art.ts
function petalPath(inner, length, width) {
  const tip = -inner - length;
  const low = -inner - length * 0.25;
  return `M0 ${-inner} C${width * 0.45} ${low} ${width * 0.95} ${tip} 0 ${tip} C${-width * 0.95} ${tip} ${-width * 0.45} ${low} 0 ${-inner} Z`;
}
var COVERS = [
  ["#9A6417", "#B17A29", "#865410"],
  ["#5646BD", "#6A5BD0", "#4A3BA9"],
  ["#1F6A78", "#2E7F8E", "#185A67"],
  ["#27406F", "#375489", "#1F355E"],
  ["#2F6B57", "#3F8069", "#265A49"],
  ["#B04E38", "#C4664D", "#9B422E"],
  ["#8A3F68", "#A0547E", "#773458"]
];
function mix(from, to, amount) {
  const channel = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  const parts = [0, 1, 2].map(
    (i) => Math.round(channel(from, i) * (1 - amount) + channel(to, i) * amount).toString(16).padStart(2, "0")
  );
  return `#${parts.join("")}`;
}
function coverTones(day, isDark) {
  return isDark ? COVERS[day].map((tone) => mix(tone, "#15131B", 0.48)) : COVERS[day];
}
var coverInk = (isDark) => isDark ? "#F3EEE6" : "#FFFBF4";
var pollen = (isDark) => isDark ? "#E9BC62" : "#E3A93B";
var MOOD_PAPER = {
  happy: "#F9D15F",
  calm: "#9FCBE9",
  neutral: "#D8CFC0",
  sad: "#93A9D6",
  angry: "#F08C6C",
  anxious: "#F0A5C2",
  tired: "#BBA8D4",
  excited: "#8FDBB2"
};

// ../Visionara/src/components/art/paper-scene.ts
function sceneTones(day, isDark) {
  const [base, light, deep] = coverTones(day, isDark);
  const ink = coverInk(isDark);
  return {
    base,
    light,
    deep,
    glow: mix(light, ink, isDark ? 0.14 : 0.2),
    ink,
    gold: pollen(isDark)
  };
}
var round = (n) => Math.round(n * 10) / 10;
var hill = (cx, top, radius, fill) => ({
  circle: [round(cx), round(top + radius), round(radius)],
  fill
});
function waves(width, height, top, half, swell) {
  let x = -2 * half;
  let up = -swell;
  let d = `M${round(x)} ${round(top)}`;
  while (x < width + 2 * half) {
    d += ` Q${round(x + half / 2)} ${round(top + up)} ${round(x + half)} ${round(top)}`;
    x += half;
    up = -up;
  }
  return `${d} V${height + 2} H${round(-2 * half)} Z`;
}
function peak(x, half, top, bottom) {
  const rise = bottom - top;
  const shoulder = top + rise * 0.1;
  return `M${round(x - half)} ${bottom} L${round(x - half * 0.1)} ${round(shoulder)} Q${round(x)} ${round(top - rise * 0.02)} ${round(x + half * 0.1)} ${round(shoulder)} L${round(x + half)} ${bottom} Z`;
}
var sparkle = (x, y, s, fill) => ({
  d: `M0 ${-s} Q${s * 0.14} ${-s * 0.14} ${s} 0 Q${s * 0.14} ${s * 0.14} 0 ${s} Q${-s * 0.14} ${s * 0.14} ${-s} 0 Q${-s * 0.14} ${-s * 0.14} 0 ${-s} Z`,
  at: [round(x), round(y), 0],
  fill,
  flat: true
});
var cypress = (x, y, tall, fill) => ({
  d: `M0 4 C${round(tall * 0.24)} 2 ${round(tall * 0.2)} ${round(-tall * 0.5)} 0 ${-tall} C${round(-tall * 0.2)} ${round(-tall * 0.5)} ${round(-tall * 0.24)} 2 0 4 Z`,
  at: [round(x), round(y), 0],
  fill
});
var dot = (x, y, r, fill) => ({
  circle: [round(x), round(y), round(r)],
  fill,
  flat: true
});
var corona = (x, y, count, petal, fill, turn = 0) => {
  const d = petalPath(...petal);
  return Array.from({ length: count }, (_, i) => ({
    d,
    at: [round(x), round(y), round(turn + i * 360 / count)],
    fill
  }));
};
var around = (x, y, r) => [
  round(x - r),
  round(y - r),
  round(r * 2),
  round(r * 2)
];

// ../Visionara/src/core/boot/tear.ts
var EDGE_HEIGHT = 34;
var STEP = 7;
function strokeY(x, width) {
  "worklet";
  const t = x / Math.max(1, width);
  return EDGE_HEIGHT / 2 + Math.sin(t * 7.4 + 0.5) * 4.5 + Math.sin(t * 19 + 1.2) * 1.6;
}
function noise(i) {
  const v = Math.sin(i * 127.1 + 31.7) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
}
var round2 = (n) => Math.round(n * 10) / 10;
function edgePoints(width, shift) {
  let d = "";
  for (let i = 0, x = 0; ; i++) {
    const px = Math.min(x, width);
    d += `L${round2(px)} ${round2(strokeY(px, width) + noise(i) * 2.2 + shift)} `;
    if (x >= width) return d;
    x += STEP + noise(i + 90) * 2.5;
  }
}
var lowerPath = (width, shift = 0) => `M0 ${EDGE_HEIGHT + 1} ${edgePoints(width, shift)} L${width} ${EDGE_HEIGHT + 1} Z`;
function strokePath(width) {
  let d = `M-4 ${round2(strokeY(-4, width))} `;
  for (let x = 6; x <= width + 10; x += 10) d += `L${x} ${round2(strokeY(x, width))} `;
  return d;
}

// ../Visionara/src/components/home/stage/stage-layout.ts
var STREAK_HEIGHT = 78;

// ../Visionara/src/components/home/stage/day-covers.ts
var rim = (r) => r + Math.min(r * 0.18, 11);
var COMPOSITIONS = [
  // Domingo: el sol y las colinas.
  ({ width: W, height: H, focus: { x, y }, r }, t) => [
    {
      box: around(x, y, r * 3),
      shapes: corona(x, y, 18, [r * 1.5, r * 1.2, r * 0.32], t.light),
      depth: 0.5,
      idle: "spin",
      reach: 20,
      pivot: [x, y]
    },
    {
      box: around(x, y, r * 1.5),
      shapes: [{ circle: [x, y, rim(r)], fill: t.glow }],
      depth: 0.44,
      idle: "float",
      reach: 3
    },
    {
      box: [0, H - 190, W, 190],
      shapes: [
        hill(W * 0.98, H - 132, W * 1.15, t.light),
        hill(W * 0.04, H - 104, W * 0.95, mix(t.light, t.base, 0.55))
      ],
      depth: 0.26
    },
    {
      box: [0, H - 130, W, 130],
      shapes: [
        ...[
          [0.63, 40],
          [0.67, 28],
          [0.93, 34],
          [0.965, 46]
        ].map(([px, tall]) => cypress(W * px, H - 72, tall, mix(t.deep, "#1B2A18", 0.22))),
        hill(W * 0.86, H - 76, W * 1.3, t.deep)
      ],
      depth: 0.12
    }
  ],
  // Lunes: arcos dentro de arcos.
  ({ height: H, focus: { x, y }, r }, t) => [3.5, 2.95, 2.4, 1.85, 1.32].map((size, i) => {
    const R = r * size;
    const fills = [t.light, t.base, mix(t.light, t.glow, 0.5), t.deep, t.light];
    return {
      box: [round(x - R - 6), round(y - R - 6), round(R * 2 + 12), round(H - y + R + 6)],
      shapes: [
        {
          d: `M${round(x - R)} ${H + 2} V${round(y)} A${round(R)} ${round(R)} 0 0 1 ${round(x + R)} ${round(y)} V${H + 2} Z`,
          fill: fills[i]
        }
      ],
      depth: 0.5 - i * 0.08,
      idle: "float",
      reach: 2.4,
      phase: i * 0.16
    };
  }),
  // Martes: el mar, con la flor a bordo de un barco de papel.
  ({ width: W, height: H, focus: { x, y }, r }, t) => {
    const half = Math.max(74, W * 0.2);
    const deck = y + r * 0.98;
    const sea = deck + r * 0.2;
    const s = r * 0.98;
    return [
      {
        box: around(x, y, r * 1.6),
        shapes: [{ circle: [x, y, rim(r)], fill: t.light }],
        depth: 0.5,
        idle: "float",
        reach: 4
      },
      {
        box: [-2 * half, sea - 90, W + 4 * half, H - sea + 90],
        shapes: [
          { d: waves(W, H, sea - 48, half, 26), fill: mix(t.light, t.glow, 0.45) },
          { d: waves(W, H, sea - 36, half, 26), fill: t.light, flat: true }
        ],
        depth: 0.3,
        idle: "drift",
        reach: 2 * half
      },
      {
        box: around(x, deck + s * 0.3, s * 1.4),
        shapes: [
          {
            d: `M${-s} ${-s * 0.1} Q0 ${s * 0.26} ${s} ${-s * 0.1} L${s * 0.56} ${s * 0.62} H${-s * 0.56} Z`,
            at: [x, deck, 0],
            fill: t.ink
          },
          {
            d: `M${-s} ${-s * 0.1} Q${-s * 0.5} ${s * 0.09} 0 ${s * 0.08} L${-s * 0.56} ${s * 0.62} Z`,
            at: [x, deck, 0],
            fill: mix(t.ink, t.light, 0.26),
            flat: true
          }
        ],
        depth: 0.36,
        idle: "rock",
        reach: 3,
        pivot: [x, deck + s * 0.5]
      },
      {
        box: [-2 * half, sea - 30, W + 4 * half, H - sea + 30],
        shapes: [{ d: waves(W, H, sea, half * 0.86, 22), fill: t.base }],
        depth: 0.18,
        idle: "drift",
        reach: -2 * half * 0.86,
        phase: 0.3
      },
      {
        box: [-2.2 * half, sea, W + 4.4 * half, Math.max(20, H - sea)],
        shapes: [{ d: waves(W, H, sea + 30, half * 1.1, 20), fill: t.deep }],
        depth: 0.1,
        idle: "drift",
        reach: 2 * half * 1.1,
        phase: 0.6
      }
    ];
  },
  // Miércoles: la luna y las estrellas.
  ({ width: W, height: H, focus: { x, y }, r }, t) => {
    const R = r * 1.55;
    const sky2 = y - r - STREAK_HEIGHT;
    const near = [
      [W - 12, sky2 - 26, 7],
      [11, sky2 - 40, 5],
      [x + r * 1.12, y - r * 1.02, 6],
      [x - r * 1.16, y - r * 0.86, 4.5]
    ];
    const far = [
      [W * 0.08, sky2 - 146, 1.4],
      [W * 0.3, sky2 - 118, 1.7],
      [W * 0.52, sky2 - 152, 1.5],
      [W * 0.7, sky2 - 116, 1.8],
      [W * 0.95, sky2 - 140, 1.5],
      [W * 0.72, sky2 - 60, 1.5],
      [W * 0.97, sky2 + 26, 1.8],
      [x - 58, sky2 + 8, 1.5],
      [W * 0.02, sky2 + 60, 1.6]
    ];
    return [
      {
        box: [0, 0, W, H],
        shapes: far.map(([px, py, s]) => dot(px, py, s, t.glow)),
        depth: 0.62,
        idle: "twinkle",
        reach: 0.6
      },
      {
        box: [0, 0, W, H],
        shapes: near.map(([px, py, s]) => sparkle(px, py, s, t.ink)),
        depth: 0.56,
        idle: "twinkle",
        reach: 0.7,
        phase: 0.5
      },
      {
        box: around(x, y, R + 8),
        shapes: [
          {
            // Creciente tumbada, como una cuna: lleva la flor sin pisar el texto de arriba.
            d: `M${round(R * 0.42)} ${round(-R * 0.9)} A${round(R)} ${round(R)} 0 1 0 ${round(R * 0.42)} ${round(R * 0.9)} A${round(R * 0.93)} ${round(R * 0.93)} 0 1 1 ${round(R * 0.42)} ${round(-R * 0.9)} Z`,
            at: [x, y, -74],
            fill: mix(t.glow, t.gold, 0.55)
          }
        ],
        depth: 0.46,
        idle: "float",
        reach: 4
      },
      {
        box: [0, H - 150, W, 150],
        shapes: [
          hill(W * 0.2, H - 76, W * 0.8, t.light),
          hill(W * 0.98, H - 72, W * 0.7, mix(t.light, t.base, 0.5))
        ],
        depth: 0.24
      },
      {
        box: [0, H - 100, W, 100],
        shapes: [hill(W * 0.6, H - 54, W * 1.4, t.deep)],
        depth: 0.12
      }
    ];
  },
  // Jueves: la rama, con la flor de la semana en la punta.
  ({ width: W, height: H, focus: { x, y }, r }, t) => {
    const branch = (from, bend, to, leaves, leaf, fill, vein) => {
      const shapes = [
        {
          d: `M${round(from[0])} ${round(from[1])} Q${round(bend[0])} ${round(bend[1])} ${round(to[0])} ${round(to[1])}`,
          stroke: fill,
          strokeWidth: 5
        }
      ];
      for (let i = 0; i < leaves; i++) {
        const k = 0.1 + i * 0.86 / leaves;
        const u = 1 - k;
        const px = u * u * from[0] + 2 * u * k * bend[0] + k * k * to[0];
        const py = u * u * from[1] + 2 * u * k * bend[1] + k * k * to[1];
        const dx = 2 * u * (bend[0] - from[0]) + 2 * k * (to[0] - bend[0]);
        const dy = 2 * u * (bend[1] - from[1]) + 2 * k * (to[1] - bend[1]);
        const along = Math.atan2(dy, dx) * 180 / Math.PI + 90;
        const size = 1 - k * 0.35;
        for (const side of [-56, 56]) {
          const at = [round(px), round(py), round(along + side)];
          shapes.push({ d: petalPath(2, leaf[0] * size, leaf[1] * size), at, fill });
          shapes.push({
            d: `M0 -8 V${round(-leaf[0] * size * 0.72)}`,
            at,
            stroke: vein,
            strokeWidth: 1.4,
            flat: true
          });
        }
      }
      return shapes;
    };
    return [
      {
        box: around(x, y, r * 1.6),
        shapes: [{ circle: [x, y, rim(r)], fill: t.glow }],
        depth: 0.5,
        idle: "float",
        reach: 3
      },
      {
        box: [-30, H * 0.28, W * 0.62, H * 0.74],
        shapes: branch(
          [W * 0.3, H + 20],
          [W * 0.02, H * 0.86],
          [W * 0.03, H * 0.4],
          6,
          [r * 1.05, r * 0.46],
          t.deep,
          t.base
        ),
        depth: 0.36,
        idle: "sway",
        reach: 1.1,
        pivot: [W * 0.3, H],
        phase: 0.4
      },
      {
        box: [W * 0.34, y - r * 1.2, W * 0.72, H - y + r * 1.2],
        shapes: branch(
          [x - r * 1.5, H + 16],
          [x + r * 1.5, H - 40],
          [x, y + r * 0.4],
          6,
          [r * 1.3, r * 0.56],
          t.light,
          t.base
        ),
        depth: 0.2,
        idle: "sway",
        reach: 0.8,
        pivot: [x - r * 1.5, H]
      }
    ];
  },
  // Viernes: montañas al atardecer.
  ({ width: W, height: H, focus: { x, y }, r }, t) => {
    const snow = (px, half, top, bottom, fill) => {
      const rise = bottom - top;
      const cut = top + rise * 0.27;
      const w = half * 0.27;
      return {
        d: `M${round(px - w)} ${round(cut)} L${round(px - half * 0.1)} ${round(top + rise * 0.1)} Q${round(px)} ${round(top - rise * 0.02)} ${round(px + half * 0.1)} ${round(top + rise * 0.1)} L${round(px + w)} ${round(cut)} L${round(px + w * 0.45)} ${round(cut - rise * 0.045)} L${round(px + w * 0.1)} ${round(cut + rise * 0.03)} L${round(px - w * 0.4)} ${round(cut - rise * 0.05)} Z`,
        fill,
        flat: true
      };
    };
    const back = [W * 0.66, W * 0.4, y + r * 0.95];
    const mid = [W * 0.99, W * 0.34, y + r * 0.7];
    const front = [W * 0.06, W * 0.5, H - 176];
    return [
      {
        box: around(x, y, r * 1.6),
        shapes: [{ circle: [x, y, rim(r)], fill: mix(t.glow, t.gold, 0.5) }],
        depth: 0.5,
        idle: "float",
        reach: 4
      },
      {
        // Por las esquinas de la flor: ni sobre la foto ni sobre el texto.
        box: around(x, y, r * 1.7),
        shapes: [
          [1.02, -1.02, 8],
          [1.24, -0.84, 6],
          [-1.12, -0.94, 6]
        ].map(([px, py, s]) => ({
          d: `M${-s} ${-s * 0.35} Q${-s * 0.4} ${-s * 0.75} 0 0 Q${s * 0.4} ${-s * 0.75} ${s} ${-s * 0.35}`,
          at: [round(x + r * px), round(y + r * py), -8],
          stroke: t.ink,
          strokeWidth: 1.8,
          flat: true
        })),
        depth: 0.58,
        idle: "float",
        reach: 5,
        phase: 0.3
      },
      {
        box: [0, H - 220, W, 220],
        shapes: [
          { d: peak(back[0], back[1], back[2], H + 2), fill: t.light },
          snow(back[0], back[1], back[2], H + 2, mix(t.light, t.ink, 0.62))
        ],
        depth: 0.34
      },
      {
        box: [0, H - 220, W, 220],
        shapes: [
          { d: peak(mid[0], mid[1], mid[2], H + 2), fill: mix(t.light, t.base, 0.6) },
          snow(mid[0], mid[1], mid[2], H + 2, mix(t.light, t.ink, 0.45))
        ],
        depth: 0.24
      },
      {
        box: [0, H - 190, W, 190],
        shapes: [
          { d: peak(front[0], front[1], front[2], H + 2), fill: t.deep },
          hill(W * 0.86, H - 66, W * 0.9, t.deep)
        ],
        depth: 0.12
      }
    ];
  },
  // Sábado: una flor enorme, con la de la semana en el centro.
  ({ width: W, height: H, focus: { x, y }, r }, t) => [
    {
      box: around(x, y, r * 4.1),
      shapes: corona(x, y, 9, [r * 1.3, r * 2.6, r * 1.42], t.light, 20),
      depth: 0.5,
      idle: "spin",
      reach: 40,
      pivot: [x, y]
    },
    {
      box: around(x, y, r * 2.9),
      shapes: corona(x, y, 9, [r * 0.9, r * 1.75, r * 1.05], mix(t.light, t.glow, 0.55)),
      depth: 0.42,
      idle: "spin",
      reach: -40,
      pivot: [x, y]
    },
    {
      box: around(x, y, r * 1.5),
      shapes: [{ circle: [x, y, r * 1.28], fill: t.deep }],
      depth: 0.36
    },
    {
      box: [0, H - 150, W, 150],
      shapes: [
        ...[
          [0.04, 0.9, 24, 34],
          [0.1, 0.96, -14, 44],
          [0.94, 0.97, 18, 46],
          [0.99, 0.92, -22, 34]
        ].map(([px, py, turn, len]) => ({
          d: petalPath(0, len * 1.7, len * 0.78),
          at: [round(W * px), round(H * py + 24), turn],
          fill: t.deep
        }))
      ],
      depth: 0.14,
      idle: "sway",
      reach: 1.2,
      pivot: [W / 2, H]
    }
  ]
];
function dayCover(day, isDark, frame) {
  const tones = sceneTones(day, isDark);
  return { base: tones.base, layers: COMPOSITIONS[day](frame, tones) };
}

// ../Visionara/src/components/you/garden-scene.ts
var cloud = (x, y, s, fill, opacity) => ({
  d: `M${round(-s * 1.35)} 0 a${round(s * 0.42)} ${round(s * 0.42)} 0 0 1 ${round(s * 0.2)} ${round(-s * 0.8)} a${round(s * 0.7)} ${round(s * 0.7)} 0 0 1 ${round(s * 1.3)} ${round(-s * 0.28)} a${round(s * 0.52)} ${round(s * 0.52)} 0 0 1 ${round(s * 0.88)} ${round(s * 0.36)} a${round(s * 0.37)} ${round(s * 0.37)} 0 0 1 ${round(s * 0.24)} ${round(s * 0.72)} Z`,
  at: [round(x), round(y), 0],
  fill,
  opacity,
  flat: true
});
var tuft = (x, y, s, stroke) => ({
  d: `M0 0 q${-s * 0.1} ${-s * 0.6} ${-s * 0.5} ${-s * 0.9} M0 0 q0 ${-s * 0.7} ${s * 0.08} ${-s * 1.25} M0 0 q${s * 0.12} ${-s * 0.5} ${s * 0.55} ${-s * 0.8}`,
  at: [round(x), round(y), 0],
  stroke,
  strokeWidth: 2,
  flat: true
});
function sky({ width, top, ground, rtl = false }, tones, night) {
  const field = ground - top;
  const across = (part) => width * (rtl ? 1 - part : part);
  const soft = mix(tones.base, tones.light, 0.5);
  const x = across(night ? 0.82 : 0.3);
  const y = night ? top + field * 0.14 : ground - field * 0.36;
  const r = Math.min(width * 0.34, field * 0.72);
  if (night) {
    const moon = r * 0.31;
    const stars = [
      [0.14, 0.1, 5],
      [0.34, 0.3, 3.5],
      [0.5, 0.02, 4.5],
      [0.93, 0.36, 4],
      [0.24, 0.5, 3]
    ];
    return [
      { box: around(x, y, r * 1.1), depth: 0.5, shapes: [{ ...dot(x, y, r, soft) }] },
      {
        box: around(x, y, moon + 8),
        depth: 0.46,
        idle: "float",
        reach: 3,
        shapes: [
          {
            d: `M${round(moon * 0.34)} ${round(-moon * 0.94)} A${round(moon)} ${round(moon)} 0 1 0 ${round(moon * 0.94)} ${round(moon * 0.34)} A${round(moon * 0.78)} ${round(moon * 0.78)} 0 0 1 ${round(moon * 0.34)} ${round(-moon * 0.94)} Z`,
            at: [round(x), round(y), 0],
            fill: tones.gold
          }
        ]
      },
      ...stars.map(([sx, sy, size], i) => ({
        box: around(across(sx), top + field * sy, size + 2),
        depth: 0.5,
        idle: "twinkle",
        reach: 0.7,
        phase: i * 0.21,
        shapes: [sparkle(across(sx), top + field * sy, size, tones.glow)]
      }))
    ];
  }
  return [
    {
      box: around(x, y, r * 1.1),
      depth: 0.5,
      shapes: [dot(x, y, r, soft), dot(x, y, r * 0.66, mix(tones.base, tones.light, 0.95))]
    },
    {
      box: around(x, y, r * 0.4),
      depth: 0.46,
      idle: "float",
      reach: 2.5,
      shapes: [{ ...dot(x, y, r * 0.34, tones.glow) }]
    },
    {
      box: around(across(0.8), top + field * 0.12, 76),
      depth: 0.55,
      idle: "float",
      reach: 3,
      shapes: [cloud(across(0.8), top + field * 0.16, 30, tones.ink, 0.17)]
    },
    {
      box: around(across(0.65), top + field * 0.07 - 8, 50),
      depth: 0.6,
      idle: "float",
      reach: 2,
      phase: 0.4,
      // Pasado el mes y sus flechas, que van a la misma altura.
      shapes: [cloud(across(0.65), top + field * 0.07, 18, tones.ink, 0.12)]
    }
  ];
}
function gardenBack(day, isDark, field, night) {
  const tones = sceneTones(day, isDark);
  const { width, height, ground, top } = field;
  const rise = ground - top;
  const box = [0, 0, round(width), round(height)];
  return {
    base: tones.base,
    layers: [
      ...sky(field, tones, night),
      {
        box,
        depth: 0.3,
        shapes: [
          hill(width * 0.86, ground - rise * 0.36, width * 0.9, mix(tones.base, tones.light, 0.45))
        ]
      },
      {
        box,
        depth: 0.22,
        shapes: [
          hill(width * 0.12, ground - rise * 0.24, width * 1.05, mix(tones.base, tones.light, 0.8))
        ]
      }
    ]
  };
}
function gardenFront(day, isDark, { width, height, ground, stems }) {
  const tones = sceneTones(day, isDark);
  const grass = mix(tones.deep, tones.light, 0.55);
  const rooted = [0, ...[...stems].sort((a, b) => a - b), width];
  const between = rooted.slice(1).map((x, i) => (x + rooted[i]) / 2);
  const edge = ground - 13;
  return {
    base: "transparent",
    layers: [
      {
        box: [0, 0, round(width), round(height)],
        depth: 0,
        shapes: [
          ...between.map((x, i) => tuft(x, edge + 5 + i % 2 * 3, 11 + i % 3 * 2, grass)),
          {
            // Ondulada, pero sin bajar nunca de donde nacen los tallos.
            d: `M-4 ${round(edge + 3)} Q${round(width * 0.14)} ${round(edge - 7)} ${round(width * 0.32)} ${round(edge + 2)} T${round(width * 0.66)} ${round(edge + 1)} T${round(width + 4)} ${round(edge)} V${round(height + 4)} H-4 Z`,
            fill: tones.deep
          }
        ]
      }
    ]
  };
}

// ../Visionara/src/components/shared/MoodFace.tsx
var spark = (x, y) => `M${x} ${y - 11} Q${x + 1.8} ${y - 1.8} ${x + 9} ${y} Q${x + 1.8} ${y + 1.8} ${x} ${y + 11} Q${x - 1.8} ${y + 1.8} ${x - 9} ${y} Q${x - 1.8} ${y - 1.8} ${x} ${y - 11} Z`;
var FACES = {
  happy: { lines: "M28 43 Q35.5 33 43 43 M57 43 Q64.5 33 72 43 M30 59 Q50 81 70 59" },
  calm: { lines: "M28 41 Q35.5 49 43 41 M57 41 Q64.5 49 72 41 M39 63 Q50 72 61 63" },
  neutral: { lines: "M36 38 V45 M64 38 V45 M36 66 H64" },
  sad: {
    lines: "M36 41 V47 M64 41 V47 M26 34 L38 29 M74 34 L62 29 M37 71 Q50 59 63 71",
    accent: { d: "M71 53 Q79 64 71 67 Q63 64 71 53 Z", color: "#4F86D9" }
  },
  angry: { lines: "M26 31 L42 39 M74 31 L58 39 M37 46 V50 M63 46 V50 M36 70 Q50 58 64 70" },
  anxious: {
    lines: "M30.5 43 a5.5 5.5 0 1 0 11 0 a5.5 5.5 0 1 0 -11 0 M58.5 43 a5.5 5.5 0 1 0 11 0 a5.5 5.5 0 1 0 -11 0 M28 31 Q33 26 40 28 M72 31 Q67 26 60 28 M32 67 L38 62 L44 67 L50 62 L56 67 L62 62 L68 67"
  },
  tired: {
    lines: "M27 44 Q35 47 43 44 M57 44 Q65 47 73 44 M70 17 H79 L70 28 H79",
    solid: "M50 59 C56 59 57 64 57 67 C57 72 54 75 50 75 C46 75 43 72 43 67 C43 64 44 59 50 59 Z"
  },
  excited: {
    lines: "",
    solid: `${spark(35, 40)} ${spark(65, 40)} M29 58 Q50 62 71 58 Q68 82 50 82 Q32 82 29 58 Z`,
    accent: { d: "M38 75 Q50 66 62 75 Q58 81 50 81 Q42 81 38 75 Z", color: "#F0716B" }
  }
};
export {
  EDGE_HEIGHT,
  FACES,
  MOOD_PAPER,
  corona,
  coverTones,
  cypress,
  dayCover,
  dot,
  gardenBack,
  gardenFront,
  hill,
  lowerPath,
  mix,
  peak,
  petalPath,
  round,
  sceneTones,
  sparkle,
  strokePath,
  strokeY,
  waves
};
