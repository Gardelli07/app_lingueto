// Copia texto (ex.: protocolo de suporte). O expo-clipboard e carregado sob
// demanda: em builds gerados antes de o modulo nativo existir, a copia falha
// em silencio e o texto continua visivel no alerta.
export async function copiarTexto(texto) {
  try {
    const Clipboard = require("expo-clipboard");
    await Clipboard.setStringAsync(String(texto));
    return true;
  } catch {
    return false;
  }
}
