import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { NYCA1 } from "../../../../util/images";

// New York (Viagem, Set 2) · Aula 1 — "Landing: From JFK to Manhattan" (A0-A1).
// Roteiro do chefe (aulas_viagem_NEW YORK2.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: Lucas e Bia chegam ao aeroporto JFK e escolhem como ir até Manhattan: AirTrain + metrô, trem LIRR, táxi amarelo (tarifa fixa de US$ 70 + extras) ou Uber. Pagam encostando o cartão ou o celular (não existe mais MetroCard).
// Audios das partes em mp3/NYC/A0-A1 (Nyc01P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/NYC/A0-A1 (mapa NYCA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Landing: From JFK to Manhattan",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "Welcome to JFK",
          "imageDescription": "Lucas e Bia saindo da imigração no aeroporto JFK com as malas, olhando uma placa grande com as opções para chegar a Manhattan",
          "image": NYCA1.Nyc01P1,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc01P1.mp3"),
          "audioDurationMs": 40800,
          "blocks": [
            {
              "kind": "p",
              "text": "Lucas and Bia land at JFK Airport at four in the afternoon. They are tired, but they are very happy. It's their first day in New York!"
            },
            {
              "kind": "p",
              "text": "They walk out of immigration with their bags. Bia looks at a big sign on the wall."
            },
            {
              "kind": "ad",
              "badge": "JFK",
              "title": "GETTING TO MANHATTAN",
              "text": "AirTrain + subway – $11.75 – about 1 hour\nAirTrain + LIRR train – $14 to $16 – about 45 minutes\nYellow taxi – $70 flat_fare + tolls, fees and tip\nUber / Lyft – the price changes"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "A taxi is easy, but it's expensive."
                },
                {
                  "who": "Bia",
                  "text": "The AirTrain is cheap. Let's take the train!"
                }
              ]
            }
          ],
          "glossary": {
            "flat fare": "tarifa fixa (preço fechado)"
          },
          "dictionary": {
            "lucas": "Lucas",
            "and": "e",
            "bia": "Bia",
            "land": "pousam / chegam (de avião)",
            "at": "em / no / na / às",
            "jfk": "JFK (aeroporto)",
            "airport": "aeroporto",
            "four": "quatro",
            "in": "em / no / na",
            "the": "o / a / os / as",
            "afternoon": "tarde",
            "they": "eles / elas",
            "are": "são / estão",
            "tired": "cansado(s)",
            "but": "mas",
            "very": "muito",
            "happy": "feliz / felizes",
            "it's": "é / está",
            "their": "deles / delas",
            "first": "primeiro(a)",
            "day": "dia",
            "new": "novo(a)",
            "york": "York (New York)",
            "walk": "andar / caminhar",
            "out": "fora (walk out = sair)",
            "of": "de",
            "immigration": "imigração",
            "with": "com",
            "bags": "malas / bolsas",
            "looks": "olha",
            "a": "um / uma",
            "big": "grande",
            "sign": "placa / cartaz",
            "on": "em / no / na",
            "wall": "parede",
            "getting": "indo / chegando",
            "to": "para / a",
            "manhattan": "Manhattan",
            "airtrain": "AirTrain (trem do aeroporto)",
            "subway": "metrô",
            "11.75": "US$ 11,75",
            "about": "cerca de / sobre",
            "1": "1",
            "hour": "hora",
            "lirr": "LIRR (trem de Long Island)",
            "train": "trem",
            "14": "US$ 14",
            "16": "US$ 16",
            "45": "45",
            "minutes": "minutos",
            "yellow": "amarelo(s)",
            "taxi": "táxi",
            "70": "US$ 70",
            "flat": "fixo(a)",
            "fare": "tarifa / passagem",
            "tolls": "pedágios",
            "fees": "taxas",
            "tip": "gorjeta",
            "uber": "Uber",
            "lyft": "Lyft (app de corrida)",
            "price": "preço",
            "changes": "muda",
            "is": "é / está",
            "easy": "fácil",
            "expensive": "caro(a)",
            "cheap": "barato(a)",
            "let's": "vamos",
            "take": "pegar / tomar",
            "flat fare": "tarifa fixa (preço fechado)"
          }
        },
        {
          "title": "The AirTrain",
          "imageDescription": "Um trem pequeno e moderno (AirTrain) dentro do aeroporto JFK; Lucas conversa com uma funcionária do aeroporto perto das catracas",
          "image": NYCA1.Nyc01P2,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc01P2.mp3"),
          "audioDurationMs": 32080,
          "blocks": [
            {
              "kind": "p",
              "text": "The AirTrain is a small train. It goes around the airport, and it's free between the terminals. You pay $8.75 when you get_off at Jamaica station."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "Excuse me, how do we pay?"
                },
                {
                  "who": "Airport worker",
                  "text": "Just tap your card or your phone at the gate. No tickets, no MetroCard."
                },
                {
                  "who": "Bia",
                  "text": "Can we use a Brazilian card?"
                },
                {
                  "who": "Airport worker",
                  "text": "Sure, if it's contactless. Then take the E train to Manhattan."
                }
              ]
            },
            {
              "kind": "p",
              "text": "At Jamaica, they tap their phones again for the subway: $3.00 each. The trip from the airport costs $11.75 for each person."
            }
          ],
          "glossary": {
            "get off": "descer (do trem, do ônibus)"
          },
          "dictionary": {
            "the": "o / a / os / as",
            "airtrain": "AirTrain (trem do aeroporto)",
            "is": "é / está",
            "a": "um / uma",
            "small": "pequeno(a)",
            "train": "trem",
            "it": "isso / ele / ela",
            "goes": "vai",
            "around": "ao redor de / por",
            "airport": "aeroporto",
            "and": "e",
            "it's": "é / está",
            "free": "grátis / livre",
            "between": "entre",
            "terminals": "terminais",
            "you": "você / vocês",
            "pay": "pagar",
            "8.75": "US$ 8,75",
            "when": "quando",
            "get": "pegar / conseguir / chegar",
            "off": "fora (get off = descer)",
            "at": "em / no / na / às",
            "jamaica": "Jamaica (estação no Queens)",
            "station": "estação",
            "excuse": "com licença (excuse me)",
            "me": "me / mim",
            "how": "como",
            "do": "(auxiliar de pergunta, sem tradução)",
            "we": "nós / a gente",
            "just": "só / apenas",
            "tap": "encostar (o cartão)",
            "your": "seu / sua / de vocês",
            "card": "cartão",
            "or": "ou",
            "phone": "celular / telefone",
            "gate": "catraca / portão",
            "no": "não / nenhum",
            "tickets": "bilhetes / ingressos",
            "metrocard": "MetroCard (cartão antigo do metrô)",
            "can": "pode / podemos / consegue",
            "use": "usar",
            "brazilian": "brasileiro(a)",
            "sure": "claro",
            "if": "se",
            "contactless": "por aproximação",
            "then": "depois / então",
            "take": "pegar / tomar",
            "e": "E (linha do metrô)",
            "to": "para / a",
            "manhattan": "Manhattan",
            "they": "eles / elas",
            "their": "deles / delas",
            "phones": "celulares",
            "again": "de novo",
            "for": "para / por",
            "subway": "metrô",
            "3.00": "US$ 3,00",
            "each": "cada (um)",
            "trip": "viagem",
            "from": "de / desde",
            "costs": "custa",
            "11.75": "US$ 11,75",
            "person": "pessoa",
            "get off": "descer (do trem, do ônibus)"
          }
        },
        {
          "title": "Hello, Manhattan!",
          "imageDescription": "Lucas e Bia saindo de uma estação de metrô em Midtown Manhattan, olhando para cima: prédios altos, táxis amarelos e muita gente",
          "image": NYCA1.Nyc01P3,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc01P3.mp3"),
          "audioDurationMs": 31680,
          "blocks": [
            {
              "kind": "p",
              "text": "After fifty minutes, they get_off the train in Midtown Manhattan. They go up the stairs and... wow! Tall buildings, yellow taxis, people and noise everywhere."
            },
            {
              "kind": "p",
              "text": "Lucas calls Tony, an old friend of Bia's family. Tony lives in Brooklyn."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Tony",
                  "text": "Hey! You made_it! Where are you?"
                },
                {
                  "who": "Lucas",
                  "text": "We're on 42nd Street. We took the train from the airport."
                },
                {
                  "who": "Tony",
                  "text": "The train? Smart! A cab from JFK is seventy bucks, plus the tip. Welcome to New York, kid!"
                }
              ]
            },
            {
              "kind": "p",
              "text": "Bia smiles. \"Lucas, we are in New York!\""
            }
          ],
          "glossary": {
            "get off": "descer (do trem, do ônibus)",
            "made it": "conseguiu (chegar)"
          },
          "dictionary": {
            "after": "depois de",
            "fifty": "cinquenta",
            "minutes": "minutos",
            "they": "eles / elas",
            "get": "pegar / conseguir / chegar",
            "off": "fora (get off = descer)",
            "the": "o / a / os / as",
            "train": "trem",
            "in": "em / no / na",
            "midtown": "Midtown (centro de Manhattan)",
            "manhattan": "Manhattan",
            "go": "ir / vão",
            "up": "para cima (go up = subir)",
            "stairs": "escada",
            "and": "e",
            "wow": "uau",
            "tall": "alto(s)",
            "buildings": "prédios",
            "yellow": "amarelo(s)",
            "taxis": "táxis",
            "people": "pessoas",
            "noise": "barulho",
            "everywhere": "em todo lugar",
            "lucas": "Lucas",
            "calls": "liga para",
            "tony": "Tony",
            "an": "um / uma",
            "old": "velho / antigo",
            "friend": "amigo(a)",
            "of": "de",
            "bia's": "da Bia",
            "family": "família",
            "lives": "mora",
            "brooklyn": "Brooklyn (bairro de NY)",
            "hey": "ei / oi",
            "you": "você / vocês",
            "made": "fez / conseguiu",
            "it": "isso / ele / ela",
            "where": "onde",
            "are": "são / estão",
            "we're": "nós estamos",
            "on": "em / no / na",
            "42nd": "42ª / 42º",
            "street": "rua",
            "we": "nós / a gente",
            "took": "pegamos / pegou",
            "from": "de / desde",
            "airport": "aeroporto",
            "smart": "esperto / inteligente",
            "a": "um / uma",
            "cab": "táxi",
            "jfk": "JFK (aeroporto)",
            "is": "é / está",
            "seventy": "setenta",
            "bucks": "dólares (gíria)",
            "plus": "mais",
            "tip": "gorjeta",
            "welcome": "bem-vindo(s)",
            "to": "para / a",
            "new": "novo(a)",
            "york": "York (New York)",
            "kid": "garoto (jeito carinhoso)",
            "bia": "Bia",
            "smiles": "sorri",
            "get off": "descer (do trem, do ônibus)",
            "made it": "conseguiu (chegar)"
          }
        }
      ],
      "questions": [
        {
          "id": "NYC01-E01",
          "part": 0,
          "type": "choice",
          "before": "Lucas and Bia land at ",
          "after": " Airport at four in the afternoon.",
          "options": [
            "LaGuardia",
            "Newark",
            "JFK"
          ],
          "correctAnswer": "JFK",
          "hint": "Volte ao começo da história: em qual aeroporto eles chegam?",
          "explanation": "Isso! Eles chegam ao **JFK**, o maior aeroporto de Nova York.",
          "correction": "A resposta é **JFK**. LaGuardia e Newark são os outros aeroportos da cidade."
        },
        {
          "id": "NYC01-E02",
          "part": 0,
          "type": "choice",
          "before": "A yellow taxi from JFK to Manhattan has a $70 ",
          "after": ".",
          "options": [
            "flat fare",
            "tip",
            "toll"
          ],
          "correctAnswer": "flat fare",
          "hint": "Preço fechado, que não muda com o taxímetro.",
          "explanation": "Certo! **Flat fare** é a tarifa fixa: US$ 70, sem contar pedágios, taxas e gorjeta.",
          "correction": "É **flat fare** (tarifa fixa). Tip é gorjeta e toll é pedágio."
        },
        {
          "id": "NYC01-E03",
          "part": 0,
          "type": "match",
          "pairs": [
            [
              "flat fare",
              "tarifa fixa"
            ],
            [
              "tip",
              "gorjeta"
            ],
            [
              "tolls",
              "pedágios"
            ],
            [
              "bags",
              "malas"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Olhe a placa do aeroporto: o táxi tem **flat fare + tolls, fees and tip**.",
          "explanation": "Perfeito! Essas palavras aparecem em todo táxi de NY.",
          "correction": "flat fare = **tarifa fixa** · tip = **gorjeta** · tolls = **pedágios** · bags = **malas**"
        },
        {
          "id": "NYC01-E04",
          "part": 0,
          "type": "listen",
          "say": "Let's take the train!",
          "options": [
            "Let's take a taxi!",
            "Let's take the train!",
            "Let's take the plane!"
          ],
          "correctAnswer": "Let's take the train!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "Bia prefere o mais barato.",
          "explanation": "Isso! **Let's take the train!** = Vamos pegar o trem!",
          "correction": "Você ouviu: **Let's take the train!** (Vamos pegar o trem!)"
        },
        {
          "id": "NYC01-E05",
          "part": 0,
          "type": "build",
          "prompt": "Um táxi é caro.",
          "answer": [
            "A",
            "taxi",
            "is",
            "expensive"
          ],
          "bank": [
            "the",
            "is",
            "are",
            "taxi",
            "an",
            "cheap",
            "A",
            "expensive"
          ],
          "hint": "Táxi = **taxi** · caro = **expensive**.",
          "explanation": "Muito bem! **A taxi is expensive.**",
          "correction": "A frase certa é **A taxi is expensive.** (caro = expensive; barato = cheap)"
        },
        {
          "id": "NYC01-E06",
          "part": 1,
          "type": "choice",
          "before": "The AirTrain is ",
          "after": " between the terminals.",
          "options": [
            "$8.75",
            "free",
            "$3.00"
          ],
          "correctAnswer": "free",
          "hint": "Dentro do aeroporto, entre um terminal e outro, você não paga.",
          "explanation": "Exato! Entre os terminais o AirTrain é **free** (grátis).",
          "correction": "É **free**. Os US$ 8,75 você paga só quando desce na estação Jamaica (ou Howard Beach)."
        },
        {
          "id": "NYC01-E07",
          "part": 1,
          "type": "type",
          "before": "You pay $8.75 when you get ",
          "after": " at Jamaica station.",
          "answer": "off",
          "hint": "Get ___ = descer do trem. É o contrário de get on (subir).",
          "explanation": "Isso! **Get off** = descer do trem.",
          "correction": "A resposta é **off**: get off = descer do trem ou do ônibus."
        },
        {
          "id": "NYC01-E08",
          "part": 1,
          "type": "choice",
          "before": "To pay, just ",
          "after": " your card or your phone at the gate.",
          "options": [
            "buy",
            "show",
            "tap"
          ],
          "correctAnswer": "tap",
          "hint": "Em NY você encosta o cartão por aproximação ou o celular na catraca.",
          "explanation": "Certo! **Tap** = encostar. Não existe mais bilhete nem MetroCard.",
          "correction": "É **tap** (encostar o cartão ou o celular). Desde 2026 o MetroCard não é mais vendido."
        },
        {
          "id": "NYC01-E09",
          "part": 1,
          "type": "listen",
          "say": "Can we use a Brazilian card?",
          "options": [
            "Can we buy a Brazilian card?",
            "Can we use a Brazilian card?",
            "Can I use a Brazilian car?"
          ],
          "correctAnswer": "Can we use a Brazilian card?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A Bia quer saber se o cartão do Brasil funciona.",
          "explanation": "Isso! **Can we use a Brazilian card?** = Podemos usar um cartão brasileiro?",
          "correction": "Você ouviu: **Can we use a Brazilian card?** Funciona, se o cartão for por aproximação (contactless)."
        },
        {
          "id": "NYC01-E10",
          "part": 1,
          "type": "build",
          "prompt": "Pegue o trem E para Manhattan.",
          "answer": [
            "Take",
            "the",
            "E",
            "train",
            "to",
            "Manhattan"
          ],
          "bank": [
            "E",
            "Manhattan",
            "train",
            "the",
            "in",
            "Take",
            "bus",
            "to",
            "a"
          ],
          "hint": "Pegar (o trem) = **take**. Para = **to**.",
          "explanation": "Muito bem! **Take the E train to Manhattan.**",
          "correction": "A frase certa é **Take the E train to Manhattan.**"
        },
        {
          "id": "NYC01-E11",
          "part": 2,
          "type": "choice",
          "before": "In New York, \"bucks\" means ",
          "after": ".",
          "options": [
            "dollars",
            "friends",
            "taxis"
          ],
          "correctAnswer": "dollars",
          "hint": "O Tony diz que o táxi custa \"seventy bucks\".",
          "explanation": "Exato! **Bucks** = dólares, bem informal. Seventy bucks = 70 dólares.",
          "correction": "É **dollars**. Bucks é a gíria para dólares: seventy bucks = US$ 70."
        },
        {
          "id": "NYC01-E12",
          "part": 2,
          "type": "type",
          "before": "Hey! You made ",
          "after": "! Where are you?",
          "answer": "it",
          "hint": "You made ___! = Vocês conseguiram (chegar)!",
          "explanation": "Isso! **You made it!** = Vocês conseguiram! Bem-vindos!",
          "correction": "A resposta é **it**: You made it! = Vocês conseguiram (chegar)!"
        },
        {
          "id": "NYC01-E13",
          "part": 2,
          "type": "listen",
          "say": "We're on 42nd Street.",
          "options": [
            "We're on 24th Street.",
            "We're on 42nd Street.",
            "We're on 42nd Avenue."
          ],
          "correctAnswer": "We're on 42nd Street.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "Preste atenção no número e em Street ou Avenue.",
          "explanation": "Isso! **42nd Street** (forty-second Street), perto da Times Square.",
          "correction": "Você ouviu: **We're on 42nd Street.** (forty-second)"
        },
        {
          "id": "NYC01-E14",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "get off",
              "descer"
            ],
            [
              "tap",
              "encostar (o cartão)"
            ],
            [
              "made it",
              "conseguiu chegar"
            ],
            [
              "bucks",
              "dólares (gíria)"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "São palavras das três partes da aula.",
          "explanation": "Perfeito! Você já sabe chegar a Manhattan.",
          "correction": "get off = **descer** · tap = **encostar (o cartão)** · made it = **conseguiu chegar** · bucks = **dólares (gíria)**"
        },
        {
          "id": "NYC01-E15",
          "part": 2,
          "review": true,
          "type": "choice",
          "before": "The cheapest way from JFK to Manhattan is the AirTrain + ",
          "after": ".",
          "options": [
            "yellow taxi",
            "subway",
            "Uber"
          ],
          "correctAnswer": "subway",
          "hint": "Olhe a placa da parte 1: qual opção custa US$ 11,75?",
          "explanation": "Certo! **AirTrain + subway**: US$ 11,75 por pessoa.",
          "correction": "É **subway** (metrô): AirTrain US$ 8,75 + metrô US$ 3,00 = US$ 11,75."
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
  // Volta para as aulas do Modulo 1 de New York.
  nextRouteName: "NewYorkClasses",
  nextRouteParams: { topicNum: "01" },
  screenName: "TravelLessonScreen",
});
