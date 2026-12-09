import C1Hi01 from "./C1Hi01";
import C1Hi02 from "./C1Hi02";
import C1Hi03 from "./C1Hi03";
import C1Hi04 from "./C1Hi04";
import C1Hi05 from "./C1Hi05";
import C1Hi06 from "./C1Hi06";
import C1Hi07 from "./C1Hi07";
import C1Hi08 from "./C1Hi08";
import C1Hi09 from "./C1Hi09";
import C1Hi10 from "./C1Hi10";

// Story Mode C1 (roteiro story_mode_C1_todas_as_historias.txt): historias em
// episodios, um modulo por historia, 5 aulas de 3 slides cada. Aparece na
// mesma pagina dos outros niveis (../StoryModeHome.js), com chave propria.
export const STORY_MODE_C1_STORAGE_KEY = "@curso_progress_story_mode_C1";
export const STORY_MODE_COURSE_NAME = "Story Mode";

export const storyModeC1ModuleDefs = [
  {
    id: 0,
    name: "The Arrangement",
    subtitle: "Romance · Um casamento de conveniência em Nova York",
    locked: false,
    accent: "#6C63FF",
    icon: "check",
  },
  {
    id: 1,
    name: "Deepfake",
    subtitle: "Suspense · Uma jornalista e um vídeo falso explosivo",
    locked: false,
    accent: "#6C63FF",
    icon: "check",
  },
];

export const storyModeC1SampleLessons = [
  {
    module: 0,
    id: "1",
    title: "The Proposal",
    type: "Aula",
    screen: "C1Hi01",
  },
  {
    module: 0,
    id: "2",
    title: "The Rules",
    type: "Aula",
    screen: "C1Hi02",
  },
  {
    module: 0,
    id: "3",
    title: "The Rehearsal",
    type: "Aula",
    screen: "C1Hi03",
  },
  {
    module: 0,
    id: "4",
    title: "The Investigator",
    type: "Aula",
    screen: "C1Hi04",
  },
  {
    module: 0,
    id: "5",
    title: "The Interview",
    type: "Aula",
    screen: "C1Hi05",
  },
  {
    module: 1,
    id: "6",
    title: "The Leak",
    type: "Aula",
    screen: "C1Hi06",
  },
  {
    module: 1,
    id: "7",
    title: "Verification",
    type: "Aula",
    screen: "C1Hi07",
  },
  {
    module: 1,
    id: "8",
    title: "Framed",
    type: "Aula",
    screen: "C1Hi08",
  },
  {
    module: 1,
    id: "9",
    title: "The Source",
    type: "Aula",
    screen: "C1Hi09",
  },
  {
    module: 1,
    id: "10",
    title: "Live",
    type: "Aula",
    screen: "C1Hi10",
  },
];

export const lessonScreens = {
  C1Hi01,
  C1Hi02,
  C1Hi03,
  C1Hi04,
  C1Hi05,
  C1Hi06,
  C1Hi07,
  C1Hi08,
  C1Hi09,
  C1Hi10,
};
