// AsyncStorage em memoria. `atraso` permite simular escritas lentas.
const dados = new Map();
let atraso = 0;

const esperar = () => (atraso ? new Promise((r) => setTimeout(r, atraso)) : Promise.resolve());

const AsyncStorage = {
  async getItem(chave) {
    await esperar();
    return dados.has(chave) ? dados.get(chave) : null;
  },
  async setItem(chave, valor) {
    await esperar();
    dados.set(chave, String(valor));
  },
  async removeItem(chave) {
    await esperar();
    dados.delete(chave);
  },
  async multiSet(pares) {
    await esperar();
    for (const [chave, valor] of pares) dados.set(chave, String(valor));
  },
  async multiRemove(chaves) {
    await esperar();
    for (const chave of chaves) dados.delete(chave);
  },
  // Apoio aos testes.
  __dados: dados,
  __definirAtraso(ms) {
    atraso = ms;
  },
};

export default AsyncStorage;
