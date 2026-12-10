// Carregado com --import antes de cada arquivo de teste (ver "test" no
// package.json). Registra os hooks e define o ambiente minimo do app.
import { register } from "node:module";

register("./hooks.mjs", import.meta.url);

globalThis.__DEV__ = false;
process.env.EXPO_PUBLIC_API_URL = "https://api.teste.local";
delete process.env.EXPO_PUBLIC_MODO_SANDBOX_COMPRAS;
