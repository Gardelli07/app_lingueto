// Destaque (azul) das letras do som treinado no Pronunciation Lab.
//
// Duas formas, nesta ordem:
// 1. Marcacao no proprio texto: "SH[EE]P", "I [th]ink [th]is is mine." -> so o
//    que esta entre colchetes fica colorido (os colchetes nao aparecem nem
//    vao para a voz/SpeechAce: ver plainText).
// 2. `destaque` da etapa: lista de grupos de letras, sem diferenca entre
//    maiuscula e minuscula. "^s" = so no comeco da palavra, "ed$" = so no fim.
//    "!th" = grupo que NAO pinta (numa aula de T, o T de "the" fica branco:
//    ["!th", "t"]). O grupo mais comprido ganha.
//    Ex.: ["th"], ["^t", "^d"], ["r"], ["s$", "es$"], ["ed$"].
//    Sem `destaque` = ["th"] (Pron01). [] = nada colorido.

export const DEFAULT_DESTAQUE = ["th"];

const MARKUP = /\[([^\]]*)\]/;
const isLetter = (ch) => !!ch && /[a-zà-ÿ]/i.test(ch);

export function plainText(text) {
  return String(text ?? "").replace(/[[\]]/g, "");
}

function parsePattern(pattern) {
  let core = String(pattern).toLowerCase();
  const skip = core.startsWith("!");
  if (skip) core = core.slice(1);
  const start = core.startsWith("^");
  if (start) core = core.slice(1);
  const end = core.endsWith("$");
  if (end) core = core.slice(0, -1);
  return { core, start, end, skip };
}

// [{ text, on }] com os trechos em sequencia.
export function splitHighlight(text, destaque = DEFAULT_DESTAQUE) {
  const source = String(text ?? "");
  if (MARKUP.test(source)) {
    return source
      .split(/(\[[^\]]*\])/)
      .filter(Boolean)
      .map((part) => (part.startsWith("[") ? { text: part.slice(1, -1), on: true } : { text: part, on: false }));
  }

  const patterns = (destaque || [])
    .map(parsePattern)
    .filter((p) => p.core)
    .sort((a, b) => b.core.length - a.core.length);
  if (!patterns.length) return [{ text: source, on: false }];

  const lower = source.toLowerCase();
  const parts = [];
  let plain = "";
  let i = 0;
  while (i < source.length) {
    const hit = patterns.find(
      (p) =>
        lower.startsWith(p.core, i) &&
        (!p.start || !isLetter(source[i - 1])) &&
        (!p.end || !isLetter(source[i + p.core.length])),
    );
    if (hit && hit.skip) {
      plain += source.slice(i, i + hit.core.length);
      i += hit.core.length;
    } else if (hit) {
      if (plain) parts.push({ text: plain, on: false });
      plain = "";
      parts.push({ text: source.slice(i, i + hit.core.length), on: true });
      i += hit.core.length;
    } else {
      plain += source[i];
      i += 1;
    }
  }
  if (plain) parts.push({ text: plain, on: false });
  return parts;
}
