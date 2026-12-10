// Desenhos da boca do Exercise35 (etapa Understand) do Pronunciation Lab.
// So dados: o MouthDiagram transforma em SVG. A aula escolhe o desenho com
// `activity.mouth` (sem o campo = "th"; null = sem desenho).
//
// Consoantes: vista lateral (perfil virado para a direita, viewBox 340x210).
// Vogais: vista de frente, os dois sons do par lado a lado.

const C = {
  profile: "#5d6890",
  lip: "#e0a3a3",
  palate: "#3a4470",
  tooth: "#f4f1ea",
  toothLine: "#c9c2b4",
  tongue: "#d9707a",
  tongueLine: "#b5525d",
  cords: "#7cc4ff",
  air: "#B0E29B", // colors.lime do theme
  pointer: "#7f8aad",
  label: "#c9cfe4",
  tongueLabel: "#f2a7ae",
};

// ---------------------------------------------------------------- perfil
const HEAD = { d: "M40 18 C 120 10, 200 18, 232 40 C 250 52, 262 62, 268 76 L 276 80 C 284 84, 284 92, 274 94 C 262 96, 252 96, 248 98", stroke: C.profile, width: 2.5 };
const PALATE = { d: "M70 92 C 110 70, 170 66, 214 84 L 232 94", stroke: C.palate, width: 2, dash: "4 4" };
const THROAT = [
  { d: "M70 92 C 60 120, 60 160, 66 204", stroke: C.palate, width: 2 },
  { d: "M96 172 C 92 184, 92 196, 94 206", stroke: C.palate, width: 2 },
];
const UPPER_TEETH = { d: "M226 92 L 242 94 L 240 112 C 236 116, 230 114, 228 110 Z", fill: C.tooth, stroke: C.toothLine, width: 1.5 };
const UPPER_LIP = { d: "M248 98 C 258 100, 262 104, 258 108", stroke: C.lip, width: 5 };

// Mandibula (dente de baixo, labio de baixo e queixo); `open` abaixa tudo.
function jaw(open = false) {
  const t = open ? "translate(0,16)" : undefined;
  return [
    { d: "M222 140 L 238 136 L 240 120 C 236 117, 229 118, 227 122 Z", fill: C.tooth, stroke: C.toothLine, width: 1.5, transform: t },
    { d: "M256 124 C 262 128, 260 134, 250 136", stroke: C.lip, width: 5, transform: t },
    { d: "M250 136 C 250 150, 246 166, 236 176 C 222 190, 190 196, 160 198", stroke: C.profile, width: 2.5, transform: t },
  ];
}

// Labios para a frente (arredondados), no lugar dos labios normais.
const ROUND_LIPS = [
  { d: "M248 98 C 262 98, 272 104, 270 112", stroke: C.lip, width: 5 },
  { d: "M270 124 C 272 132, 264 136, 250 136", stroke: C.lip, width: 5 },
];

const TONGUE = {
  // ponta entre os dentes (TH)
  between: "M84 160 C 100 128, 150 108, 200 110 C 222 110, 238 112, 252 116 C 258 117, 258 121, 252 122 C 236 126, 220 130, 204 134 C 160 146, 120 158, 96 172 Z",
  // ponta encostada atras dos dentes de cima (T, D)
  ridge: "M84 160 C 100 128, 150 106, 190 102 C 204 100, 214 94, 222 93 C 229 93, 229 100, 223 103 C 214 112, 216 128, 220 136 C 180 144, 120 158, 96 172 Z",
  // ponta levantada e puxada para tras, sem encostar (R)
  curled: "M84 160 C 100 130, 140 114, 168 110 C 184 108, 194 102, 198 95 C 201 89, 208 90, 207 97 C 205 108, 210 122, 214 132 C 180 142, 130 156, 96 172 Z",
  // deitada no fundo da boca aberta (H)
  low: "M84 168 C 110 150, 160 142, 200 142 C 210 142, 218 144, 220 148 C 218 154, 210 154, 200 154 C 160 160, 120 168, 96 178 Z",
};
const tongue = (d) => ({ d, fill: C.tongue, stroke: C.tongueLine, width: 1.5 });

const CORDS = { d: "M70 190 L 80 186 M 92 190 L 82 186", stroke: C.cords, width: 2.5 };
const CORD_WAVES = [
  { d: "M28 146 q 3 -5 6 0 t 6 0 t 6 0", stroke: C.cords, width: 2 },
  { d: "M28 154 q 3 -5 6 0 t 6 0 t 6 0", stroke: C.cords, width: 2 },
];

function airFront(x = 260) {
  return [
    { d: `M${x} 118 L 322 112`, stroke: C.air, width: 3, dash: "8 4" },
    { d: `M${x + 2} 124 L 320 130`, stroke: C.air, width: 3, dash: "8 4" },
    { d: "M314 106 L 324 112 L 314 117", stroke: C.air, width: 3, join: "round" },
  ];
}
const AIR_BURST = [
  { d: "M264 110 L 280 102", stroke: C.air, width: 3 },
  { d: "M266 119 L 284 119", stroke: C.air, width: 3 },
  { d: "M264 128 L 280 136", stroke: C.air, width: 3 },
];
const AIR_THROAT = [
  { d: "M80 200 C 80 160, 110 132, 170 128 L 318 124", stroke: C.air, width: 3, dash: "8 4" },
  { d: "M310 118 L 320 124 L 310 129", stroke: C.air, width: 3, join: "round" },
];

const cordsLabel = (vibrating) => [
  { x: 4, y: 172, text: "Cordas", color: C.cords },
  { x: 4, y: 185, text: "vocais", color: C.cords },
  { x: 4, y: 198, text: vibrating ? "vibrando" : "relaxadas", color: C.cords },
];

function side({ tongueD, lips = "normal", open = false, vibrating = false, air, labels, pointers, a11y }) {
  return {
    view: "side",
    a11y,
    shapes: [
      HEAD,
      ...(lips === "round" ? ROUND_LIPS : [UPPER_LIP]),
      PALATE,
      UPPER_TEETH,
      ...jaw(open).filter((s, i) => !(lips === "round" && i === 1)),
      tongue(tongueD),
      ...THROAT,
      CORDS,
      ...(vibrating ? CORD_WAVES : []),
      ...air,
    ],
    pointers,
    labels: [...labels, ...cordsLabel(vibrating)],
  };
}

function thDiagram(vibrating) {
  return side({
    tongueD: TONGUE.between,
    vibrating,
    air: airFront(),
    pointers: [
      [236, 92, 214, 52],
      [232, 138, 222, 176],
      [250, 119, 268, 152],
    ],
    labels: [
      { x: 150, y: 48, text: "Dentes de cima", color: C.label },
      { x: 166, y: 190, text: "Dentes de baixo", color: C.label },
      { x: 252, y: 166, text: "Ponta da língua", color: C.tongueLabel },
      { x: 292, y: 100, text: "Ar", color: C.air },
    ],
    a11y: vibrating
      ? "Vista lateral da boca: a ponta da língua fica entre os dentes e as cordas vocais vibram"
      : "Vista lateral da boca: a ponta da língua fica entre os dentes de cima e de baixo, e o ar sai pela frente",
  });
}

function tdDiagram(vibrating) {
  return side({
    tongueD: TONGUE.ridge,
    vibrating,
    air: AIR_BURST,
    pointers: [
      [236, 92, 214, 52],
      [220, 104, 214, 156],
    ],
    labels: [
      { x: 150, y: 48, text: "Dentes de cima", color: C.label },
      { x: 150, y: 168, text: "Ponta da língua atrás", color: C.tongueLabel },
      { x: 150, y: 181, text: "dos dentes de cima", color: C.tongueLabel },
      { x: 288, y: 96, text: "Estalo", color: C.air },
    ],
    a11y: "Vista lateral da boca: a ponta da língua encosta logo atrás dos dentes de cima e solta o ar num estalo",
  });
}

const rDiagram = side({
  tongueD: TONGUE.curled,
  lips: "round",
  vibrating: true,
  air: airFront(274),
  pointers: [
    [176, 72, 160, 52],
    [204, 100, 212, 154],
    [268, 108, 280, 82],
  ],
  labels: [
    { x: 100, y: 48, text: "Céu da boca", color: C.label },
    { x: 150, y: 166, text: "Língua para trás,", color: C.tongueLabel },
    { x: 150, y: 179, text: "sem encostar", color: C.tongueLabel },
    { x: 256, y: 64, text: "Lábios", color: C.lip },
    { x: 256, y: 77, text: "arredondados", color: C.lip },
    { x: 298, y: 104, text: "Ar", color: C.air },
  ],
  a11y: "Vista lateral da boca: a ponta da língua sobe e vai para trás sem encostar no céu da boca, e os lábios ficam arredondados",
});

const hDiagram = side({
  tongueD: TONGUE.low,
  open: true,
  air: AIR_THROAT,
  pointers: [[262, 132, 272, 160]],
  labels: [
    { x: 250, y: 172, text: "Boca aberta", color: C.label },
    { x: 270, y: 112, text: "Sopro leve", color: C.air },
    { x: 100, y: 48, text: "O ar sai da garganta, sem raspar", color: C.label },
  ],
  a11y: "Vista lateral da boca aberta: a língua fica relaxada e um sopro leve de ar sai da garganta",
});

// ---------------------------------------------------------------- vogais
// w/h: largura e altura da abertura dos labios; note: forma da boca;
// length: "longo" | "curto" (so nos pares que diferem no tamanho).
const VOWEL = {
  iy: { ipa: "/iː/", w: 96, h: 16, note: "Sorriso", length: "longo" },
  ih: { ipa: "/ɪ/", w: 74, h: 24, note: "Relaxada", length: "curto" },
  uw: { ipa: "/uː/", w: 34, h: 32, note: "Biquinho", length: "longo" },
  uh: { ipa: "/ʊ/", w: 50, h: 30, note: "Pouco redonda", length: "curto" },
  eh: { ipa: "/e/", w: 72, h: 34, note: "Média, como “é”" },
  ae: { ipa: "/æ/", w: 84, h: 58, note: "Bem aberta" },
  ah: { ipa: "/ʌ/", w: 66, h: 38, note: "Meio aberta, relaxada" },
  ao: { ipa: "/ɔ/", w: 52, h: 56, note: "Aberta e redonda (“ó”)" },
  er: { ipa: "/ɝ/", w: 46, h: 28, note: "Língua para trás (R)" },
  aa: { ipa: "/ɑ/", w: 70, h: 62, note: "Bem aberta (“á”)" },
  ow: { ipa: "/oʊ/", w: 44, h: 44, note: "“ô” fechando em “u”" },
};

function vowelMouth(cx, v) {
  const cy = 92;
  const rx = v.w / 2;
  const ry = v.h / 2;
  const shapes = [
    { ellipse: [cx, cy, rx + 9, ry + 9], fill: C.lip, stroke: C.tongueLine, width: 1.5 },
    { ellipse: [cx, cy, rx, ry], fill: "#2a1420" },
  ];
  // dentes de cima aparecem nas bocas mais abertas
  if (ry >= 14) shapes.push({ d: `M${cx - rx * 0.55} ${cy - ry + 2} L ${cx + rx * 0.55} ${cy - ry + 2} L ${cx + rx * 0.5} ${cy - ry + 8} L ${cx - rx * 0.5} ${cy - ry + 8} Z`, fill: C.tooth });
  // lingua no fundo
  if (ry >= 12) shapes.push({ ellipse: [cx, cy + ry - 5, rx * 0.6, Math.min(ry * 0.35, 9)], fill: C.tongue });
  return shapes;
}

function vowelPair(a, b, words) {
  const shapes = [];
  const labels = [];
  [[a, 88], [b, 252]].forEach(([key, cx], i) => {
    const v = VOWEL[key];
    shapes.push(...vowelMouth(cx, v));
    labels.push({ x: cx, y: 22, text: words[i], color: "#ffffff", anchor: "middle", size: 15 });
    labels.push({ x: cx, y: 40, text: v.ipa, color: C.cords, anchor: "middle", size: 13 });
    labels.push({ x: cx, y: 158, text: v.note, color: C.label, anchor: "middle" });
    if (v.length) {
      const bar = v.length === "longo" ? 96 : 34;
      shapes.push({ d: `M${cx - bar / 2} 180 L ${cx + bar / 2} 180`, stroke: C.air, width: 6 });
      labels.push({ x: cx, y: 200, text: v.length === "longo" ? "Som longo" : "Som curto", color: C.air, anchor: "middle" });
    }
  });
  shapes.push({ d: "M170 40 L 170 190", stroke: "#2a3352", width: 1.5, dash: "4 4" });
  return {
    view: "front",
    a11y: `Boca de frente nos dois sons: ${words[0]} (${VOWEL[a].note.toLowerCase()}) e ${words[1]} (${VOWEL[b].note.toLowerCase()})`,
    shapes,
    pointers: [],
    labels,
  };
}

export const MOUTHS = {
  th: thDiagram(false),
  dh: thDiagram(true),
  t: tdDiagram(false),
  d: tdDiagram(true),
  r: rDiagram,
  er: rDiagram,
  h: hDiagram,
  "iy-ih": vowelPair("iy", "ih", ["SHEEP", "SHIP"]),
  "uw-uh": vowelPair("uw", "uh", ["FOOL", "FULL"]),
  "eh-ae": vowelPair("eh", "ae", ["BED", "BAD"]),
  "ae-ah": vowelPair("ae", "ah", ["CAT", "CUT"]),
  "ao-er": vowelPair("ao", "er", ["WALK", "WORK"]),
  "aa-ow": vowelPair("aa", "ow", ["HOT", "HOME"]),
};
