import React from "react";
import GrammarLabHome from "../../grammarlab/GrammarLabHome";
import { BUSINESS_STORAGE_KEY } from "../storage";
import { courseRoutes } from "../courseConfig";
import {
  marketingLessons,
  lessonScreens as marketingLessonScreens,
} from "../marketing";
import {
  getHiredLessons,
  getHiredCourse,
  lessonScreens as getHiredLessonScreens,
} from "../gethired";
import {
  techTalkLessons,
  techTalkCourse,
  lessonScreens as techTalkLessonScreens,
} from "../techtalk";
import {
  globalTradeLessons,
  globalTradeCourse,
  lessonScreens as globalTradeLessonScreens,
} from "../globaltrade";
import {
  atYourServiceLessons,
  atYourServiceCourse,
  lessonScreens as atYourServiceLessonScreens,
} from "../atyourservice";

// Curso Business (tile da Home), no visual do Grammar Lab igual a Viagem: cada
// modulo e uma area da empresa e um botao (`routeName`) que abre a pagina
// dele, com as temporadas e as aulas. Nao confundir com o "Bussines English"
// antigo (pasta ../../bussines), que continua no seletor de cursos.
// Sem seletor de nivel (decisao do usuario); a tela BusinessA2 vazia continua
// registrada, mas o tile nao abre mais ela.
export { BUSINESS_STORAGE_KEY };
export const BUSINESS_COURSE_NAME = "Business";

export const businessModuleDefs = [
  {
    id: 0,
    name: "Marketing",
    subtitle: "The Marketing Job",
    level: "A1",
    routeName: "MarketingTopics",
    locked: false,
    accent: "#5B6EF5",
    icon: "check",
  },
  // Cursos novos (roteiros do chefe, Sets 1 a 4), iguais ao Marketing: o
  // botao tem o nome da area e abre a pagina dos modulos (business/<curso>).
  {
    id: 1,
    name: getHiredCourse.title,
    subtitle: "Get Hired",
    level: "A1",
    routeName: "GetHiredTopics",
    locked: false,
    accent: "#5B6EF5",
    icon: "check",
  },
  {
    id: 2,
    name: techTalkCourse.title,
    subtitle: "Tech Talk",
    level: "A1",
    routeName: "TechTalkTopics",
    locked: false,
    accent: "#5B6EF5",
    icon: "check",
  },
  {
    id: 3,
    name: globalTradeCourse.title,
    subtitle: "Global Trade",
    level: "A1",
    routeName: "GlobalTradeTopics",
    locked: false,
    accent: "#5B6EF5",
    icon: "check",
  },
  {
    id: 4,
    name: atYourServiceCourse.title,
    subtitle: "At Your Service",
    level: "A1",
    routeName: "AtYourServiceTopics",
    locked: false,
    accent: "#5B6EF5",
    icon: "check",
  },
];

// Sem seletor de nivel: todos os cursos ficam em A1 (decisao do usuario).
export const businessLevels = [{ code: "A1", name: "Básico" }];

// Todas as aulas dos modulos (o `module` de cada uma e o id em businessModuleDefs).
export const businessSampleLessons = [
  ...marketingLessons,
  ...getHiredLessons,
  ...techTalkLessons,
  ...globalTradeLessons,
  ...atYourServiceLessons,
];

export const lessonScreens = {
  ...marketingLessonScreens,
  ...getHiredLessonScreens,
  ...techTalkLessonScreens,
  ...globalTradeLessonScreens,
  ...atYourServiceLessonScreens,
};

// Telas de modulos e de aulas dos cursos novos (rotas <Curso>Topics e
// <Curso>Classes), registradas em routes.js.
export const businessCourseRoutes = [
  getHiredCourse,
  techTalkCourse,
  globalTradeCourse,
  atYourServiceCourse,
].flatMap(courseRoutes);

export default function BusinessScreen(props) {
  return (
    <GrammarLabHome
      {...props}
      courseName={BUSINESS_COURSE_NAME}
      kicker="INGLÊS PARA NEGÓCIOS"
      showDailyGoals={false}
      storageKey={BUSINESS_STORAGE_KEY}
      moduleDefs={businessModuleDefs}
      lessons={businessSampleLessons}
      levels={businessLevels}
    />
  );
}
