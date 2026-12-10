// Simulado minimo do react-native para os testes dos servicos.
export const Platform = { OS: "ios", select: (opcoes) => opcoes[Platform.OS] ?? opcoes.default };

export const Linking = {
  abertos: [],
  async openURL(url) {
    Linking.abertos.push(url);
  },
};

export const Alert = {
  alertas: [],
  alert(...args) {
    Alert.alertas.push(args);
  },
};

const ouvintesAppState = new Set();
export const AppState = {
  currentState: "active",
  addEventListener(_evento, fn) {
    ouvintesAppState.add(fn);
    return { remove: () => ouvintesAppState.delete(fn) };
  },
  emitir(estado) {
    AppState.currentState = estado;
    for (const fn of [...ouvintesAppState]) fn(estado);
  },
};

export default { Platform, Linking, Alert, AppState };
