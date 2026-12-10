import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { NYCA1 } from "../../../../util/images";

// New York (Viagem, Set 2) · Aula 4 — "Eating Like a New Yorker" (A0-A1).
// Roteiro do chefe (aulas_viagem_NEW YORK2.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: A comida do dia a dia de NY: a bodega (e o sanduíche bacon, egg and cheese), a fatia de pizza dobrada, o carrinho halal (chicken over rice com molho branco e picante), o café "regular" que já vem com leite e açúcar e a fila rápida da deli ("Next!").
// Audios das partes em mp3/NYC/A0-A1 (Nyc04P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/NYC/A0-A1 (mapa NYCA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Eating Like a New Yorker",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "The bodega",
          "imageDescription": "Uma bodega de esquina em Nova York, pequena e cheia de produtos, com um gato dormindo no balcão; o atendente entregando um sanduíche embrulhado para Lucas",
          "image": NYCA1.Nyc04P1,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc04P1.mp3"),
          "audioDurationMs": 25520,
          "blocks": [
            {
              "kind": "p",
              "text": "A bodega is a small corner_store. It sells snacks, drinks, coffee and hot sandwiches. Many bodegas have a cat!"
            },
            {
              "kind": "p",
              "text": "On Monday morning, Nia takes Lucas and Bia to her favorite bodega."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Ahmed",
                  "text": "Good morning! What can I get you, boss?"
                },
                {
                  "who": "Lucas",
                  "text": "A bacon, egg and cheese, please."
                },
                {
                  "who": "Ahmed",
                  "text": "On a roll? Salt, pepper, ketchup?"
                },
                {
                  "who": "Lucas",
                  "text": "Yes, please."
                }
              ]
            },
            {
              "kind": "p",
              "text": "Nia smiles. \"That's the classic New York breakfast. We call it a BEC!\""
            }
          ],
          "glossary": {
            "corner store": "loja de esquina"
          },
          "dictionary": {
            "a": "um / uma",
            "bodega": "bodega (lojinha de esquina)",
            "is": "é / está",
            "small": "pequeno(a)",
            "corner": "esquina",
            "store": "loja",
            "it": "isso / ele / ela",
            "sells": "vende",
            "snacks": "salgadinhos / lanches",
            "drinks": "bebidas",
            "coffee": "café",
            "and": "e",
            "hot": "quente / picante",
            "sandwiches": "sanduíches",
            "many": "muitos(as)",
            "bodegas": "bodegas (lojinhas de esquina)",
            "have": "têm / ter",
            "cat": "gato",
            "on": "em / no / na",
            "monday": "segunda-feira",
            "morning": "manhã",
            "nia": "Nia",
            "takes": "leva",
            "lucas": "Lucas",
            "bia": "Bia",
            "to": "para / a",
            "her": "dela / ela",
            "favorite": "favorito(a)",
            "good": "bom / boa",
            "what": "o que / qual",
            "can": "pode / podemos / consegue",
            "i": "eu",
            "get": "pegar / conseguir / chegar",
            "you": "você / vocês",
            "boss": "chefe (jeito simpático de chamar o cliente)",
            "bacon": "bacon",
            "egg": "ovo",
            "cheese": "queijo",
            "please": "por favor",
            "roll": "pãozinho",
            "salt": "sal",
            "pepper": "pimenta-do-reino",
            "ketchup": "ketchup",
            "yes": "sim",
            "smiles": "sorri",
            "that's": "isso é",
            "the": "o / a / os / as",
            "classic": "clássico(a)",
            "new": "novo(a)",
            "york": "York (New York)",
            "breakfast": "café da manhã",
            "we": "nós / a gente",
            "call": "chamamos / chamar",
            "bec": "BEC (bacon, egg and cheese)",
            "corner store": "loja de esquina"
          }
        },
        {
          "title": "Pizza and the halal cart",
          "imageDescription": "Bia dobrando uma fatia grande de pizza na calçada; atrás, um carrinho de comida halal com fumaça e fila de pessoas",
          "image": NYCA1.Nyc04P2,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc04P2.mp3"),
          "audioDurationMs": 20320,
          "blocks": [
            {
              "kind": "p",
              "text": "New York pizza is big and thin. You can buy just one slice."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Bia",
                  "text": "Can I get a plain_slice, please?"
                },
                {
                  "who": "Pizza man",
                  "text": "Here_you_go. Fold it, like a New Yorker!"
                }
              ]
            },
            {
              "kind": "p",
              "text": "For lunch, Nia takes them to a halal cart on the street. She orders chicken_over_rice with white sauce and hot_sauce."
            },
            {
              "kind": "p",
              "text": "\"Be careful,\" she says. \"The hot_sauce is really hot!\""
            }
          ],
          "glossary": {
            "plain slice": "fatia simples (só queijo e molho)",
            "here you go": "aqui está",
            "chicken over rice": "frango sobre arroz",
            "hot sauce": "molho picante"
          },
          "dictionary": {
            "new": "novo(a)",
            "york": "York (New York)",
            "pizza": "pizza",
            "is": "é / está",
            "big": "grande",
            "and": "e",
            "thin": "fina",
            "you": "você / vocês",
            "can": "pode / podemos / consegue",
            "buy": "comprar",
            "just": "só / apenas",
            "one": "um / uma",
            "slice": "fatia",
            "i": "eu",
            "get": "pegar / conseguir / chegar",
            "a": "um / uma",
            "plain": "simples",
            "please": "por favor",
            "here": "aqui",
            "go": "ir / vão",
            "fold": "dobre / dobrar",
            "it": "isso / ele / ela",
            "like": "como / gostar",
            "yorker": "nova-iorquino (New Yorker)",
            "for": "para / por",
            "lunch": "almoço",
            "nia": "Nia",
            "takes": "leva",
            "them": "eles / elas",
            "to": "para / a",
            "halal": "halal (comida preparada pelas regras islâmicas)",
            "cart": "carrinho",
            "on": "em / no / na",
            "the": "o / a / os / as",
            "street": "rua",
            "she": "ela",
            "orders": "pede (no restaurante)",
            "chicken": "frango",
            "over": "sobre / para o lado (one block over)",
            "rice": "arroz",
            "with": "com",
            "white": "branco(a)",
            "sauce": "molho",
            "hot": "quente / picante",
            "be": "ser / estar (be careful = tome cuidado)",
            "careful": "cuidadoso (be careful = cuidado)",
            "says": "diz",
            "really": "muito / de verdade",
            "plain slice": "fatia simples (só queijo e molho)",
            "here you go": "aqui está",
            "chicken over rice": "frango sobre arroz",
            "hot sauce": "molho picante"
          }
        },
        {
          "title": "Coffee and the deli",
          "imageDescription": "Balcão de uma deli movimentada em Nova York com fila de pessoas; o atendente de avental apontando para Lucas, que olha o cardápio sem saber o que pedir",
          "image": NYCA1.Nyc04P3,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc04P3.mp3"),
          "audioDurationMs": 25520,
          "blocks": [
            {
              "kind": "p",
              "text": "At a deli, Lucas asks for a regular_coffee. It comes with milk and sugar! In New York, a \"regular\" coffee has milk and sugar. If you want it without them, ask for a \"black_coffee\"."
            },
            {
              "kind": "p",
              "text": "The line at the deli moves fast. When the man says \"Next!\", it's your turn."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Deli man",
                  "text": "Next!"
                },
                {
                  "who": "Lucas",
                  "text": "Um... let me see..."
                },
                {
                  "who": "Deli man",
                  "text": "Come_on, buddy, I got a line here!"
                }
              ]
            },
            {
              "kind": "p",
              "text": "Nia laughs. \"Next time, decide in the line!\""
            }
          ],
          "glossary": {
            "regular coffee": "café \"regular\" (com leite e açúcar)",
            "black coffee": "café preto (sem leite e sem açúcar)",
            "come on": "anda logo / vamos"
          },
          "dictionary": {
            "at": "em / no / na / às",
            "a": "um / uma",
            "deli": "deli (lanchonete de frios e sanduíches)",
            "lucas": "Lucas",
            "asks": "pede / pergunta",
            "for": "para / por",
            "regular": "regular (em NY: com leite e açúcar)",
            "coffee": "café",
            "it": "isso / ele / ela",
            "comes": "vem / chega",
            "with": "com",
            "milk": "leite",
            "and": "e",
            "sugar": "açúcar",
            "in": "em / no / na",
            "new": "novo(a)",
            "york": "York (New York)",
            "has": "tem",
            "if": "se",
            "you": "você / vocês",
            "want": "querem / quer",
            "without": "sem",
            "them": "eles / elas",
            "ask": "peça / perguntar",
            "black": "preto(a)",
            "the": "o / a / os / as",
            "line": "fila / linha",
            "moves": "anda / se move",
            "fast": "rápido",
            "when": "quando",
            "man": "homem / moço",
            "says": "diz",
            "next": "próximo(a)",
            "it's": "é / está",
            "your": "seu / sua / de vocês",
            "turn": "vez",
            "um": "hum",
            "let": "deixe (let me see = deixa eu ver)",
            "me": "me / mim",
            "see": "ver",
            "come": "vir (come on = anda logo)",
            "on": "em / no / na",
            "buddy": "amigo / cara",
            "i": "eu",
            "got": "tenho (I got = I have)",
            "here": "aqui",
            "nia": "Nia",
            "laughs": "ri",
            "time": "vez / tempo / hora",
            "decide": "decida / decidir",
            "regular coffee": "café \"regular\" (com leite e açúcar)",
            "black coffee": "café preto (sem leite e sem açúcar)",
            "come on": "anda logo / vamos"
          }
        }
      ],
      "questions": [
        {
          "id": "NYC04-E01",
          "part": 0,
          "type": "choice",
          "before": "A bodega is a small ",
          "after": " store.",
          "options": [
            "shoe",
            "corner",
            "big"
          ],
          "correctAnswer": "corner",
          "hint": "Fica na esquina do quarteirão.",
          "explanation": "Isso! A bodega é a **corner store**, a lojinha de esquina.",
          "correction": "É **corner**: bodega = loja de esquina (corner store)."
        },
        {
          "id": "NYC04-E02",
          "part": 0,
          "type": "listen",
          "say": "What can I get you, boss?",
          "options": [
            "What can I get you, boss?",
            "What can I give you, boss?",
            "Where can I get you, boss?"
          ],
          "correctAnswer": "What can I get you, boss?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "É o jeito do atendente perguntar o seu pedido.",
          "explanation": "Isso! **What can I get you?** = O que vai ser? E **boss** é um jeito simpático de chamar o cliente.",
          "correction": "Você ouviu: **What can I get you, boss?** (O que vai ser, chefe?)"
        },
        {
          "id": "NYC04-E03",
          "part": 0,
          "type": "choice",
          "before": "The classic New York breakfast is a bacon, egg and cheese on a ",
          "after": ".",
          "options": [
            "plate",
            "roll",
            "slice"
          ],
          "correctAnswer": "roll",
          "hint": "O atendente pergunta: \"On a ___?\"",
          "explanation": "Certo! **On a roll** = no pãozinho.",
          "correction": "É **roll** (pãozinho): bacon, egg and cheese on a roll."
        },
        {
          "id": "NYC04-E04",
          "part": 0,
          "type": "match",
          "pairs": [
            [
              "salt",
              "sal"
            ],
            [
              "pepper",
              "pimenta-do-reino"
            ],
            [
              "cheese",
              "queijo"
            ],
            [
              "egg",
              "ovo"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "São os ingredientes do sanduíche e o que vai em cima.",
          "explanation": "Perfeito! Agora você pede um BEC completo.",
          "correction": "salt = **sal** · pepper = **pimenta-do-reino** · cheese = **queijo** · egg = **ovo**"
        },
        {
          "id": "NYC04-E05",
          "part": 1,
          "type": "build",
          "prompt": "Posso pegar uma fatia simples, por favor?",
          "answer": [
            "Can",
            "I",
            "get",
            "a",
            "plain",
            "slice",
            "please"
          ],
          "bank": [
            "Can",
            "an",
            "have",
            "get",
            "plain",
            "piece",
            "I",
            "a",
            "slice",
            "please"
          ],
          "hint": "Para pedir: **Can I get...?** Fatia simples = **plain slice**.",
          "explanation": "Muito bem! **Can I get a plain slice, please?**",
          "correction": "A frase certa é **Can I get a plain slice, please?**"
        },
        {
          "id": "NYC04-E06",
          "part": 1,
          "type": "choice",
          "before": "Fold your pizza ",
          "after": ", like a New Yorker!",
          "options": [
            "box",
            "slice",
            "cart"
          ],
          "correctAnswer": "slice",
          "hint": "Em NY a pizza é grande e fina: dobre a fatia para comer andando.",
          "explanation": "Isso! Dobre a **slice** (fatia), como um nova-iorquino.",
          "correction": "É **slice** (fatia): fold your slice!"
        },
        {
          "id": "NYC04-E07",
          "part": 1,
          "type": "type",
          "before": "Here you ",
          "after": ". Fold it, like a New Yorker!",
          "answer": "go",
          "hint": "Here you ___ = aqui está.",
          "explanation": "Certo! **Here you go** = aqui está.",
          "correction": "A resposta é **go**: Here you go = aqui está."
        },
        {
          "id": "NYC04-E08",
          "part": 1,
          "type": "choice",
          "before": "At the halal cart, Nia orders chicken over ",
          "after": ".",
          "options": [
            "rice",
            "fries",
            "bread"
          ],
          "correctAnswer": "rice",
          "hint": "É o prato mais famoso dos carrinhos halal.",
          "explanation": "Exato! **Chicken over rice** = frango sobre arroz, com white sauce e hot sauce.",
          "correction": "É **rice**: chicken over rice (frango sobre arroz)."
        },
        {
          "id": "NYC04-E09",
          "part": 1,
          "type": "listen",
          "say": "The hot sauce is really hot!",
          "options": [
            "The white sauce is really hot!",
            "The hot sauce is really good!",
            "The hot sauce is really hot!"
          ],
          "correctAnswer": "The hot sauce is really hot!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A Nia avisa sobre o molho vermelho.",
          "explanation": "Isso! Cuidado com a **hot sauce**!",
          "correction": "Você ouviu: **The hot sauce is really hot!** (o molho picante é muito picante)"
        },
        {
          "id": "NYC04-E10",
          "part": 2,
          "type": "choice",
          "before": "In New York, a \"regular\" coffee comes with ",
          "after": ".",
          "options": [
            "nothing",
            "milk and sugar",
            "ice"
          ],
          "correctAnswer": "milk and sugar",
          "hint": "Foi a surpresa do Lucas na deli.",
          "explanation": "Isso! Em NY, **regular** = com **leite e açúcar**.",
          "correction": "É **milk and sugar**. Sem nada, peça um **black coffee**."
        },
        {
          "id": "NYC04-E11",
          "part": 2,
          "type": "type",
          "before": "If you want coffee without milk and sugar, ask for a ",
          "after": " coffee.",
          "answer": "black",
          "hint": "Café preto = ___ coffee.",
          "explanation": "Certo! **Black coffee** = café preto, sem nada.",
          "correction": "A resposta é **black**: black coffee = café sem leite e sem açúcar."
        },
        {
          "id": "NYC04-E12",
          "part": 2,
          "type": "listen",
          "say": "Next!",
          "options": [
            "Nice!",
            "Next!",
            "Neck!"
          ],
          "correctAnswer": "Next!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "É o que o atendente grita quando chega a sua vez.",
          "explanation": "Isso! **Next!** = Próximo! É a sua vez.",
          "correction": "Você ouviu: **Next!** (Próximo!)"
        },
        {
          "id": "NYC04-E13",
          "part": 2,
          "type": "build",
          "prompt": "Da próxima vez, decida na fila!",
          "answer": [
            "Next",
            "time",
            "decide",
            "in",
            "the",
            "line"
          ],
          "bank": [
            "the",
            "decide",
            "line",
            "on",
            "time",
            "in",
            "times",
            "last",
            "Next"
          ],
          "hint": "Da próxima vez = **next time** · na fila = **in the line**.",
          "explanation": "Muito bem! **Next time, decide in the line!**",
          "correction": "A frase certa é **Next time, decide in the line!**"
        },
        {
          "id": "NYC04-E14",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "bodega",
              "lojinha de esquina"
            ],
            [
              "slice",
              "fatia"
            ],
            [
              "deli",
              "lanchonete de frios"
            ],
            [
              "buddy",
              "amigo, cara"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Você já come como um nova-iorquino.",
          "correction": "bodega = **lojinha de esquina** · slice = **fatia** · deli = **lanchonete de frios** · buddy = **amigo, cara**"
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
