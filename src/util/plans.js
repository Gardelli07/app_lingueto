import {
  PLANO_GRATUITO,
  PLANO_PREMIUM,
  usuarioTemPremium,
} from "../services/acessoPremium";

// Codigos alinhados com a tabela `planos` do backend
// (banco/BANCO_API_SCHEMA_MYSQL_PT_v2.sql). O `plano` do usuario e definido
// pelo AuthContext a partir do GET /assinaturas/minha do backend.
export const PLAN_FREE = PLANO_GRATUITO;
export const PLAN_FULL_ACCESS = PLANO_PREMIUM;

export function getUserPlan(user) {
  return hasFullAccess(user) ? PLAN_FULL_ACCESS : PLAN_FREE;
}

// Premium efetivo: o ultimo acesso confirmado pelo backend para esta conta,
// valido ate o fim conhecido da fonte que o concedeu (ver acessoPremium.js).
export function hasFullAccess(user) {
  return usuarioTemPremium(user);
}
