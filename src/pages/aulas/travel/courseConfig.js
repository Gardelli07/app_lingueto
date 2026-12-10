import React from "react";
import Svg, { Circle, Path } from "react-native-svg";
import { buildModuleCourse } from "../modules/moduleCourse";
import { TRAVEL_STORAGE_KEY } from "./storage";

export { courseRoutes } from "../modules/moduleCourse";

// Partes comuns dos lugares da Viagem que abrem a propria pagina de modulos,
// como o Florida (ver ../modules/moduleCourse.js).

export function SunIcon({ color }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round">
      <Circle cx={12} cy={12} r={4} />
      <Path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Svg>
  );
}

export function PlaneIcon({ color }) {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill={color}>
      <Path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </Svg>
  );
}

const TRAVEL_BASE = {
  kicker: "ENGLISH FOR TRAVEL",
  KickerIcon: SunIcon,
  subtitle: "Escolha um módulo para ver as aulas.",
  backLabel: "Voltar para Viagem",
  storageKey: TRAVEL_STORAGE_KEY,
  startLabel: "Board",
  StartIcon: PlaneIcon,
  soonText: (num) => `O voo da Aula ${num} ainda não abriu o embarque. Comece pela Aula 1!`,
};

// { title, routePrefix, lessons, modules }: ver buildModuleCourse.
export function buildTravelCourse(options) {
  return buildModuleCourse({ ...options, base: TRAVEL_BASE });
}
