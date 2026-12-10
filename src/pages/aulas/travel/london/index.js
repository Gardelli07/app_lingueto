import Lon01 from "./Lon01";
import Lon02 from "./Lon02";
import Lon03 from "./Lon03";
import Lon04 from "./Lon04";
import Lon05 from "./Lon05";
import Lon06 from "./Lon06";
import { buildTravelCourse } from "../courseConfig";

// London (modulo da Viagem, Set 3 do roteiro do chefe: aulas_viagem_LONDON_set03a03.txt).
// Igual ao Florida: o botao na pagina da Viagem abre os modulos
// (LondonTopics) e cada modulo, as aulas (LondonClasses). O roteiro nao
// divide as aulas em modulos: os 3 modulos agrupam as aulas por tema. So as
// aulas 1 a 6 tem audio e imagem; o resto aparece como SOON. Aulas
// LonNN (molde Fl01, Exercise33), audios em mp3/LON/A0-A1 e imagens no mapa
// de util/images.js. Para liberar uma aula: gere a tela, ponha em lessons e
// lessonScreens e troque o titulo do `upcoming` pelo id.

// `module` e o id do modulo em travelModuleDefs.
export const londonLessons = [
  {
    module: 2,
    id: "lon-01",
    title: "Arriving: The ETA and Heathrow",
    type: "Aula",
    screen: "Lon01",
    topicNum: "01",
    level: "A1",
    exerciseCount: 14,
  },
  {
    module: 2,
    id: "lon-02",
    title: "The Tube",
    type: "Aula",
    screen: "Lon02",
    topicNum: "01",
    level: "A1",
    exerciseCount: 14,
  },
  {
    module: 2,
    id: "lon-03",
    title: "Buses, Black Cabs and Crossing the Road",
    type: "Aula",
    screen: "Lon03",
    topicNum: "01",
    level: "A1",
    exerciseCount: 14,
  },
  {
    module: 2,
    id: "lon-04",
    title: "Money: Pounds, Quid and the Service Charge",
    type: "Aula",
    screen: "Lon04",
    topicNum: "01",
    level: "A1",
    exerciseCount: 14,
  },
  {
    module: 2,
    id: "lon-05",
    title: "The Pub",
    type: "Aula",
    screen: "Lon05",
    topicNum: "01",
    level: "A1",
    exerciseCount: 14,
  },
  {
    module: 2,
    id: "lon-06",
    title: "British Food",
    type: "Aula",
    screen: "Lon06",
    topicNum: "01",
    level: "A1",
    exerciseCount: 14,
  },
];

export const londonCourse = buildTravelCourse({
  title: "London",
  routePrefix: "London",
  lessons: londonLessons,
  modules: [
    {
      section: "First Days in London",
      level: "A1",
      lessonIds: ["lon-01", "lon-02", "lon-03", "lon-04", "lon-05", "lon-06"],
      upcoming: [
        "Staying Safe and Practical Things",
      ],
    },
    {
      section: "Exploring London",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Westminster and the Royals",
        "Free Museums and the South Bank",
        "The Tower and the City",
        "Markets and Neighbourhoods",
        "The West End and Harry Potter",
      ],
    },
    {
      section: "British English",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "British English vs American English",
        "London Accents: Posh and Cockney",
        "Young London Slang",
        "Everyday British Expressions",
        "British Politeness: Sorry, Queues and Small Talk",
      ],
    },
  ],
});

export const lessonScreens = {
  Lon01,
  Lon02,
  Lon03,
  Lon04,
  Lon05,
  Lon06,
};
