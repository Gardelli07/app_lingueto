import Trd01 from "./Trd01";
import { buildBusinessCourse } from "../courseConfig";

// Global Trade (curso do Business, A1, Set 3 do roteiro do chefe:
// aulas_business_ Global TradeA2-B1_set03a03.txt). Igual ao Marketing: o botao "Comércio Exterior" na pagina do
// Business abre os modulos (GlobalTradeTopics) e cada modulo, as aulas
// (GlobalTradeClasses). So a aula 1 tem imagens; o resto aparece como SOON.
// Aulas TrdNN (molde Fl01, Exercise33), audios em mp3/BZ/A0-A1 e imagens em
// assets/BZ/A0-A1 (mapa BZA1 em util/images.js). Para liberar uma aula: gere a
// tela, ponha em lessons e lessonScreens e troque o titulo do `upcoming` pelo id.

// `module` e o id do curso em businessModuleDefs.
export const globalTradeLessons = [
  {
    module: 3,
    id: "trd-01",
    title: "About You",
    type: "Aula",
    screen: "Trd01",
    topicNum: "01",
    level: "A1",
    exerciseCount: 12,
  },
];

export const globalTradeCourse = buildBusinessCourse({
  title: "Comércio Exterior",
  routePrefix: "GlobalTrade",
  lessons: globalTradeLessons,
  modules: [
    {
      section: "Module 1: Trade Talk",
      level: "A1",
      lessonIds: ["trd-01"],
      upcoming: [
        "Numbers",
        "Units",
        "Codes",
      ],
    },
    {
      section: "Module 2: Buyers and Suppliers",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "First Contact",
        "The Quote",
        "Negotiating",
        "The Order",
      ],
    },
    {
      section: "Module 3: Documents",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "The Invoice",
        "Packing List",
        "Bill of Lading",
        "Certificates",
      ],
    },
    {
      section: "Module 4: Incoterms and Payment",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Incoterms",
        "Who Pays What",
        "Payment Terms",
        "Currency",
      ],
    },
    {
      section: "Module 5: Shipping",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Booking",
        "Tracking",
        "Delays",
        "Customs",
      ],
    },
    {
      section: "Module 6: Problems",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Damaged Goods",
        "Wrong Order",
        "Late Payment",
        "Disputes",
      ],
    },
    {
      section: "Module 7: Relationships",
      level: "A1",
      lessonIds: [],
      upcoming: [
        "Calls",
        "Trade Fairs",
        "Cultures",
        "The Visit",
      ],
    },
  ],
});

export const lessonScreens = {
  Trd01,
};
