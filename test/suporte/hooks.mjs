// Hooks de resolucao de modulos do Node para rodar os servicos do app (ESM
// escrito para o Metro) direto no Node, sem dependencias novas:
// - troca modulos nativos/React Native por simulados em test/suporte/mocks;
// - resolve imports relativos sem extensao ("./api" -> "./api.js"), como o
//   Metro faz.
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const mock = (nome) => new URL(`./mocks/${nome}`, import.meta.url).href;

const SIMULADOS = {
  "react-native": mock("react-native.mjs"),
  "@react-native-async-storage/async-storage": mock("async-storage.mjs"),
  "expo-clipboard": mock("expo-clipboard.mjs"),
};

export async function resolve(especificador, contexto, proximo) {
  if (SIMULADOS[especificador]) {
    return { url: SIMULADOS[especificador], shortCircuit: true };
  }
  const relativo = especificador.startsWith("./") || especificador.startsWith("../");
  if (relativo && contexto.parentURL && !/\.[cm]?[jt]s$/.test(especificador)) {
    for (const sufixo of [".js", "/index.js"]) {
      const candidato = new URL(especificador + sufixo, contexto.parentURL);
      if (existsSync(fileURLToPath(candidato))) {
        return { url: candidato.href, shortCircuit: true };
      }
    }
  }
  return proximo(especificador, contexto);
}
