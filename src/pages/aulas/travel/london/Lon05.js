import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { LONA1 } from "../../../../util/images";

// London (Viagem, Set 3) · Aula 5 — "The Pub" (A0-A1).
// Roteiro do chefe (aulas_viagem_LONDON_set03a03.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: Como funciona o pub: não tem garçom (você pede e paga no balcão), pint e half pint, "rounds" (cada um paga uma rodada), "Cheers!", documento para quem parece ter menos de 25 (Challenge 25; idade mínima 18), o sino de "last orders" e o Sunday roast no pub.
// Audios das partes em mp3/LON/A0-A1 (Lon05P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/LON/A0-A1 (mapa LONA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "The Pub",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "Order at the bar",
          "imageDescription": "Interior de um pub londrino tradicional, madeira escura, torneiras de chope no balcão; Lucas esperando numa mesa e Priya rindo e apontando para o balcão",
          "image": LONA1.Lon05P1,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon05P1.mp3"),
          "audioDurationMs": 31920,
          "blocks": [
            {
              "kind": "p",
              "text": "Priya takes Lucas and Bia to a traditional pub. They sit at a table and wait... and wait."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Priya",
                  "text": "What are you waiting for? There's no table_service. You order at the bar!"
                },
                {
                  "who": "Lucas",
                  "text": "Oh! So I go to the bar, order and pay there?"
                },
                {
                  "who": "Priya",
                  "text": "Exactly. And don't wave money or shout. Just stand there, and the bartender will see you."
                }
              ]
            },
            {
              "kind": "p",
              "text": "Beer comes in a pint, about 568 ml, or a half_pint. Lucas asks for \"a pint_of_lager, please\". Bia wants a cider."
            }
          ],
          "glossary": {
            "table service": "serviço de mesa (garçom)",
            "half pint": "meio pint",
            "pint of lager": "um pint de cerveja clara"
          },
          "dictionary": {
            "priya": "Priya",
            "takes": "leva",
            "lucas": "Lucas",
            "and": "e",
            "bia": "Bia",
            "to": "para / a",
            "a": "um / uma",
            "traditional": "tradicional",
            "pub": "pub (bar britânico)",
            "they": "eles / elas",
            "sit": "sentar",
            "at": "em / no / na / às",
            "table": "mesa",
            "wait": "esperam / esperar",
            "what": "o que / qual",
            "are": "são / estão",
            "you": "você / vocês",
            "waiting": "esperando",
            "for": "para / por",
            "there's": "tem / há",
            "no": "não / nenhum",
            "service": "culto / serviço",
            "order": "pedido",
            "the": "o / a / os / as",
            "bar": "balcão / bar",
            "oh": "ah / oh",
            "so": "então / tão",
            "i": "eu",
            "go": "ir / vão",
            "pay": "pagar",
            "there": "lá / ali",
            "exactly": "exatamente",
            "don't": "não",
            "wave": "onda",
            "money": "dinheiro",
            "or": "ou",
            "shout": "gritar",
            "just": "só / apenas",
            "stand": "fique / ficar (em pé)",
            "bartender": "barman / bartender",
            "will": "vai / vão",
            "see": "ver",
            "beer": "cerveja",
            "comes": "vem / chega",
            "in": "em / no / na",
            "pint": "pint (copo de 568 ml)",
            "about": "cerca de / sobre",
            "568": "568",
            "ml": "ml (mililitros)",
            "half": "metade",
            "asks": "pede / pergunta",
            "of": "de",
            "lager": "cerveja clara (lager)",
            "please": "por favor",
            "wants": "quer",
            "cider": "sidra",
            "table service": "serviço de mesa (garçom)",
            "half pint": "meio pint",
            "pint of lager": "um pint de cerveja clara"
          }
        },
        {
          "title": "Rounds",
          "imageDescription": "Grupo de amigos num pub brindando com copos de cerveja, Priya voltando do balcão com uma bandeja",
          "image": LONA1.Lon05P2,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon05P2.mp3"),
          "audioDurationMs": 22080,
          "blocks": [
            {
              "kind": "p",
              "text": "In British pubs, friends buy drinks in rounds. One person buys drinks for everybody. Then the next person buys the next round."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Priya",
                  "text": "It's my_round. What_are_you_having?"
                },
                {
                  "who": "Bia",
                  "text": "Another cider, please. Next round is on_me!"
                },
                {
                  "who": "Priya",
                  "text": "Deal. Cheers!"
                }
              ]
            },
            {
              "kind": "p",
              "text": "\"Cheers\" is what people say when they drink together. But in the UK, \"cheers\" also means \"thanks\" and \"bye\"!"
            }
          ],
          "glossary": {
            "what are you having": "o que você vai beber?",
            "on me": "por minha conta",
            "my round": "minha rodada"
          },
          "dictionary": {
            "in": "em / no / na",
            "british": "britânico(s)",
            "pubs": "pubs",
            "friends": "amigos",
            "buy": "comprar",
            "drinks": "bebidas",
            "rounds": "rodadas",
            "one": "um / uma",
            "person": "pessoa",
            "buys": "compra",
            "for": "para / por",
            "everybody": "todo mundo",
            "then": "depois / então",
            "the": "o / a / os / as",
            "next": "próximo(a)",
            "round": "redondo(a)",
            "it's": "é / está",
            "my": "meu / minha",
            "what": "o que / qual",
            "are": "são / estão",
            "you": "você / vocês",
            "having": "tomando / comendo (What are you having? = o que você vai pedir?)",
            "another": "outro(a)",
            "cider": "sidra",
            "please": "por favor",
            "is": "é / está",
            "on": "em / no / na",
            "me": "me / mim",
            "deal": "acordo / fechado",
            "cheers": "torce / grita",
            "people": "pessoas",
            "say": "dizer / diga",
            "when": "quando",
            "they": "eles / elas",
            "drink": "bebida",
            "together": "juntos / juntas",
            "but": "mas",
            "uk": "Reino Unido (UK)",
            "also": "também",
            "means": "significa",
            "thanks": "valeu / obrigado",
            "and": "e",
            "bye": "tchau",
            "what are you having": "o que você vai beber?",
            "on me": "por minha conta",
            "my round": "minha rodada"
          }
        },
        {
          "title": "ID and last orders",
          "imageDescription": "O barman de um pub tocando um sino de latão pendurado atrás do balcão; um cartaz 'Challenge 25' na parede",
          "image": LONA1.Lon05P3,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon05P3.mp3"),
          "audioDurationMs": 29280,
          "blocks": [
            {
              "kind": "p",
              "text": "In the UK, you must be 18 to buy alcohol. Many pubs follow \"Challenge 25\": if you look younger than 25, they ask for ID. Bring your passport or a photo of it, just_in_case."
            },
            {
              "kind": "p",
              "text": "Near closing time, the bartender rings a bell and shouts: \"Last_orders!\" That's your last chance to buy a drink."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Bartender",
                  "text": "Last_orders, please!"
                },
                {
                  "who": "Lucas",
                  "text": "Already? It's only eleven!"
                },
                {
                  "who": "Priya",
                  "text": "Welcome to England. Come back on Sunday for a Sunday_roast. Pubs do the best ones!"
                }
              ]
            }
          ],
          "glossary": {
            "last orders": "últimos pedidos",
            "just in case": "só por garantia",
            "sunday roast": "assado de domingo"
          },
          "dictionary": {
            "in": "em / no / na",
            "the": "o / a / os / as",
            "uk": "Reino Unido (UK)",
            "you": "você / vocês",
            "must": "deve / precisa",
            "be": "ser / estar (be careful = tome cuidado)",
            "18": "18",
            "to": "para / a",
            "buy": "comprar",
            "alcohol": "bebida alcoólica",
            "many": "muitos(as)",
            "pubs": "pubs",
            "follow": "seguem",
            "challenge": "desafio (Challenge 25 = regra de pedir documento)",
            "25": "25",
            "if": "se",
            "look": "olhe / olhar",
            "younger": "mais novo",
            "than": "do que",
            "they": "eles / elas",
            "ask": "peça / perguntar",
            "for": "para / por",
            "ID": "documento (ID)",
            "bring": "traga / trazer",
            "your": "seu / sua / de vocês",
            "passport": "passaporte",
            "or": "ou",
            "a": "um / uma",
            "photo": "foto",
            "of": "de",
            "it": "isso / ele / ela",
            "just": "só / apenas",
            "case": "caso (just in case = por garantia)",
            "near": "perto (de)",
            "closing": "fechando",
            "time": "vez / tempo / hora",
            "bartender": "barman / bartender",
            "rings": "toca (o sino)",
            "bell": "sino",
            "and": "e",
            "shouts": "grita",
            "last": "último(a)",
            "orders": "pede (no restaurante)",
            "that's": "isso é",
            "chance": "chance",
            "drink": "bebida",
            "please": "por favor",
            "already": "já",
            "it's": "é / está",
            "only": "só / apenas",
            "eleven": "onze",
            "welcome": "bem-vindo(s)",
            "england": "Inglaterra",
            "come": "vir (come on = anda logo)",
            "back": "de volta",
            "on": "em / no / na",
            "sunday": "domingo",
            "roast": "assado (Sunday roast)",
            "do": "(auxiliar de pergunta, sem tradução)",
            "best": "melhor",
            "ones": "(os) que / uns",
            "last orders": "últimos pedidos",
            "just in case": "só por garantia",
            "sunday roast": "assado de domingo"
          }
        }
      ],
      "questions": [
        {
          "id": "LON05-E01",
          "part": 0,
          "type": "choice",
          "before": "In a British pub, there's no table service. You order at the ",
          "after": ".",
          "options": [
            "bar",
            "table",
            "door"
          ],
          "correctAnswer": "bar",
          "hint": "Não tem garçom.",
          "explanation": "Isso! No **bar** (balcão).",
          "correction": "É **bar**: pede e paga no balcão."
        },
        {
          "id": "LON05-E02",
          "part": 0,
          "type": "listen",
          "say": "What are you waiting for?",
          "options": [
            "What are you looking for?",
            "What are you waiting for?",
            "Who are you waiting for?"
          ],
          "correctAnswer": "What are you waiting for?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A Priya ri do Lucas.",
          "explanation": "Isso! **What are you waiting for?** = Tá esperando o quê?",
          "correction": "Você ouviu: **What are you waiting for?**"
        },
        {
          "id": "LON05-E03",
          "part": 0,
          "type": "choice",
          "before": "At the bar, don't wave money or ",
          "after": ".",
          "options": [
            "shout",
            "smile",
            "pay"
          ],
          "correctAnswer": "shout",
          "hint": "Só espere: o barman vai te ver.",
          "explanation": "Certo! Não **shout** (grite).",
          "correction": "É **shout**: não grite nem balance dinheiro."
        },
        {
          "id": "LON05-E04",
          "part": 0,
          "type": "build",
          "prompt": "Um pint de cerveja clara, por favor.",
          "answer": [
            "A",
            "pint",
            "of",
            "lager",
            "please"
          ],
          "bank": [
            "pint",
            "lager",
            "please",
            "an",
            "beer",
            "A",
            "of"
          ],
          "hint": "Lager = cerveja clara.",
          "explanation": "Muito bem! **A pint of lager, please.**",
          "correction": "A frase certa é **A pint of lager, please.**"
        },
        {
          "id": "LON05-E05",
          "part": 0,
          "type": "type",
          "before": "Beer comes in a pint or a ",
          "after": " pint.",
          "answer": "half",
          "hint": "Metade = ___.",
          "explanation": "Isso! **Half pint** = meio pint.",
          "correction": "A resposta é **half**."
        },
        {
          "id": "LON05-E06",
          "part": 1,
          "type": "choice",
          "before": "In the UK, friends buy drinks in ",
          "after": ".",
          "options": [
            "boxes",
            "bills",
            "rounds"
          ],
          "correctAnswer": "rounds",
          "hint": "Cada um paga uma vez para todos.",
          "explanation": "Isso! **Rounds** = rodadas.",
          "correction": "É **rounds** (rodadas)."
        },
        {
          "id": "LON05-E07",
          "part": 1,
          "type": "listen",
          "say": "It's my round. What are you having?",
          "options": [
            "It's my round. What are you having?",
            "It's my round. What are you doing?",
            "It's my turn. What are you having?"
          ],
          "correctAnswer": "It's my round. What are you having?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A Priya vai pagar a rodada.",
          "explanation": "Isso! **What are you having?** = O que você vai beber?",
          "correction": "Você ouviu: **It's my round. What are you having?**"
        },
        {
          "id": "LON05-E08",
          "part": 1,
          "type": "type",
          "before": "Next round is ",
          "after": " me!",
          "answer": "on",
          "hint": "Por minha conta = ___ me.",
          "explanation": "Certo! **On me** = por minha conta.",
          "correction": "A resposta é **on**: the next round is on me."
        },
        {
          "id": "LON05-E09",
          "part": 1,
          "type": "match",
          "pairs": [
            [
              "cheers",
              "saúde / obrigado / tchau"
            ],
            [
              "round",
              "rodada"
            ],
            [
              "cider",
              "sidra"
            ],
            [
              "deal",
              "fechado"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Palavras da parte 2.",
          "explanation": "Perfeito!",
          "correction": "cheers = **saúde / obrigado / tchau** · round = **rodada** · cider = **sidra** · deal = **fechado**"
        },
        {
          "id": "LON05-E10",
          "part": 2,
          "type": "choice",
          "before": "In the UK, you must be ",
          "after": " to buy alcohol.",
          "options": [
            "18",
            "21",
            "16"
          ],
          "correctAnswer": "18",
          "hint": "É diferente dos EUA (21).",
          "explanation": "Isso! **18** anos.",
          "correction": "É **18**."
        },
        {
          "id": "LON05-E11",
          "part": 2,
          "type": "choice",
          "before": "With \"Challenge 25\", if you look younger than 25, they ask for ",
          "after": ".",
          "options": [
            "money",
            "ID",
            "a song"
          ],
          "correctAnswer": "ID",
          "hint": "Documento!",
          "explanation": "Certo! **ID** = documento.",
          "correction": "É **ID** (documento com foto)."
        },
        {
          "id": "LON05-E12",
          "part": 2,
          "type": "listen",
          "say": "Last orders, please!",
          "options": [
            "Last orders, please!",
            "Last order, please!",
            "Last round, please!"
          ],
          "correctAnswer": "Last orders, please!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "O barman toca o sino.",
          "explanation": "Isso! **Last orders** = últimos pedidos.",
          "correction": "Você ouviu: **Last orders, please!**"
        },
        {
          "id": "LON05-E13",
          "part": 2,
          "type": "build",
          "prompt": "Traga seu passaporte, só por garantia.",
          "answer": [
            "Bring",
            "your",
            "passport",
            "just",
            "in",
            "case"
          ],
          "bank": [
            "cases",
            "passport",
            "your",
            "in",
            "Bring",
            "case",
            "just",
            "take"
          ],
          "hint": "Só por garantia = **just in case**.",
          "explanation": "Muito bem! **Bring your passport, just in case.**",
          "correction": "A frase certa é **Bring your passport, just in case.**"
        },
        {
          "id": "LON05-E14",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "last orders",
              "últimos pedidos"
            ],
            [
              "table service",
              "garçom na mesa"
            ],
            [
              "on me",
              "por minha conta"
            ],
            [
              "just in case",
              "por garantia"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Cheers!",
          "correction": "last orders = **últimos pedidos** · table service = **garçom na mesa** · on me = **por minha conta** · just in case = **por garantia**"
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
