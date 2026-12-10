// Nomes em portugues dos fonemas (ARPAbet, como o SpeechAce devolve) para o
// pop-up do feedback instantaneo. Mesma lista do api_lingueto
// (src/modules/pronuncia/fonemas.ts): mudou la, mude aqui.

// "Som do TH", "Vogal /iː/"... (o som treinado na aula).
const ROTULO = {
  th: "Som do TH /θ/",
  dh: "Som do TH /ð/",
  t: "Som do T",
  d: "Som do D",
  ch: "Som do CH",
  jh: "Som do J",
  r: "Som do R",
  er: "Som do R /ɝ/",
  hh: "Som do H",
  l: "Som do L",
  p: "Som do P",
  k: "Som do K",
  b: "Som do B",
  g: "Som do G",
  m: "Som do M",
  n: "Som do N",
  ng: "Som do NG",
  s: "Som do S",
  z: "Som do Z",
  f: "Som do F",
  v: "Som do V",
  iy: "Vogal /iː/",
  ih: "Vogal /ɪ/",
  uw: "Vogal /uː/",
  uh: "Vogal /ʊ/",
  eh: "Vogal /e/",
  ae: "Vogal /æ/",
  ah: "Vogal /ʌ/",
  ao: "Vogal /ɔ/",
  aa: "Vogal /ɑ/",
  ow: "Vogal /oʊ/",
};

// "soou como ..." (o som que saiu no lugar).
const PARECIDO = {
  th: "TH /θ/",
  dh: "TH /ð/",
  ch: "“tch”",
  jh: "“dj”",
  hh: "H",
  ng: "NG",
  sh: "“ch” de chave",
  zh: "“j” de janela",
  y: "“i”",
  w: "“u”",
  er: "R /ɝ/",
  iy: "/iː/ (longo)",
  ih: "/ɪ/ (curto)",
  uw: "/uː/ (longo)",
  uh: "/ʊ/ (curto)",
  eh: "/e/ (“é”)",
  ae: "/æ/",
  ah: "/ʌ/",
  ao: "/ɔ/ (“ó”)",
  aa: "/ɑ/ (“á”)",
  ow: "/oʊ/ (“ôu”)",
  ey: "/eɪ/ (“êi”)",
  ay: "/aɪ/ (“ái”)",
  aw: "/aʊ/ (“áu”)",
  oy: "/ɔɪ/ (“ói”)",
};

export function rotuloDoFoco(fonema) {
  return ROTULO[fonema] || `Som /${String(fonema || "").toUpperCase()}/`;
}

export function nomeDoSomParecido(fonema) {
  if (!fonema) return null;
  return PARECIDO[fonema] || fonema.toUpperCase();
}
