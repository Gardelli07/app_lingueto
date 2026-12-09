import B1Hi01 from "./B1Hi01";
import B1Hi02 from "./B1Hi02";
import B1Hi03 from "./B1Hi03";
import B1Hi04 from "./B1Hi04";
import B1Hi05 from "./B1Hi05";
import B1Hi06 from "./B1Hi06";
import B1Hi07 from "./B1Hi07";
import B1Hi08 from "./B1Hi08";
import B1Hi09 from "./B1Hi09";
import B1Hi10 from "./B1Hi10";
import B1Hi11 from "./B1Hi11";
import B1Hi12 from "./B1Hi12";
import B1Hi13 from "./B1Hi13";
import B1Hi14 from "./B1Hi14";
import B1Hi15 from "./B1Hi15";

// Story Mode B1 (roteiro story_mode_B1_todas_as_historias.txt): historias em
// episodios, um modulo por historia, 5 aulas de 3 slides cada. Aparece na
// mesma pagina dos outros niveis (../StoryModeHome.js), com chave propria.
export const STORY_MODE_B1_STORAGE_KEY = "@curso_progress_story_mode_B1";
export const STORY_MODE_COURSE_NAME = "Story Mode";

export const storyModeB1ModuleDefs = [
  {
    id: 0,
    name: "The Wrong Number",
    subtitle: "Romance · Mensagens para um pai que já se foi",
    locked: false,
    accent: "#6C63FF",
    icon: "check",
  },
  {
    id: 1,
    name: "Seat 23C",
    subtitle: "Suspense · Um bilhete estranho num voo noturno",
    locked: false,
    accent: "#6C63FF",
    icon: "check",
  },
  {
    id: 2,
    name: "The Last Live",
    subtitle: "Mystery · A influencer que sumiu no meio de uma live",
    locked: false,
    accent: "#6C63FF",
    icon: "check",
  },
];

export const storyModeB1SampleLessons = [
  {
    module: 0,
    id: "1",
    title: "The Messages",
    type: "Aula",
    screen: "B1Hi01",
  },
  {
    module: 0,
    id: "2",
    title: "Strangers",
    type: "Aula",
    screen: "B1Hi02",
  },
  {
    module: 0,
    id: "3",
    title: "The Wooden Bird",
    type: "Aula",
    screen: "B1Hi03",
  },
  {
    module: 0,
    id: "4",
    title: "The Empty Chair",
    type: "Aula",
    screen: "B1Hi04",
  },
  {
    module: 0,
    id: "5",
    title: "Hi, Daphne",
    type: "Aula",
    screen: "B1Hi05",
  },
  {
    module: 1,
    id: "6",
    title: "The Note",
    type: "Aula",
    screen: "B1Hi06",
  },
  {
    module: 1,
    id: "7",
    title: "The Man in 23C",
    type: "Aula",
    screen: "B1Hi07",
  },
  {
    module: 1,
    id: "8",
    title: "Chicken or Pasta?",
    type: "Aula",
    screen: "B1Hi08",
  },
  {
    module: 1,
    id: "9",
    title: "Turbulence",
    type: "Aula",
    screen: "B1Hi09",
  },
  {
    module: 1,
    id: "10",
    title: "Landing",
    type: "Aula",
    screen: "B1Hi10",
  },
  {
    module: 2,
    id: "11",
    title: "The Video",
    type: "Aula",
    screen: "B1Hi11",
  },
  {
    module: 2,
    id: "12",
    title: "The Boyfriend",
    type: "Aula",
    screen: "B1Hi12",
  },
  {
    module: 2,
    id: "13",
    title: "The Fan",
    type: "Aula",
    screen: "B1Hi13",
  },
  {
    module: 2,
    id: "14",
    title: "The Best Friend",
    type: "Aula",
    screen: "B1Hi14",
  },
  {
    module: 2,
    id: "15",
    title: "The Boat",
    type: "Aula",
    screen: "B1Hi15",
  },
];

export const lessonScreens = {
  B1Hi01,
  B1Hi02,
  B1Hi03,
  B1Hi04,
  B1Hi05,
  B1Hi06,
  B1Hi07,
  B1Hi08,
  B1Hi09,
  B1Hi10,
  B1Hi11,
  B1Hi12,
  B1Hi13,
  B1Hi14,
  B1Hi15,
};
