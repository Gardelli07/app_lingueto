import Job01 from "./Job01";
import Job02 from "./Job02";
import Job03 from "./Job03";
import Job04 from "./Job04";
import { buildBusinessCourse } from "../courseConfig";

// Get Hired (curso do Business, A1, Set 1 do roteiro do chefe:
// aulas_business_interviewA2-B1_set01a01.txt). Igual ao Marketing: o botao "Entrevistas de Emprego" na pagina do
// Business abre os modulos (GetHiredTopics) e cada modulo, as aulas
// (GetHiredClasses). O txt tem so o Modulo 1 (aulas 1 a 4); a aula 5 de cada
// modulo e a entrevista com nota, um Exercise novo que ainda nao existe
// (titulo provisorio). Os modulos 2 a 6 ainda nao tem roteiro: nomes e
// titulos provisorios ("Module N", "Em breve"), todos como SOON. Os listens
// tem mp3 (Job01L1 a Job04L2, ligados em 2026-12-09).
// Aulas JobNN (molde Fl01, Exercise33), audios em mp3/BZ/A0-A1 e imagens em
// assets/BZ/A0-A1 (mapa BZA1 em util/images.js). Para liberar uma aula: gere a
// tela, ponha em lessons e lessonScreens e troque o titulo do `upcoming` pelo id.

// `module` e o id do curso em businessModuleDefs.
export const getHiredLessons = [
  {
    module: 1,
    id: "job-01",
    title: "Job Ads",
    type: "Aula",
    screen: "Job01",
    topicNum: "01",
    level: "A1",
    exerciseCount: 12,
  },
  {
    module: 1,
    id: "job-02",
    title: "Your Résumé",
    type: "Aula",
    screen: "Job02",
    topicNum: "01",
    level: "A1",
    exerciseCount: 12,
  },
  {
    module: 1,
    id: "job-03",
    title: "Your LinkedIn",
    type: "Aula",
    screen: "Job03",
    topicNum: "01",
    level: "A1",
    exerciseCount: 12,
  },
  {
    module: 1,
    id: "job-04",
    title: "Applying",
    type: "Aula",
    screen: "Job04",
    topicNum: "01",
    level: "A1",
    exerciseCount: 12,
  },
];

export const getHiredCourse = buildBusinessCourse({
  title: "Entrevistas de Emprego",
  routePrefix: "GetHired",
  lessons: getHiredLessons,
  modules: [
    {
      section: "Module 1: Getting Ready",
      level: "A1",
      lessonIds: ["job-01", "job-02", "job-03", "job-04"],
      upcoming: [
        "The Interview",
      ],
    },
    {
      section: "Module 2",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Em breve",
        "Em breve",
        "Em breve",
        "Em breve",
        "The Interview",
      ],
    },
    {
      section: "Module 3",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Em breve",
        "Em breve",
        "Em breve",
        "Em breve",
        "The Interview",
      ],
    },
    {
      section: "Module 4",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Em breve",
        "Em breve",
        "Em breve",
        "Em breve",
        "The Interview",
      ],
    },
    {
      section: "Module 5",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Em breve",
        "Em breve",
        "Em breve",
        "Em breve",
        "The Interview",
      ],
    },
    {
      section: "Module 6",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Em breve",
        "Em breve",
        "Em breve",
        "Em breve",
        "The Interview",
      ],
    },
  ],
});

export const lessonScreens = {
  Job01,
  Job02,
  Job03,
  Job04,
};
