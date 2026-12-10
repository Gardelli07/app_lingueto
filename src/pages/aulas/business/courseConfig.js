import React from "react";
import Svg, { Path, Rect } from "react-native-svg";
import { PlayIcon } from "../../../exc/grammarlab/icons";
import { buildModuleCourse } from "../modules/moduleCourse";
import { BUSINESS_STORAGE_KEY } from "./storage";

export { courseRoutes } from "../modules/moduleCourse";

// Partes comuns dos cursos do Business que abrem a propria pagina, como o
// Marketing (ver ../modules/moduleCourse.js).

export function BriefcaseIcon({ color }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <Rect x={3} y={7} width={18} height={13} rx={2} />
      <Path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </Svg>
  );
}

export function StartIcon({ color }) {
  return <PlayIcon size={12} color={color} />;
}

const BUSINESS_BASE = {
  kicker: "BUSINESS ENGLISH",
  KickerIcon: BriefcaseIcon,
  subtitle: "Escolha um módulo para ver as aulas.",
  backLabel: "Voltar para Business",
  storageKey: BUSINESS_STORAGE_KEY,
  startLabel: "Start",
  StartIcon,
  soonText: (num) => `A Aula ${num} ainda está em produção. Comece pela Aula 1!`,
};

// { title, routePrefix, lessons, modules }: ver buildModuleCourse.
export function buildBusinessCourse(options) {
  return buildModuleCourse({ ...options, base: BUSINESS_BASE });
}
