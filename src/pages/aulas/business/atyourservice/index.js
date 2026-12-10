import Hsp01 from "./Hsp01";
import { buildBusinessCourse } from "../courseConfig";

// At Your Service (curso do Business, A1, Set 4 do roteiro do chefe:
// Aulas business_ Hospitality and TourismA2-B1_set04a04.txt). Igual ao Marketing: o botao "Hotelaria e Turismo" na pagina do
// Business abre os modulos (AtYourServiceTopics) e cada modulo, as aulas
// (AtYourServiceClasses). So a aula 1 tem imagens; o resto aparece como SOON.
// Aulas HspNN (molde Fl01, Exercise33), audios em mp3/BZ/A0-A1 e imagens em
// assets/BZ/A0-A1 (mapa BZA1 em util/images.js). Para liberar uma aula: gere a
// tela, ponha em lessons e lessonScreens e troque o titulo do `upcoming` pelo id.

// `module` e o id do curso em businessModuleDefs.
export const atYourServiceLessons = [
  {
    module: 4,
    id: "hsp-01",
    title: "Greeting Guests",
    type: "Aula",
    screen: "Hsp01",
    topicNum: "01",
    level: "A1",
    exerciseCount: 12,
  },
];

export const atYourServiceCourse = buildBusinessCourse({
  title: "Hotelaria e Turismo",
  routePrefix: "AtYourService",
  lessons: atYourServiceLessons,
  modules: [
    {
      section: "Module 1: Welcome",
      level: "A1",
      lessonIds: ["hsp-01"],
      upcoming: [
        "Small Talk",
        "Numbers and Times",
        "Directions",
      ],
    },
    {
      section: "Module 2: The Front Desk",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Check-in",
        "Requests",
        "The Phone",
        "Check-out",
      ],
    },
    {
      section: "Module 3: Restaurant and Bar",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "The Table",
        "Taking Orders",
        "Allergies",
        "The Bill",
      ],
    },
    {
      section: "Module 4: Services",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Housekeeping",
        "Maintenance",
        "Concierge",
        "Transfers",
      ],
    },
    {
      section: "Module 5: Tourism",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Tour Guide",
        "Safety",
        "Selling Extras",
        "Culture",
      ],
    },
    {
      section: "Module 6: Problems",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Angry Guests",
        "Overbooking",
        "Emergencies",
        "Saying No",
      ],
    },
    {
      section: "Module 7: Your Career",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Online Reviews",
        "The Interview",
        "Cruise Ships",
        "On Board",
      ],
    },
  ],
});

export const lessonScreens = {
  Hsp01,
};
