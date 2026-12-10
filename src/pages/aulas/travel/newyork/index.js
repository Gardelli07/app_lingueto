import Nyc01 from "./Nyc01";
import Nyc02 from "./Nyc02";
import Nyc03 from "./Nyc03";
import Nyc04 from "./Nyc04";
import Nyc05 from "./Nyc05";
import Nyc06 from "./Nyc06";
import { buildTravelCourse } from "../courseConfig";

// New York (modulo da Viagem, Set 2 do roteiro do chefe: aulas_viagem_NEW YORK2.txt).
// Igual ao Florida: o botao na pagina da Viagem abre os modulos
// (NewYorkTopics) e cada modulo, as aulas (NewYorkClasses). O roteiro nao
// divide as aulas em modulos: os 3 modulos agrupam as aulas por tema. So as
// aulas 1 a 6 tem audio e imagem; o resto aparece como SOON. Aulas
// NycNN (molde Fl01, Exercise33), audios em mp3/NYC/A0-A1 e imagens no mapa
// de util/images.js. Para liberar uma aula: gere a tela, ponha em lessons e
// lessonScreens e troque o titulo do `upcoming` pelo id.

// `module` e o id do modulo em travelModuleDefs.
export const newYorkLessons = [
  {
    module: 1,
    id: "nyc-01",
    title: "Landing: From JFK to Manhattan",
    type: "Aula",
    screen: "Nyc01",
    topicNum: "01",
    level: "A1",
    exerciseCount: 15,
  },
  {
    module: 1,
    id: "nyc-02",
    title: "The Subway",
    type: "Aula",
    screen: "Nyc02",
    topicNum: "01",
    level: "A1",
    exerciseCount: 15,
  },
  {
    module: 1,
    id: "nyc-03",
    title: "Finding Your Way",
    type: "Aula",
    screen: "Nyc03",
    topicNum: "01",
    level: "A1",
    exerciseCount: 15,
  },
  {
    module: 1,
    id: "nyc-04",
    title: "Eating Like a New Yorker",
    type: "Aula",
    screen: "Nyc04",
    topicNum: "01",
    level: "A1",
    exerciseCount: 14,
  },
  {
    module: 1,
    id: "nyc-05",
    title: "The Big Sights Without the Traps",
    type: "Aula",
    screen: "Nyc05",
    topicNum: "01",
    level: "A1",
    exerciseCount: 14,
  },
  {
    module: 1,
    id: "nyc-06",
    title: "Broadway",
    type: "Aula",
    screen: "Nyc06",
    topicNum: "01",
    level: "A1",
    exerciseCount: 14,
  },
];

export const newYorkCourse = buildTravelCourse({
  title: "New York",
  routePrefix: "NewYork",
  lessons: newYorkLessons,
  modules: [
    {
      section: "First Days in New York",
      level: "A1",
      lessonIds: ["nyc-01", "nyc-02", "nyc-03", "nyc-04", "nyc-05", "nyc-06"],
      upcoming: [
        "Street Smarts",
      ],
    },
    {
      section: "Exploring the City",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Times Square and Midtown",
        "Central Park",
        "Downtown: Wall Street and 9/11",
        "Brooklyn",
        "SoHo, the Village, Chinatown and the High Line",
        "Harlem and the Bronx",
      ],
    },
    {
      section: "New York English",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "New York English: The Accent and the Speed",
        "New York English: Street Slang",
        "New York English: Old-School and Yiddish",
        "New York English: Bagel, Deli and Diner Talk",
        "New York English: Crowds, Trains and \"The City\"",
        "New York English: City Words",
        "New York English: The Attitude",
      ],
    },
  ],
});

export const lessonScreens = {
  Nyc01,
  Nyc02,
  Nyc03,
  Nyc04,
  Nyc05,
  Nyc06,
};
