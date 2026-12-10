import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { LONA1 } from "../../../../util/images";

// London (Viagem, Set 3) · Aula 6 — "British Food" (A0-A1).
// Roteiro do chefe (aulas_viagem_LONDON_set03a03.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: O que se come em Londres: o full English breakfast (com feijão no café da manhã!), fish and chips, o meal deal do supermercado (sanduíche + lanche + bebida), o afternoon tea e as palavras que mudam: chips (batata frita) x crisps (batata de saquinho), "a cuppa" e "tap water" grátis.
// Audios das partes em mp3/LON/A0-A1 (Lon06P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/LON/A0-A1 (mapa LONA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "British Food",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "A full English",
          "imageDescription": "Um prato de full English breakfast: ovos fritos, bacon, linguiça, feijão em molho de tomate, cogumelos, tomate grelhado e torrada; Bia olhando o feijão com surpresa",
          "image": LONA1.Lon06P1,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon06P1.mp3"),
          "audioDurationMs": 26720,
          "blocks": [
            {
              "kind": "p",
              "text": "On their first morning, Lucas orders a full_English breakfast: eggs, bacon, sausages, mushrooms, grilled tomato, toast... and beans!"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Bia",
                  "text": "Beans? For breakfast?"
                },
                {
                  "who": "Priya",
                  "text": "Baked_beans, in tomato sauce. They're a bit sweet. Try it!"
                },
                {
                  "who": "Lucas",
                  "text": "It's huge. I don't need lunch today!"
                }
              ]
            },
            {
              "kind": "p",
              "text": "And of course, a cup of tea. When a British person asks \"Fancy_a_cuppa?\", it means \"Do you want a cup of tea?\""
            }
          ],
          "glossary": {
            "full english": "café da manhã inglês completo",
            "baked beans": "feijão em molho de tomate",
            "fancy a cuppa": "quer um chazinho?"
          },
          "dictionary": {
            "on": "em / no / na",
            "their": "deles / delas",
            "first": "primeiro(a)",
            "morning": "manhã",
            "lucas": "Lucas",
            "orders": "pede (no restaurante)",
            "a": "um / uma",
            "full": "cheio(a)",
            "english": "inglês",
            "breakfast": "café da manhã",
            "eggs": "ovos",
            "bacon": "bacon",
            "sausages": "linguiças",
            "mushrooms": "cogumelos",
            "grilled": "grelhado",
            "tomato": "tomate",
            "toast": "torrada",
            "and": "e",
            "beans": "feijão (baked beans = feijão em molho de tomate)",
            "for": "para / por",
            "baked": "assado",
            "in": "em / no / na",
            "sauce": "molho",
            "they're": "eles são / eles estão",
            "bit": "pouco (a bit = um pouco)",
            "sweet": "doce / balinha",
            "try": "tente / tentar",
            "it": "isso / ele / ela",
            "it's": "é / está",
            "huge": "enorme",
            "i": "eu",
            "don't": "não",
            "need": "precisam / precisar",
            "lunch": "almoço",
            "today": "hoje",
            "of": "de",
            "course": "curso (of course = claro)",
            "cup": "xícara / copo",
            "tea": "chá",
            "when": "quando",
            "british": "britânico(s)",
            "person": "pessoa",
            "asks": "pede / pergunta",
            "fancy": "querer (britânico: Fancy a cuppa? = quer um chá?)",
            "cuppa": "xícara de chá (britânico)",
            "means": "significa",
            "do": "(auxiliar de pergunta, sem tradução)",
            "you": "você / vocês",
            "want": "querem / quer",
            "full english": "café da manhã inglês completo",
            "baked beans": "feijão em molho de tomate",
            "fancy a cuppa": "quer um chazinho?"
          }
        },
        {
          "title": "Fish and chips and the meal deal",
          "imageDescription": "Fish and chips embrulhado em papel com limão e ervilhas amassadas; ao lado, uma geladeira de supermercado com sanduíches e a placa MEAL DEAL",
          "image": LONA1.Lon06P2,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon06P2.mp3"),
          "audioDurationMs": 27440,
          "blocks": [
            {
              "kind": "p",
              "text": "For dinner, they try fish and chips: fried fish with thick chips, salt_and_vinegar."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Bia",
                  "text": "Chips? But these are French fries!"
                },
                {
                  "who": "Priya",
                  "text": "Here, fries are chips. And the chips in a bag are crisps!"
                }
              ]
            },
            {
              "kind": "p",
              "text": "For a cheap lunch, Londoners love the supermarket meal_deal: a sandwich, a snack and a drink for one fixed price."
            },
            {
              "kind": "p",
              "text": "At restaurants, water is not always on the table. Ask for \"tap_water, please\". It's free!"
            }
          ],
          "glossary": {
            "tap water": "água da torneira",
            "meal deal": "combo do supermercado",
            "salt and vinegar": "sal e vinagre"
          },
          "dictionary": {
            "for": "para / por",
            "dinner": "jantar",
            "they": "eles / elas",
            "try": "tente / tentar",
            "fish": "peixe",
            "and": "e",
            "chips": "batata frita (britânico)",
            "fried": "frito",
            "with": "com",
            "thick": "grossas",
            "salt": "sal",
            "vinegar": "vinagre",
            "but": "mas",
            "these": "estes / estas",
            "are": "são / estão",
            "french": "francês(a) (French fries = batata frita, americano)",
            "fries": "batatas fritas (americano)",
            "here": "aqui",
            "the": "o / a / os / as",
            "in": "em / no / na",
            "a": "um / uma",
            "bag": "bolsa",
            "crisps": "batata de saquinho (britânico)",
            "cheap": "barato(a)",
            "lunch": "almoço",
            "londoners": "londrinos",
            "love": "amar · na Inglaterra, também: querido(a) (jeito de chamar alguém)",
            "supermarket": "supermercado",
            "meal": "refeição (meal deal = combo)",
            "deal": "acordo / fechado",
            "sandwich": "sanduíche",
            "snack": "lanche / lanchinho",
            "drink": "bebida",
            "one": "um / uma",
            "fixed": "fixo",
            "price": "preço",
            "at": "em / no / na / às",
            "restaurants": "restaurantes",
            "water": "água",
            "is": "é / está",
            "not": "não",
            "always": "sempre",
            "on": "em / no / na",
            "table": "mesa",
            "ask": "peça / perguntar",
            "tap": "encostar (o cartão)",
            "please": "por favor",
            "it's": "é / está",
            "free": "grátis / livre",
            "tap water": "água da torneira",
            "meal deal": "combo do supermercado",
            "salt and vinegar": "sal e vinagre"
          }
        },
        {
          "title": "Afternoon tea",
          "imageDescription": "Uma mesa elegante de afternoon tea com uma torre de três andares: sanduichinhos, scones com creme e geleia e doces pequenos; xícaras de porcelana",
          "image": LONA1.Lon06P3,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon06P3.mp3"),
          "audioDurationMs": 27360,
          "blocks": [
            {
              "kind": "p",
              "text": "For a special_treat, Bia books an afternoon tea: small sandwiches, scones with cream and jam, little cakes and, of course, a pot of tea."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Bia",
                  "text": "Cream first or jam first on the scone?"
                },
                {
                  "who": "Priya",
                  "text": "Careful! People argue about that for hours. In Devon, it's cream first. In Cornwall, it's jam first."
                },
                {
                  "who": "Lucas",
                  "text": "I just want to eat it!"
                }
              ]
            },
            {
              "kind": "p",
              "text": "Afternoon tea can be expensive in hotels. Book in_advance and wear smart_clothes."
            }
          ],
          "glossary": {
            "special treat": "um mimo especial",
            "in advance": "com antecedência",
            "smart clothes": "roupa mais arrumada"
          },
          "dictionary": {
            "for": "para / por",
            "a": "um / uma",
            "special": "especial",
            "treat": "mimo / agrado",
            "bia": "Bia",
            "books": "reserva",
            "an": "um / uma",
            "afternoon": "tarde",
            "tea": "chá",
            "small": "pequeno(a)",
            "sandwiches": "sanduíches",
            "scones": "scones (bolinhos britânicos)",
            "with": "com",
            "cream": "creme",
            "and": "e",
            "jam": "geleia",
            "little": "pequeno(a)",
            "cakes": "bolos",
            "of": "de",
            "course": "curso (of course = claro)",
            "pot": "bule",
            "first": "primeiro(a)",
            "or": "ou",
            "on": "em / no / na",
            "the": "o / a / os / as",
            "scone": "scone (bolinho britânico)",
            "careful": "cuidadoso (be careful = cuidado)",
            "people": "pessoas",
            "argue": "discutem",
            "about": "cerca de / sobre",
            "that": "isso / aquilo / que",
            "hours": "horas",
            "in": "em / no / na",
            "devon": "Devon (região da Inglaterra)",
            "it's": "é / está",
            "cornwall": "Cornualha (região da Inglaterra)",
            "i": "eu",
            "just": "só / apenas",
            "want": "querem / quer",
            "to": "para / a",
            "eat": "comer / coma",
            "it": "isso / ele / ela",
            "can": "pode / podemos / consegue",
            "be": "ser / estar (be careful = tome cuidado)",
            "expensive": "caro(a)",
            "hotels": "hotéis",
            "book": "reservar / livro",
            "advance": "antecedência (in advance = com antecedência)",
            "wear": "usar (roupa / sapato)",
            "smart": "esperto / inteligente",
            "clothes": "roupas",
            "special treat": "um mimo especial",
            "in advance": "com antecedência",
            "smart clothes": "roupa mais arrumada"
          }
        }
      ],
      "questions": [
        {
          "id": "LON06-E01",
          "part": 0,
          "type": "choice",
          "before": "A full English breakfast has eggs, bacon, sausages and ",
          "after": ".",
          "options": [
            "rice",
            "pizza",
            "beans"
          ],
          "correctAnswer": "beans",
          "hint": "A surpresa da Bia.",
          "explanation": "Isso! **Beans** (feijão em molho de tomate).",
          "correction": "É **beans**: baked beans."
        },
        {
          "id": "LON06-E02",
          "part": 0,
          "type": "listen",
          "say": "Fancy a cuppa?",
          "options": [
            "Fancy a cuppa?",
            "Fancy a copper?",
            "Funny cup of?"
          ],
          "correctAnswer": "Fancy a cuppa?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "O convite mais britânico do mundo.",
          "explanation": "Isso! **Fancy a cuppa?** = Quer um chazinho?",
          "correction": "Você ouviu: **Fancy a cuppa?**"
        },
        {
          "id": "LON06-E03",
          "part": 0,
          "type": "choice",
          "before": "\"Fancy a cuppa?\" means \"Do you want a cup of ",
          "after": "?\"",
          "options": [
            "coffee",
            "water",
            "tea"
          ],
          "correctAnswer": "tea",
          "hint": "Cuppa = cup of...",
          "explanation": "Certo! **Tea** (chá).",
          "correction": "É **tea**."
        },
        {
          "id": "LON06-E04",
          "part": 0,
          "type": "build",
          "prompt": "É enorme. Eu não preciso de almoço hoje!",
          "answer": [
            "It's",
            "huge",
            "I",
            "don't",
            "need",
            "lunch",
            "today"
          ],
          "bank": [
            "lunches",
            "lunch",
            "don't",
            "need",
            "today",
            "I",
            "huge",
            "It's",
            "big"
          ],
          "hint": "Enorme = **huge**.",
          "explanation": "Muito bem! **It's huge. I don't need lunch today!**",
          "correction": "A frase certa é **It's huge. I don't need lunch today!**"
        },
        {
          "id": "LON06-E05",
          "part": 0,
          "type": "match",
          "pairs": [
            [
              "sausages",
              "linguiças"
            ],
            [
              "mushrooms",
              "cogumelos"
            ],
            [
              "grilled tomato",
              "tomate grelhado"
            ],
            [
              "toast",
              "torrada"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "O prato do full English.",
          "explanation": "Perfeito!",
          "correction": "sausages = **linguiças** · mushrooms = **cogumelos** · grilled tomato = **tomate grelhado** · toast = **torrada**"
        },
        {
          "id": "LON06-E06",
          "part": 1,
          "type": "choice",
          "before": "In the UK, French fries are called ",
          "after": ".",
          "options": [
            "crisps",
            "chips",
            "fries"
          ],
          "correctAnswer": "chips",
          "hint": "Fish and ___.",
          "explanation": "Isso! Batata frita = **chips**.",
          "correction": "É **chips**. Batata de saquinho = crisps."
        },
        {
          "id": "LON06-E07",
          "part": 1,
          "type": "choice",
          "before": "In the UK, potato chips in a bag are called ",
          "after": ".",
          "options": [
            "crisps",
            "chips",
            "snacks"
          ],
          "correctAnswer": "crisps",
          "hint": "A Priya explica.",
          "explanation": "Certo! **Crisps** = batata de saquinho.",
          "correction": "É **crisps**."
        },
        {
          "id": "LON06-E08",
          "part": 1,
          "type": "type",
          "before": "At restaurants, ask for \"tap ",
          "after": ", please\". It's free!",
          "answer": "water",
          "hint": "Água da torneira = tap ___.",
          "explanation": "Isso! **Tap water** é grátis.",
          "correction": "A resposta é **water**."
        },
        {
          "id": "LON06-E09",
          "part": 1,
          "type": "listen",
          "say": "A sandwich, a snack and a drink.",
          "options": [
            "A sandwich, a snake and a drink.",
            "A sandwich, a snack and a drink.",
            "A sandwich, a snack and a dream."
          ],
          "correctAnswer": "A sandwich, a snack and a drink.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "O meal deal do supermercado.",
          "explanation": "Isso! Esse é o meal deal.",
          "correction": "Você ouviu: **A sandwich, a snack and a drink.**"
        },
        {
          "id": "LON06-E10",
          "part": 2,
          "type": "choice",
          "before": "Scones come with cream and ",
          "after": ".",
          "options": [
            "beans",
            "vinegar",
            "jam"
          ],
          "correctAnswer": "jam",
          "hint": "Geleia = ___.",
          "explanation": "Isso! **Jam** = geleia.",
          "correction": "É **jam**."
        },
        {
          "id": "LON06-E11",
          "part": 2,
          "type": "choice",
          "before": "In Devon, it's cream first. In Cornwall, it's ",
          "after": " first.",
          "options": [
            "jam",
            "tea",
            "cake"
          ],
          "correctAnswer": "jam",
          "hint": "A grande briga britânica.",
          "explanation": "Certo! Na Cornualha, **jam** primeiro.",
          "correction": "É **jam**."
        },
        {
          "id": "LON06-E12",
          "part": 2,
          "type": "type",
          "before": "Afternoon tea can be expensive. Book in ",
          "after": ".",
          "answer": "advance",
          "hint": "Com antecedência = in ___.",
          "explanation": "Isso! **In advance** = com antecedência.",
          "correction": "A resposta é **advance**."
        },
        {
          "id": "LON06-E13",
          "part": 2,
          "type": "build",
          "prompt": "Eu só quero comer!",
          "answer": [
            "I",
            "just",
            "want",
            "to",
            "eat",
            "it"
          ],
          "bank": [
            "just",
            "eat",
            "wants",
            "eating",
            "to",
            "it",
            "I",
            "want"
          ],
          "hint": "Só = **just**.",
          "explanation": "Muito bem! **I just want to eat it!**",
          "correction": "A frase certa é **I just want to eat it!**"
        },
        {
          "id": "LON06-E14",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "chips",
              "batata frita"
            ],
            [
              "crisps",
              "batata de saquinho"
            ],
            [
              "cuppa",
              "xícara de chá"
            ],
            [
              "tap water",
              "água da torneira"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Bom apetite à britânica.",
          "correction": "chips = **batata frita** · crisps = **batata de saquinho** · cuppa = **xícara de chá** · tap water = **água da torneira**"
        }
      ]
    }
  },
  {
    "key": "lesson-finish",
    "type": "finish"
  }
];

export default createLessonScreen(LESSON_SLIDES, {
  storageKey: TRAVEL_STORAGE_KEY,
  // Volta para as aulas do Modulo 1 de London.
  nextRouteName: "LondonClasses",
  nextRouteParams: { topicNum: "01" },
  screenName: "TravelLessonScreen",
});
