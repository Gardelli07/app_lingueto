import React from "react";
import Hi01 from "./Hi01";
import Hi02 from "./Hi02";
import Hi03 from "./Hi03";
import Hi04 from "./Hi04";
import Hi05 from "./Hi05";
import Hi06 from "./Hi06";
import Hi07 from "./Hi07";
import Hi08 from "./Hi08";
import Hi09 from "./Hi09";
import Hi10 from "./Hi10";
import Hi11 from "./Hi11";
import Hi12 from "./Hi12";
import Hi13 from "./Hi13";
import Hi14 from "./Hi14";
import Hi15 from "./Hi15";
import Hi16 from "./Hi16";
import Hi17 from "./Hi17";
import Hi18 from "./Hi18";
import Hi19 from "./Hi19";
import Hi20 from "./Hi20";

export const STORY_MODE_STORAGE_KEY = "@curso_progress_story_mode_A0-A1";
export const STORY_MODE_COURSE_NAME = "Story Mode";

export const storyModeModuleDefs = [
  {
    id: 0,
    name: "Stories",
    subtitle: "Historias curtas com perguntas de interpretacao",
    locked: false,
    accent: "#6C63FF",
    icon: "check",
  },
  {
    // Historias em episodios (roteiro aulas_storymode_A0-A1_set01a05.txt):
    // um modulo por historia, 5 aulas de 3 slides cada.
    id: 1,
    name: "Two Tickets to Miami",
    subtitle: "Romance · Renan e Marisol em Miami",
    locked: false,
    accent: "#6C63FF",
    icon: "check",
  },
  {
    id: 2,
    name: "The 3 A.M. Call",
    subtitle: "Suspense · O mistério do quarto 412",
    locked: false,
    accent: "#6C63FF",
    icon: "check",
  },
  {
    id: 3,
    name: "The Missing Bride",
    subtitle: "Mystery · A noiva que sumiu em Key West",
    locked: false,
    accent: "#6C63FF",
    icon: "check",
  },
];

export const storyModeSampleLessons = [
  {
    module: 0,
    id: "1",
    title: "Alex's Saturday",
    type: "Aula",
    screen: "Hi01",
  },
  {
    module: 0,
    id: "2",
    title: "Lucas's Family",
    type: "Aula",
    screen: "Hi02",
  },
  {
    module: 0,
    id: "3",
    title: "A New City",
    type: "Aula",
    screen: "Hi03",
  },
  {
    module: 0,
    id: "4",
    title: "My Neighbor, Jake",
    type: "Aula",
    screen: "Hi04",
  },
  {
    module: 0,
    id: "5",
    title: "The First Day at Work",
    type: "Aula",
    screen: "Hi05",
  },
  {
    module: 1,
    id: "6",
    title: "The Wrong Coffee",
    type: "Aula",
    screen: "Hi06",
  },
  {
    module: 1,
    id: "7",
    title: "The Bookstore",
    type: "Aula",
    screen: "Hi07",
  },
  {
    module: 1,
    id: "8",
    title: "The Beach Day",
    type: "Aula",
    screen: "Hi08",
  },
  {
    module: 1,
    id: "9",
    title: "The Message",
    type: "Aula",
    screen: "Hi09",
  },
  {
    module: 1,
    id: "10",
    title: "The First Date",
    type: "Aula",
    screen: "Hi10",
  },
  {
    module: 2,
    id: "11",
    title: "Room 412",
    type: "Aula",
    screen: "Hi11",
  },
  {
    module: 2,
    id: "12",
    title: "The Guest in Black",
    type: "Aula",
    screen: "Hi12",
  },
  {
    module: 2,
    id: "13",
    title: "Footsteps",
    type: "Aula",
    screen: "Hi13",
  },
  {
    module: 2,
    id: "14",
    title: "The Fourth Floor",
    type: "Aula",
    screen: "Hi14",
  },
  {
    module: 2,
    id: "15",
    title: "The Secret Room",
    type: "Aula",
    screen: "Hi15",
  },
  {
    module: 3,
    id: "16",
    title: "The Wedding",
    type: "Aula",
    screen: "Hi16",
  },
  {
    module: 3,
    id: "17",
    title: "Room 12",
    type: "Aula",
    screen: "Hi17",
  },
  {
    module: 3,
    id: "18",
    title: "The Groom",
    type: "Aula",
    screen: "Hi18",
  },
  {
    module: 3,
    id: "19",
    title: "The Bus",
    type: "Aula",
    screen: "Hi19",
  },
  {
    module: 3,
    id: "20",
    title: "The Truth",
    type: "Aula",
    screen: "Hi20",
  },
];

export const lessonScreens = {
  Hi01,
  Hi02,
  Hi03,
  Hi04,
  Hi05,
  Hi06,
  Hi07,
  Hi08,
  Hi09,
  Hi10,
  Hi11,
  Hi12,
  Hi13,
  Hi14,
  Hi15,
  Hi16,
  Hi17,
  Hi18,
  Hi19,
  Hi20,
};

// A tela do curso fica em ../StoryModeHome.js (os dois niveis numa pagina so).
