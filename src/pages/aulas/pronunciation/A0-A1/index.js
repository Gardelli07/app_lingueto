import React from "react";
import Pron01 from "./Pron01";
import Pron02 from "./Pron02";
import Pron03 from "./Pron03";
import Pron04 from "./Pron04";
import Pron05 from "./Pron05";
import Pron06 from "./Pron06";
import Pron07 from "./Pron07";
import Pron08 from "./Pron08";
import Pron09 from "./Pron09";
import Pron10 from "./Pron10";
import Pron11 from "./Pron11";
import Pron12 from "./Pron12";
import Pron13 from "./Pron13";
import Pron14 from "./Pron14";
import Pron15 from "./Pron15";
import Pron16 from "./Pron16";
import Pron17 from "./Pron17";
import Pron18 from "./Pron18";
import Pron19 from "./Pron19";
import Pron20 from "./Pron20";
import Pron21 from "./Pron21";
import Pron22 from "./Pron22";
import Pron23 from "./Pron23";
import Pron24 from "./Pron24";
import Pron25 from "./Pron25";
import Pron26 from "./Pron26";
import Pron27 from "./Pron27";
import Pron28 from "./Pron28";
import Pron29 from "./Pron29";
import Pron30 from "./Pron30";
import Pron31 from "./Pron31";
import Pron32 from "./Pron32";
import Pron33 from "./Pron33";
import Pron34 from "./Pron34";
import Pron35 from "./Pron35";
import Pron36 from "./Pron36";
import Pron37 from "./Pron37";
import Pron38 from "./Pron38";
import Pron39 from "./Pron39";
import Pron40 from "./Pron40";
import Pron41 from "./Pron41";
import Pron42 from "./Pron42";
import Pron43 from "./Pron43";
import Pron44 from "./Pron44";
import Pron45 from "./Pron45";
import Pron46 from "./Pron46";
import Pron47 from "./Pron47";
import Pron48 from "./Pron48";
import Pron49 from "./Pron49";
import Pron50 from "./Pron50";
import Pron51 from "./Pron51";
import Pron52 from "./Pron52";
import Pron53 from "./Pron53";
import Pron54 from "./Pron54";
import Pron55 from "./Pron55";
import Pron56 from "./Pron56";
import Pron57 from "./Pron57";
import Pron58 from "./Pron58";
import Pron59 from "./Pron59";
import Pron60 from "./Pron60";
import Pron61 from "./Pron61";
import Pron62 from "./Pron62";
import Pron63 from "./Pron63";
import GrammarLabHome from "../../grammarlab/GrammarLabHome";

// Pronunciation Lab (tile da Home), no visual do Grammar Lab. Curso PR no banco.
export const PRONUNCIATION_STORAGE_KEY = "@curso_progress_pronunciation_A0-A1";
export const PRONUNCIATION_COURSE_NAME = "Pronunciation Lab";

export const pronunciationModuleDefs = [
  {
    id: 0,
    name: "The TH Sounds",
    glyph: "TH",
    level: "A1",
    subtitle: "Os dois sons do TH: /θ/ e /ð/",
    locked: false,
    accent: "#5587C6",
    icon: "check",
  },
  {
    id: 1,
    name: "T and D",
    glyph: "T·D",
    level: "A1",
    subtitle: "T e D limpos, sem “tch” e “dj”",
    locked: false,
    accent: "#5587C6",
    icon: "check",
  },
  {
    id: 2,
    name: "The R Sound",
    glyph: "R",
    level: "A1",
    subtitle: "O R americano em todas as posições",
    locked: false,
    accent: "#5587C6",
    icon: "check",
  },
  {
    id: 3,
    name: "The H Sound",
    glyph: "H",
    level: "A1",
    subtitle: "O H soprado e o H mudo",
    locked: false,
    accent: "#5587C6",
    icon: "check",
  },
  {
    id: 4,
    name: "Long and Short Vowels",
    glyph: "ee",
    level: "A1",
    subtitle: "Vogais longas, curtas, abertas e fechadas",
    locked: false,
    accent: "#5587C6",
    icon: "check",
  },
];

export const pronunciationLevels = [{ code: "A1", name: "Básico" }];

// Aulas sem `screen` aparecem na lista como "Em breve".
export const pronunciationLessons = [
  {
    module: 0,
    id: "1",
    title: "The Voiceless TH /θ/",
    type: "Aula",
    screen: "Pron01",
  },
  {
    module: 0,
    id: "2",
    title: "The Voiced TH /ð/",
    type: "Aula",
    screen: "Pron02",
  },
  {
    module: 0,
    id: "3",
    title: "Both TH Sounds /θ/ + /ð/",
    type: "Aula",
    screen: "Pron03",
  },
  {
    module: 0,
    id: "4",
    title: "TH at the Start",
    type: "Aula",
    screen: "Pron04",
  },
  {
    module: 0,
    id: "5",
    title: "TH in Numbers",
    type: "Aula",
    screen: "Pron05",
  },
  {
    module: 0,
    id: "6",
    title: "This, That, These, Those",
    type: "Aula",
    screen: "Pron06",
  },
  {
    module: 0,
    id: "7",
    title: "They, Them, There, Their",
    type: "Aula",
    screen: "Pron07",
  },
  {
    module: 0,
    id: "8",
    title: "TH or T? (Pairs)",
    type: "Aula",
    screen: "Pron08",
  },
  {
    module: 0,
    id: "9",
    title: "TH or T? (Sentences)",
    type: "Aula",
    screen: "Pron09",
  },
  {
    module: 0,
    id: "10",
    title: "TH or F? (Pairs)",
    type: "Aula",
    screen: "Pron10",
  },
  {
    module: 0,
    id: "11",
    title: "TH or F? (Sentences)",
    type: "Aula",
    screen: "Pron11",
  },
  {
    module: 0,
    id: "12",
    title: "TH in Sentences",
    type: "Aula",
    screen: "Pron12",
  },
  {
    module: 0,
    id: "13",
    title: "TH Speed Round",
    type: "Aula",
    screen: "Pron13",
  },
  {
    module: 0,
    id: "14",
    title: "TH Review Test",
    type: "Aula",
    screen: "Pron14",
  },
  {
    module: 1,
    id: "15",
    title: "Meet the T /t/",
    type: "Aula",
    screen: "Pron15",
  },
  {
    module: 1,
    id: "16",
    title: "T Before I /t/",
    type: "Aula",
    screen: "Pron16",
  },
  {
    module: 1,
    id: "17",
    title: "T Before E /t/",
    type: "Aula",
    screen: "Pron17",
  },
  {
    module: 1,
    id: "18",
    title: "Meet the D /d/",
    type: "Aula",
    screen: "Pron18",
  },
  {
    module: 1,
    id: "19",
    title: "D Before I /d/",
    type: "Aula",
    screen: "Pron19",
  },
  {
    module: 1,
    id: "20",
    title: "D Before E /d/",
    type: "Aula",
    screen: "Pron20",
  },
  {
    module: 1,
    id: "21",
    title: "T at the End /t/",
    type: "Aula",
    screen: "Pron21",
  },
  {
    module: 1,
    id: "22",
    title: "D at the End /d/",
    type: "Aula",
    screen: "Pron22",
  },
  {
    module: 1,
    id: "23",
    title: "T or CH? /t/ x /tʃ/",
    type: "Aula",
    screen: "Pron23",
  },
  {
    module: 1,
    id: "24",
    title: "D or J? /d/ x /dʒ/",
    type: "Aula",
    screen: "Pron24",
  },
  {
    module: 1,
    id: "25",
    title: "T and D in Sentences /t/ + /d/",
    type: "Aula",
    screen: "Pron25",
  },
  {
    module: 1,
    id: "26",
    title: "T and D Review Test /t/ + /d/",
    type: "Aula",
    screen: "Pron26",
  },
  {
    module: 2,
    id: "27",
    title: "Meet the American R /r/",
    type: "Aula",
    screen: "Pron27",
  },
  {
    module: 2,
    id: "28",
    title: "R at the Start /r/",
    type: "Aula",
    screen: "Pron28",
  },
  {
    module: 2,
    id: "29",
    title: "R or H? (Pairs) /r/ x /h/",
    type: "Aula",
    screen: "Pron29",
  },
  {
    module: 2,
    id: "30",
    title: "R or H? (Sentences) /r/ x /h/",
    type: "Aula",
    screen: "Pron30",
  },
  {
    module: 2,
    id: "31",
    title: "TR, DR, BR, GR /r/",
    type: "Aula",
    screen: "Pron31",
  },
  {
    module: 2,
    id: "32",
    title: "PR, CR, FR, THR /r/",
    type: "Aula",
    screen: "Pron32",
  },
  {
    module: 2,
    id: "33",
    title: "R Between Vowels /r/",
    type: "Aula",
    screen: "Pron33",
  },
  {
    module: 2,
    id: "34",
    title: "R at the End /r/",
    type: "Aula",
    screen: "Pron34",
  },
  {
    module: 2,
    id: "35",
    title: "ER, IR, UR /ɝ/",
    type: "Aula",
    screen: "Pron35",
  },
  {
    module: 2,
    id: "36",
    title: "R Speed Round /r/",
    type: "Aula",
    screen: "Pron36",
  },
  {
    module: 2,
    id: "37",
    title: "R Review Test /r/",
    type: "Aula",
    screen: "Pron37",
  },
  {
    module: 3,
    id: "38",
    title: "Meet the H /h/",
    type: "Aula",
    screen: "Pron38",
  },
  {
    module: 3,
    id: "39",
    title: "H at the Start /h/",
    type: "Aula",
    screen: "Pron39",
  },
  {
    module: 3,
    id: "40",
    title: "Silent H",
    type: "Aula",
    screen: "Pron40",
  },
  {
    module: 3,
    id: "41",
    title: "H in Sentences /h/",
    type: "Aula",
    screen: "Pron41",
  },
  {
    module: 3,
    id: "42",
    title: "H Review Test /h/",
    type: "Aula",
    screen: "Pron42",
  },
  {
    module: 4,
    id: "43",
    title: "Ship or Sheep? (Learn) /ɪ/ x /iː/",
    type: "Aula",
    screen: "Pron43",
  },
  {
    module: 4,
    id: "44",
    title: "Ship or Sheep? (Pairs) /ɪ/ x /iː/",
    type: "Aula",
    screen: "Pron44",
  },
  {
    module: 4,
    id: "45",
    title: "Ship or Sheep? (Sentences) /ɪ/ x /iː/",
    type: "Aula",
    screen: "Pron45",
  },
  {
    module: 4,
    id: "46",
    title: "Full or Fool? (Learn) /ʊ/ x /uː/",
    type: "Aula",
    screen: "Pron46",
  },
  {
    module: 4,
    id: "47",
    title: "Full or Fool? (Pairs) /ʊ/ x /uː/",
    type: "Aula",
    screen: "Pron47",
  },
  {
    module: 4,
    id: "48",
    title: "Full or Fool? (Sentences) /ʊ/ x /uː/",
    type: "Aula",
    screen: "Pron48",
  },
  {
    module: 4,
    id: "49",
    title: "Bed or Bad? (Learn) /e/ x /æ/",
    type: "Aula",
    screen: "Pron49",
  },
  {
    module: 4,
    id: "50",
    title: "Bed or Bad? (Pairs) /e/ x /æ/",
    type: "Aula",
    screen: "Pron50",
  },
  {
    module: 4,
    id: "51",
    title: "Bed or Bad? (Sentences) /e/ x /æ/",
    type: "Aula",
    screen: "Pron51",
  },
  {
    module: 4,
    id: "52",
    title: "Cat or Cut? (Learn) /æ/ x /ʌ/",
    type: "Aula",
    screen: "Pron52",
  },
  {
    module: 4,
    id: "53",
    title: "Cat or Cut? (Pairs) /æ/ x /ʌ/",
    type: "Aula",
    screen: "Pron53",
  },
  {
    module: 4,
    id: "54",
    title: "Cat or Cut? (Sentences) /æ/ x /ʌ/",
    type: "Aula",
    screen: "Pron54",
  },
  {
    module: 4,
    id: "55",
    title: "Walk or Work? (Learn) /ɔ/ x /ɝ/",
    type: "Aula",
    screen: "Pron55",
  },
  {
    module: 4,
    id: "56",
    title: "Walk or Work? (Pairs) /ɔ/ x /ɝ/",
    type: "Aula",
    screen: "Pron56",
  },
  {
    module: 4,
    id: "57",
    title: "Walk or Work? (Sentences) /ɔ/ x /ɝ/",
    type: "Aula",
    screen: "Pron57",
  },
  {
    module: 4,
    id: "58",
    title: "Hot or Home? (Learn) /ɑ/ x /oʊ/",
    type: "Aula",
    screen: "Pron58",
  },
  {
    module: 4,
    id: "59",
    title: "Hot or Home? (Pairs) /ɑ/ x /oʊ/",
    type: "Aula",
    screen: "Pron59",
  },
  {
    module: 4,
    id: "60",
    title: "Hot or Home? (Sentences) /ɑ/ x /oʊ/",
    type: "Aula",
    screen: "Pron60",
  },
  {
    module: 4,
    id: "61",
    title: "Mixed Vowels 1",
    type: "Aula",
    screen: "Pron61",
  },
  {
    module: 4,
    id: "62",
    title: "Mixed Vowels 2",
    type: "Aula",
    screen: "Pron62",
  },
  {
    module: 4,
    id: "63",
    title: "Vowels Review Test",
    type: "Aula",
    screen: "Pron63",
  },
];

export const lessonScreens = {
  Pron01,
  Pron02,
  Pron03,
  Pron04,
  Pron05,
  Pron06,
  Pron07,
  Pron08,
  Pron09,
  Pron10,
  Pron11,
  Pron12,
  Pron13,
  Pron14,
  Pron15,
  Pron16,
  Pron17,
  Pron18,
  Pron19,
  Pron20,
  Pron21,
  Pron22,
  Pron23,
  Pron24,
  Pron25,
  Pron26,
  Pron27,
  Pron28,
  Pron29,
  Pron30,
  Pron31,
  Pron32,
  Pron33,
  Pron34,
  Pron35,
  Pron36,
  Pron37,
  Pron38,
  Pron39,
  Pron40,
  Pron41,
  Pron42,
  Pron43,
  Pron44,
  Pron45,
  Pron46,
  Pron47,
  Pron48,
  Pron49,
  Pron50,
  Pron51,
  Pron52,
  Pron53,
  Pron54,
  Pron55,
  Pron56,
  Pron57,
  Pron58,
  Pron59,
  Pron60,
  Pron61,
  Pron62,
  Pron63,
};

export default function PronunciationScreen(props) {
  return (
    <GrammarLabHome
      {...props}
      courseName={PRONUNCIATION_COURSE_NAME}
      kicker="TREINE A PRONÚNCIA"
      showDailyGoals={false}
      storageKey={PRONUNCIATION_STORAGE_KEY}
      moduleDefs={pronunciationModuleDefs}
      lessons={pronunciationLessons}
      levels={pronunciationLevels}
    />
  );
}
