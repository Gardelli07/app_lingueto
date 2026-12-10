import Tec01 from "./Tec01";
import { buildBusinessCourse } from "../courseConfig";

// Tech Talk (curso do Business, A1, Set 2 do roteiro do chefe:
// aulas_business_IT A2-B1_set02a02.txt). Igual ao Marketing: o botao "TI" na pagina do
// Business abre os modulos (TechTalkTopics) e cada modulo, as aulas
// (TechTalkClasses). So a aula 1 tem imagens; o resto aparece como SOON.
// Aulas TecNN (molde Fl01, Exercise33), audios em mp3/BZ/A0-A1 e imagens em
// assets/BZ/A0-A1 (mapa BZA1 em util/images.js). Para liberar uma aula: gere a
// tela, ponha em lessons e lessonScreens e troque o titulo do `upcoming` pelo id.

// `module` e o id do curso em businessModuleDefs.
export const techTalkLessons = [
  {
    module: 2,
    id: "tec-01",
    title: "About You",
    type: "Aula",
    screen: "Tec01",
    topicNum: "01",
    level: "A1",
    exerciseCount: 12,
  },
];

export const techTalkCourse = buildBusinessCourse({
  title: "TI",
  routePrefix: "TechTalk",
  lessons: techTalkLessons,
  modules: [
    {
      section: "Module 1: Talking About Your Work",
      level: "A1",
      lessonIds: ["tec-01"],
      upcoming: [
        "Your Day",
        "What I Did",
        "What's Next",
      ],
    },
    {
      section: "Module 2: Tech Words Out Loud",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Say It Right",
        "Symbols",
        "Numbers",
        "Spelling",
      ],
    },
    {
      section: "Module 3: Reading Tech English",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Error Messages",
        "Docs",
        "Tickets",
        "Forums",
      ],
    },
    {
      section: "Module 4: Meetings",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "The Stand-up",
        "I Didn't Get It",
        "Your Opinion",
        "Deadlines",
      ],
    },
    {
      section: "Module 5: Writing at Work",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Chat Messages",
        "Asking for Help",
        "Commits and PRs",
        "Work Emails",
      ],
    },
    {
      section: "Module 6: Problems",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Describing a Bug",
        "On a Call",
        "Updates",
        "Explaining Simply",
      ],
    },
    {
      section: "Module 7: Working Together",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Code Review",
        "Pair Programming",
        "Feedback",
        "Remote Teams",
      ],
    },
  ],
});

export const lessonScreens = {
  Tec01,
};
