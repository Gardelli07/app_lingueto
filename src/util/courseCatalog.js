import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchAulasConcluidas } from "../services/progresso";
import { fetchConteudoMaps } from "../services/conteudos";
import { scopedKey } from "./userScope";
import { clearLastLessonDone, loadLastLessonDone } from "./lastLesson";
import {
  GRAMMAR_LAB_STORAGE_KEY,
  GRAMMAR_LAB_COURSE_NAME,
  grammarLabModuleDefs,
  grammarLabSampleLessons,
} from "../pages/aulas/grammarlab/A0-A1";
import {
  EXPRESSIONS_STORAGE_KEY,
  EXPRESSIONS_COURSE_NAME,
  expressionsModuleDefs,
  expressionsSampleLessons,
} from "../pages/aulas/expressions/A0-A1";
import {
  STORY_MODE_STORAGE_KEY,
  STORY_MODE_COURSE_NAME,
  storyModeModuleDefs,
  storyModeSampleLessons,
} from "../pages/aulas/storymode/A0-A1";
import {
  STORY_MODE_A2_STORAGE_KEY,
  storyModeA2ModuleDefs,
  storyModeA2SampleLessons,
} from "../pages/aulas/storymode/A2";
import {
  STORY_MODE_B1_STORAGE_KEY,
  storyModeB1ModuleDefs,
  storyModeB1SampleLessons,
} from "../pages/aulas/storymode/B1";
import {
  STORY_MODE_C1_STORAGE_KEY,
  storyModeC1ModuleDefs,
  storyModeC1SampleLessons,
} from "../pages/aulas/storymode/C1";
import {
  LISTENING_STORAGE_KEY,
  LISTENING_COURSE_NAME,
  listeningModuleDefs,
  listeningSampleLessons,
} from "../pages/aulas/listening/A0-A1";
import {
  PRONUNCIATION_STORAGE_KEY,
  PRONUNCIATION_COURSE_NAME,
  pronunciationModuleDefs,
  pronunciationLessons,
} from "../pages/aulas/pronunciation/A0-A1";
import {
  BUSINESS_STORAGE_KEY,
  BUSINESS_COURSE_NAME,
  businessModuleDefs,
  businessSampleLessons,
} from "../pages/aulas/business/A0-A1";
import {
  BUSINESS_A2_STORAGE_KEY,
  businessA2ModuleDefs,
  businessA2SampleLessons,
} from "../pages/aulas/business/A2";
import {
  TRAVEL_STORAGE_KEY,
  TRAVEL_NEW_COURSE_NAME,
  travelModuleDefs as travelNewModuleDefs,
  travelLessons as travelNewLessons,
} from "../pages/aulas/travel/A0-A1";

export const LEVEL_OPTIONS = [
  "Starter",
  "Elementary",
  "Intermediate",
  "Advanced",
];

// Cursos que a Home mostra pelos proprios tiles (COURSE_TILES em Home.js).
// Entram aqui para os erros, a sincronizacao com o servidor, o reset e o
// "Continue de onde parou" enxergarem as aulas deles. Os cursos antigos
// (Ingles Completo, Bussines English, Ingles para viagem) foram retirados do
// app e estao guardados no branch backup/cursos-antigos.
export const EXTRA_COURSES = [
  {
    courseName: EXPRESSIONS_COURSE_NAME,
    level: "Starter",
    config: {
      folder: "A0-A1",
      routeName: "Expressions",
      storageKey: EXPRESSIONS_STORAGE_KEY,
      moduleDefs: expressionsModuleDefs,
      lessons: expressionsSampleLessons,
      available: true,
    },
  },
  {
    courseName: GRAMMAR_LAB_COURSE_NAME,
    level: "Starter",
    config: {
      folder: "A0-A1",
      routeName: "GrammarLab",
      storageKey: GRAMMAR_LAB_STORAGE_KEY,
      moduleDefs: grammarLabModuleDefs,
      lessons: grammarLabSampleLessons,
      available: true,
    },
  },
  {
    courseName: STORY_MODE_COURSE_NAME,
    level: "Starter",
    config: {
      folder: "A0-A1",
      routeName: "StoryMode",
      storageKey: STORY_MODE_STORAGE_KEY,
      moduleDefs: storyModeModuleDefs,
      lessons: storyModeSampleLessons,
      available: true,
    },
  },
  {
    courseName: STORY_MODE_COURSE_NAME,
    level: "Elementary",
    config: {
      folder: "A2",
      routeName: "StoryModeA2",
      storageKey: STORY_MODE_A2_STORAGE_KEY,
      moduleDefs: storyModeA2ModuleDefs,
      lessons: storyModeA2SampleLessons,
      available: true,
    },
  },
  {
    courseName: STORY_MODE_COURSE_NAME,
    level: "Intermediate",
    config: {
      folder: "B1",
      routeName: "StoryMode",
      storageKey: STORY_MODE_B1_STORAGE_KEY,
      moduleDefs: storyModeB1ModuleDefs,
      lessons: storyModeB1SampleLessons,
      available: true,
    },
  },
  {
    courseName: STORY_MODE_COURSE_NAME,
    level: "Advanced",
    config: {
      folder: "C1",
      routeName: "StoryMode",
      storageKey: STORY_MODE_C1_STORAGE_KEY,
      moduleDefs: storyModeC1ModuleDefs,
      lessons: storyModeC1SampleLessons,
      available: true,
    },
  },
  {
    courseName: LISTENING_COURSE_NAME,
    level: "Starter",
    config: {
      folder: "A0-A1",
      routeName: "Listening",
      storageKey: LISTENING_STORAGE_KEY,
      moduleDefs: listeningModuleDefs,
      lessons: listeningSampleLessons,
      available: true,
    },
  },
  {
    courseName: PRONUNCIATION_COURSE_NAME,
    level: "Starter",
    config: {
      folder: "A0-A1",
      routeName: "Pronunciation",
      storageKey: PRONUNCIATION_STORAGE_KEY,
      moduleDefs: pronunciationModuleDefs,
      // So as aulas que ja existem (as "Em breve" nao tem tela).
      lessons: pronunciationLessons.filter((lesson) => lesson.screen),
      available: true,
    },
  },
  {
    courseName: BUSINESS_COURSE_NAME,
    level: "Starter",
    config: {
      folder: "A0-A1",
      routeName: "Business",
      storageKey: BUSINESS_STORAGE_KEY,
      moduleDefs: businessModuleDefs,
      lessons: businessSampleLessons,
      available: true,
    },
  },
  {
    // Business novo A2: ainda sem aulas; registrado para as aulas entrarem no
    // "Continue de onde parou" assim que existirem.
    courseName: BUSINESS_COURSE_NAME,
    level: "Elementary",
    config: {
      folder: "A2",
      routeName: "BusinessA2",
      storageKey: BUSINESS_A2_STORAGE_KEY,
      moduleDefs: businessA2ModuleDefs,
      lessons: businessA2SampleLessons,
      available: true,
    },
  },
  {
    courseName: TRAVEL_NEW_COURSE_NAME,
    level: "Starter",
    config: {
      folder: "A0-A1",
      routeName: "Travel",
      storageKey: TRAVEL_STORAGE_KEY,
      moduleDefs: travelNewModuleDefs,
      lessons: travelNewLessons,
      available: true,
    },
  },
];

function allAvailableConfigs() {
  return EXTRA_COURSES.map((course) => course.config).filter(
    (config) => config.available,
  );
}

export async function loadProgress(storageKey) {
  try {
    const raw = await AsyncStorage.getItem(await scopedKey(storageKey));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

async function mergeCompletedLessonsIntoStorage(storageKey, lessons, completedScreens) {
  const relevantIds = lessons
    .filter((lesson) => completedScreens.has(lesson.screen))
    .map((lesson) => String(lesson.id));
  if (relevantIds.length === 0) return;

  const current = await loadProgress(storageKey);
  const next = { ...current };
  let changed = false;
  for (const id of relevantIds) {
    if (!next[id]) {
      next[id] = true;
      changed = true;
    }
  }
  if (changed) {
    await AsyncStorage.setItem(await scopedKey(storageKey), JSON.stringify(next));
  }
}

// Restaura, a partir do backend, as aulas que o usuario ja concluiu em
// qualquer aparelho/instalacao. So adiciona conclusoes, nunca remove -
// o progresso local continua sendo a fonte de verdade para o que ja foi
// salvo neste aparelho. O servidor devolve conteudo_ids, que viram telas pelo
// nome_tela (o lesson.id de cada curso recomeca em "1").
export async function syncCourseProgressFromServer() {
  let completedScreens;
  try {
    const [completedIds, { telaPorId }] = await Promise.all([
      fetchAulasConcluidas(),
      fetchConteudoMaps(),
    ]);
    completedScreens = new Set(
      completedIds.map((id) => telaPorId[String(id)]).filter(Boolean),
    );
  } catch {
    return;
  }
  if (completedScreens.size === 0) return;

  await Promise.all(
    allAvailableConfigs().map((config) =>
      mergeCompletedLessonsIntoStorage(
        config.storageKey,
        config.lessons,
        completedScreens,
      ),
    ),
  );
}

// Apaga o progresso local (aulas marcadas como concluidas) de todos os
// cursos/niveis para o usuario ativo. Usado pelo botao "Resetar aulas" do
// perfil - o backend e limpo separadamente via resetarProgresso().
export async function clearAllLocalProgress() {
  await Promise.all([
    ...allAvailableConfigs().map(async (config) => {
      await AsyncStorage.removeItem(await scopedKey(config.storageKey));
    }),
    clearLastLessonDone(),
  ]);
}

export function findLessonByScreen(screen) {
  const found = (config, courseName, level) => {
    const lesson = config.lessons.find((item) => item.screen === screen);
    return lesson
      ? {
          lesson,
          lessons: config.lessons,
          courseName,
          level,
          storageKey: config.storageKey,
        }
      : null;
  };

  for (const course of EXTRA_COURSES) {
    if (!course.config.available) continue;
    const result = found(course.config, course.courseName, course.level);
    if (result) return result;
  }
  return null;
}

// "Continue de onde parou" da Home: os cursos dos tiles (EXTRA_COURSES).
// Aula sem `screen` ainda nao existe ("Em breve") e e pulada.
//
// A proxima aula ainda nao concluida depois da ultima feita, no mesmo curso;
// sem nenhuma, a propria ultima aula feita. Antes da primeira aula (ou se a
// ultima for de um curso que nao existe mais), a primeira pendente, na ordem
// dos tiles. Null quando todas estao feitas.
export async function findContinueLesson() {
  const courses = EXTRA_COURSES.filter((course) => course.config.available).map(
    (course) => ({
      lessons: course.config.lessons.filter((lesson) => lesson.screen),
      storageKey: course.config.storageKey,
    }),
  );
  const result = (course, lesson, progress) => {
    const completed = course.lessons.filter((item) => progress[item.id]).length;
    return {
      lesson,
      lessons: course.lessons,
      percent:
        course.lessons.length > 0 ? (completed / course.lessons.length) * 100 : 0,
    };
  };

  const last = await loadLastLessonDone();
  const lastCourse = last
    ? courses.find((course) =>
        course.lessons.some((lesson) => lesson.screen === last.screen),
      )
    : null;
  if (lastCourse) {
    const progress = await loadProgress(lastCourse.storageKey);
    const lastIndex = lastCourse.lessons.findIndex(
      (lesson) => lesson.screen === last.screen,
    );
    const nextLesson = lastCourse.lessons
      .slice(lastIndex + 1)
      .find((lesson) => !progress[lesson.id]);
    return result(lastCourse, nextLesson || lastCourse.lessons[lastIndex], progress);
  }

  for (const course of courses) {
    const progress = await loadProgress(course.storageKey);
    const pending = course.lessons.find((lesson) => !progress[lesson.id]);
    if (pending) return result(course, pending, progress);
  }
  return null;
}
