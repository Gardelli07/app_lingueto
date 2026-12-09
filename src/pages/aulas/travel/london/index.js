import Lon01 from "./Lon01";
import Lon02 from "./Lon02";
import Lon03 from "./Lon03";
import Lon04 from "./Lon04";
import Lon05 from "./Lon05";
import Lon06 from "./Lon06";

// London (modulo da Viagem, Set 3 do roteiro do chefe:
// aulas_viagem_LONDON_set03a03.txt). Como New York, nao tem tela de temas:
// o modulo abre a lista de aulas direto na pagina da Viagem. Aulas LonNN
// (molde Fl01, Exercise33), audios em mp3/LON/A0-A1 e imagens em
// assets/LON/A0-A1 (mapa LONA1 em util/images.js).

// `module` e o id do modulo London em travelModuleDefs.
export const londonLessons = [
  {
    module: 2,
    id: "lon-01",
    title: "Arriving: The ETA and Heathrow",
    type: "Aula",
    screen: "Lon01",
  },
  {
    module: 2,
    id: "lon-02",
    title: "The Tube",
    type: "Aula",
    screen: "Lon02",
  },
  {
    module: 2,
    id: "lon-03",
    title: "Buses, Black Cabs and Crossing the Road",
    type: "Aula",
    screen: "Lon03",
  },
  {
    module: 2,
    id: "lon-04",
    title: "Money: Pounds, Quid and the Service Charge",
    type: "Aula",
    screen: "Lon04",
  },
  {
    module: 2,
    id: "lon-05",
    title: "The Pub",
    type: "Aula",
    screen: "Lon05",
  },
  {
    module: 2,
    id: "lon-06",
    title: "British Food",
    type: "Aula",
    screen: "Lon06",
  },
];

export const lessonScreens = {
  Lon01,
  Lon02,
  Lon03,
  Lon04,
  Lon05,
  Lon06,
};
