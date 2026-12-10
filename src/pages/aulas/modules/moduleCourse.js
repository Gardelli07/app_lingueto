import React from "react";
import ModuleTopicsScreen from "./ModuleTopicsScreen";
import ModuleClassesScreen from "./ModuleClassesScreen";

// Monta cursos que abrem a propria pagina de modulos, como o Florida e o
// Marketing: botao na pagina do curso -> modulos (`<Prefix>Topics`) -> aulas
// do modulo (`<Prefix>Classes`) -> aula. Usado pelo Business
// (business/courseConfig.js) e pela Viagem (travel/courseConfig.js).

// Cores do quadradinho de cada modulo: as do My Trip to Florida, em ordem.
export const TOPIC_COLORS = [
  ["#1b2142", "#a9b4ff"],
  ["#0f2a22", "#4ade80"],
  ["#2a2210", "#ffc14d"],
  ["#2c1915", "#ff9a7a"],
  ["#13263a", "#7cc4ff"],
  ["#26173a", "#c9a6ff"],
];

/*
  - base: textos e icones do curso (kicker, KickerIcon, subtitle, backLabel,
    storageKey, startLabel, StartIcon, soonText);
  - title: nome do botao e da pagina;
  - routePrefix: rotas `${routePrefix}Topics` e `${routePrefix}Classes`;
  - lessons: aulas que existem ({ id, title, screen, topicNum, level, exerciseCount });
  - modules: [{ section, level, lessonIds, upcoming: [titulos] }], na ordem.
*/
export function buildModuleCourse({ base, title, routePrefix, lessons, modules }) {
  const topics = modules.map(({ lessonIds = [], upcoming = [], ...topic }, index) => ({
    ...topic,
    num: String(index + 1).padStart(2, "0"),
    color: TOPIC_COLORS[index % TOPIC_COLORS.length],
    lessons: lessonIds.map((id) => lessons.find((lesson) => lesson.id === id)),
    upcoming: upcoming.map((upcomingTitle) => ({ title: upcomingTitle })),
  }));
  return {
    ...base,
    title,
    topics,
    topicsRoute: `${routePrefix}Topics`,
    classesRoute: `${routePrefix}Classes`,
  };
}

// As duas telas de um curso, para registrar nas rotas.
export function courseRoutes(course) {
  function Topics(props) {
    return <ModuleTopicsScreen {...props} course={course} />;
  }
  function Classes(props) {
    return <ModuleClassesScreen {...props} course={course} />;
  }
  return [
    { name: course.topicsRoute, component: Topics, title: course.title },
    { name: course.classesRoute, component: Classes, title: course.title },
  ];
}
