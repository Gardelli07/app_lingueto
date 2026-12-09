import Nyc01 from "./Nyc01";
import Nyc02 from "./Nyc02";
import Nyc03 from "./Nyc03";
import Nyc04 from "./Nyc04";
import Nyc05 from "./Nyc05";
import Nyc06 from "./Nyc06";

// New York (modulo da Viagem, Set 2 do roteiro do chefe:
// aulas_viagem_NEW YORK2.txt). Diferente da Florida, nao tem tela de temas:
// o modulo abre a lista de aulas direto na pagina da Viagem. Aulas NycNN
// (molde Fl01, Exercise33), audios em mp3/NYC/A0-A1 e imagens em
// assets/NYC/A0-A1 (mapa NYCA1 em util/images.js).

// `module` e o id do modulo New York em travelModuleDefs.
export const newYorkLessons = [
  {
    module: 1,
    id: "nyc-01",
    title: "Landing: From JFK to Manhattan",
    type: "Aula",
    screen: "Nyc01",
  },
  {
    module: 1,
    id: "nyc-02",
    title: "The Subway",
    type: "Aula",
    screen: "Nyc02",
  },
  {
    module: 1,
    id: "nyc-03",
    title: "Finding Your Way",
    type: "Aula",
    screen: "Nyc03",
  },
  {
    module: 1,
    id: "nyc-04",
    title: "Eating Like a New Yorker",
    type: "Aula",
    screen: "Nyc04",
  },
  {
    module: 1,
    id: "nyc-05",
    title: "The Big Sights Without the Traps",
    type: "Aula",
    screen: "Nyc05",
  },
  {
    module: 1,
    id: "nyc-06",
    title: "Broadway",
    type: "Aula",
    screen: "Nyc06",
  },
];

export const lessonScreens = {
  Nyc01,
  Nyc02,
  Nyc03,
  Nyc04,
  Nyc05,
  Nyc06,
};
