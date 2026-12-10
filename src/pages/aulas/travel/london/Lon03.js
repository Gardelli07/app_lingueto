import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { LONA1 } from "../../../../util/images";

// London (Viagem, Set 3) · Aula 3 — "Buses, Black Cabs and Crossing the Road" (A0-A1).
// Roteiro do chefe (aulas_viagem_LONDON_set03a03.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: Os ônibus vermelhos de dois andares (sem dinheiro: só cartão, £1,85, e o Hopper de 1 hora), sinalizar para o ônibus parar, o black cab (luz amarela TAXI acesa = livre) e a regra mais importante para brasileiros: o trânsito vem pela direita — LOOK RIGHT.
// Audios das partes em mp3/LON/A0-A1 (Lon03P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/LON/A0-A1 (mapa LONA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Buses, Black Cabs and Crossing the Road",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "The red bus",
          "imageDescription": "Um ônibus vermelho de dois andares em Londres; Lucas e Bia sentados no andar de cima, na frente, olhando a rua pela janela",
          "image": LONA1.Lon03P1,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon03P1.mp3"),
          "audioDurationMs": 30240,
          "blocks": [
            {
              "kind": "p",
              "text": "London buses are red, and many have two floors: they're called double-deckers. The best seats are upstairs, at the front!"
            },
            {
              "kind": "ad",
              "badge": "LONDON BUSES",
              "title": "HOW TO PAY",
              "text": "No cash on buses.\nTouch your card or phone on the reader when you get on.\nOne fare: £1.85.\nHopper fare: change buses for free within one hour."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Bia",
                  "text": "Do we touch out on the bus too?"
                },
                {
                  "who": "Priya",
                  "text": "No, only when you get_on. And at a bus stop, put_your_hand_out, or the bus doesn't stop!"
                }
              ]
            }
          ],
          "glossary": {
            "put your hand out": "estique o braço (para o ônibus parar)",
            "get on": "entrar / embarcar"
          },
          "dictionary": {
            "london": "Londres",
            "buses": "ônibus (plural)",
            "are": "são / estão",
            "red": "vermelho(a)",
            "and": "e",
            "many": "muitos(as)",
            "have": "têm / ter",
            "two": "dois / duas",
            "floors": "andares",
            "they're": "eles são / eles estão",
            "called": "chamado(a)",
            "double-deckers": "ônibus de dois andares",
            "the": "o / a / os / as",
            "best": "melhor",
            "seats": "assentos / lugares",
            "upstairs": "no andar de cima",
            "at": "em / no / na / às",
            "front": "frente (in front of = em frente a)",
            "how": "como",
            "to": "para / a",
            "pay": "pagar",
            "no": "não / nenhum",
            "cash": "dinheiro vivo",
            "on": "em / no / na",
            "touch": "tocam / tocar",
            "your": "seu / sua / de vocês",
            "card": "cartão",
            "or": "ou",
            "phone": "celular / telefone",
            "reader": "leitor (de cartão)",
            "when": "quando",
            "you": "você / vocês",
            "get": "pegar / conseguir / chegar",
            "one": "um / uma",
            "fare": "tarifa / passagem",
            "1.85": "£ 1,85 (libras)",
            "hopper": "Hopper (tarifa de ônibus de 1 hora)",
            "change": "mudam / mudar",
            "for": "para / por",
            "free": "grátis / livre",
            "within": "dentro de",
            "hour": "hora",
            "do": "(auxiliar de pergunta, sem tradução)",
            "we": "nós / a gente",
            "out": "fora (walk out = sair)",
            "bus": "ônibus",
            "too": "também",
            "only": "só / apenas",
            "a": "um / uma",
            "stop": "parar / parada",
            "put": "colocam",
            "hand": "mão",
            "doesn't": "não",
            "put your hand out": "estique o braço (para o ônibus parar)",
            "get on": "entrar / embarcar"
          }
        },
        {
          "title": "Black cabs",
          "imageDescription": "Um táxi preto londrino clássico (black cab) com a luz amarela 'TAXI' acesa no teto; Ray, senhor de 70 anos, sorrindo ao lado do carro",
          "image": LONA1.Lon03P2,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon03P2.mp3"),
          "audioDurationMs": 24080,
          "blocks": [
            {
              "kind": "p",
              "text": "London taxis are called black cabs. When the yellow TAXI light on the roof is on, the cab is free. Put your arm out to stop it."
            },
            {
              "kind": "p",
              "text": "Black cab drivers study for years to learn every street in London. The test is called \"the_Knowledge\"."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Ray",
                  "text": "Forty years I drove a cab, love. I know every little street in this city!"
                },
                {
                  "who": "Lucas",
                  "text": "Without a GPS?"
                },
                {
                  "who": "Ray",
                  "text": "GPS? I am the GPS, mate!"
                }
              ]
            }
          ],
          "glossary": {
            "the knowledge": "o teste dos taxistas de Londres"
          },
          "dictionary": {
            "london": "Londres",
            "taxis": "táxis",
            "are": "são / estão",
            "called": "chamado(a)",
            "black": "preto(a)",
            "cabs": "táxis",
            "when": "quando",
            "the": "o / a / os / as",
            "yellow": "amarelo(s)",
            "taxi": "táxi",
            "light": "luz",
            "on": "em / no / na",
            "roof": "teto",
            "is": "é / está",
            "cab": "táxi",
            "free": "grátis / livre",
            "put": "colocam",
            "your": "seu / sua / de vocês",
            "arm": "braço",
            "out": "fora (walk out = sair)",
            "to": "para / a",
            "stop": "parar / parada",
            "it": "isso / ele / ela",
            "drivers": "motoristas",
            "study": "estudam",
            "for": "para / por",
            "years": "anos",
            "learn": "aprender",
            "every": "todo(a) / cada",
            "street": "rua",
            "in": "em / no / na",
            "test": "teste / prova",
            "knowledge": "conhecimento (the Knowledge = teste dos taxistas)",
            "forty": "quarenta",
            "i": "eu",
            "drove": "dirigi",
            "a": "um / uma",
            "love": "amar · na Inglaterra, também: querido(a) (jeito de chamar alguém)",
            "know": "saber / sabe",
            "little": "pequeno(a)",
            "this": "isto / este / esta",
            "city": "cidade",
            "without": "sem",
            "gps": "GPS",
            "am": "sou / estou",
            "mate": "amigo / cara (britânico)",
            "the knowledge": "o teste dos taxistas de Londres"
          }
        },
        {
          "title": "Look right!",
          "imageDescription": "Uma faixa de pedestres de Londres com a frase LOOK RIGHT pintada no asfalto; Bia quase atravessando e Priya segurando o braço dela",
          "image": LONA1.Lon03P3,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon03P3.mp3"),
          "audioDurationMs": 24960,
          "blocks": [
            {
              "kind": "p",
              "text": "In the UK, cars drive_on_the_left. So when you cross the road, the cars come from the right!"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Priya",
                  "text": "Bia, stop! Look right!"
                },
                {
                  "who": "Bia",
                  "text": "Oh my God! In Brazil, the cars come from the other side."
                },
                {
                  "who": "Priya",
                  "text": "I know. That's why it's written on the street: LOOK RIGHT."
                }
              ]
            },
            {
              "kind": "p",
              "text": "At a zebra_crossing, the black and white stripes on the road, cars must stop for you. At traffic lights, wait for the green_man."
            }
          ],
          "glossary": {
            "zebra crossing": "faixa de pedestres (listrada)",
            "green man": "bonequinho verde (pode atravessar)",
            "drive on the left": "dirigir pela esquerda"
          },
          "dictionary": {
            "in": "em / no / na",
            "the": "o / a / os / as",
            "uk": "Reino Unido (UK)",
            "cars": "carros",
            "drive": "dirigem / dirigir",
            "on": "em / no / na",
            "left": "esquerda",
            "so": "então / tão",
            "when": "quando",
            "you": "você / vocês",
            "cross": "atravessar",
            "road": "rua / estrada",
            "come": "vir (come on = anda logo)",
            "from": "de / desde",
            "right": "direita / certo",
            "bia": "Bia",
            "stop": "parar / parada",
            "look": "olhe / olhar",
            "oh": "ah / oh",
            "my": "meu / minha",
            "god": "Deus (Oh my God = meu Deus)",
            "brazil": "Brasil",
            "other": "outro(a)",
            "side": "lado",
            "i": "eu",
            "know": "saber / sabe",
            "that's": "isso é",
            "why": "por que",
            "it's": "é / está",
            "written": "escrito(s)",
            "street": "rua",
            "at": "em / no / na / às",
            "a": "um / uma",
            "zebra": "zebra (zebra crossing = faixa de pedestres)",
            "crossing": "travessia / faixa (zebra crossing = faixa de pedestres)",
            "black": "preto(a)",
            "and": "e",
            "white": "branco(a)",
            "stripes": "listras",
            "must": "deve / precisa",
            "for": "para / por",
            "traffic": "trânsito",
            "lights": "luzes",
            "wait": "esperam / esperar",
            "green": "verde",
            "man": "homem / moço",
            "zebra crossing": "faixa de pedestres (listrada)",
            "green man": "bonequinho verde (pode atravessar)",
            "drive on the left": "dirigir pela esquerda"
          }
        }
      ],
      "questions": [
        {
          "id": "LON03-E01",
          "part": 0,
          "type": "choice",
          "before": "Buses with two floors are called ",
          "after": ".",
          "options": [
            "black cabs",
            "the Tube",
            "double-deckers"
          ],
          "correctAnswer": "double-deckers",
          "hint": "Deck = andar.",
          "explanation": "Isso! **Double-deckers**.",
          "correction": "É **double-deckers** (ônibus de dois andares)."
        },
        {
          "id": "LON03-E02",
          "part": 0,
          "type": "choice",
          "before": "On London buses, you can't pay with ",
          "after": ".",
          "options": [
            "cash",
            "a card",
            "a phone"
          ],
          "correctAnswer": "cash",
          "hint": "Só cartão ou celular.",
          "explanation": "Certo! **No cash** = sem dinheiro vivo.",
          "correction": "É **cash**: no ônibus não aceita dinheiro."
        },
        {
          "id": "LON03-E03",
          "part": 0,
          "type": "type",
          "before": "With the Hopper fare, you can change buses for free within one ",
          "after": ".",
          "answer": "hour",
          "hint": "Dentro de uma ___.",
          "explanation": "Isso! Dentro de uma **hour** (hora).",
          "correction": "A resposta é **hour**."
        },
        {
          "id": "LON03-E04",
          "part": 0,
          "type": "listen",
          "say": "Put your hand out, or the bus doesn't stop!",
          "options": [
            "Put your hand up, or the bus doesn't stop!",
            "Put your hand out, or the bus doesn't stop!",
            "Put your hand out, or the bus won't go!"
          ],
          "correctAnswer": "Put your hand out, or the bus doesn't stop!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "O conselho da Priya no ponto.",
          "explanation": "Isso! Estique o braço no ponto.",
          "correction": "Você ouviu: **Put your hand out, or the bus doesn't stop!**"
        },
        {
          "id": "LON03-E05",
          "part": 0,
          "type": "build",
          "prompt": "Os melhores lugares ficam no andar de cima.",
          "answer": [
            "The",
            "best",
            "seats",
            "are",
            "upstairs"
          ],
          "bank": [
            "downstairs",
            "is",
            "upstairs",
            "are",
            "best",
            "seats",
            "The"
          ],
          "hint": "Andar de cima = **upstairs**.",
          "explanation": "Muito bem! **The best seats are upstairs.**",
          "correction": "A frase certa é **The best seats are upstairs.**"
        },
        {
          "id": "LON03-E06",
          "part": 1,
          "type": "choice",
          "before": "When the yellow TAXI light is on, the cab is ",
          "after": ".",
          "options": [
            "busy",
            "free",
            "closed"
          ],
          "correctAnswer": "free",
          "hint": "Luz acesa = livre.",
          "explanation": "Isso! **Free** = livre.",
          "correction": "É **free**: luz amarela acesa = táxi livre."
        },
        {
          "id": "LON03-E07",
          "part": 1,
          "type": "choice",
          "before": "The black cab drivers' test is called \"the ",
          "after": "\".",
          "options": [
            "Knowledge",
            "Driving",
            "Street"
          ],
          "correctAnswer": "Knowledge",
          "hint": "Eles decoram todas as ruas da cidade.",
          "explanation": "Certo! **The Knowledge** (o conhecimento).",
          "correction": "É **Knowledge**."
        },
        {
          "id": "LON03-E08",
          "part": 1,
          "type": "listen",
          "say": "I am the GPS, mate!",
          "options": [
            "I have the GPS, mate!",
            "I am the GPS, man!",
            "I am the GPS, mate!"
          ],
          "correctAnswer": "I am the GPS, mate!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "O orgulho do Ray.",
          "explanation": "Isso! **Mate** = amigo, cara (muito britânico).",
          "correction": "Você ouviu: **I am the GPS, mate!**"
        },
        {
          "id": "LON03-E09",
          "part": 1,
          "type": "match",
          "pairs": [
            [
              "mate",
              "amigo, cara"
            ],
            [
              "love",
              "querido(a) (tratamento)"
            ],
            [
              "cab",
              "táxi"
            ],
            [
              "roof",
              "teto"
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
          "correction": "mate = **amigo, cara** · love = **querido(a)** · cab = **táxi** · roof = **teto**"
        },
        {
          "id": "LON03-E10",
          "part": 2,
          "type": "choice",
          "before": "In the UK, cars drive on the ",
          "after": ".",
          "options": [
            "right",
            "middle",
            "left"
          ],
          "correctAnswer": "left",
          "hint": "É o contrário do Brasil.",
          "explanation": "Isso! Pela **left** (esquerda).",
          "correction": "É **left**: no Reino Unido se dirige pela esquerda."
        },
        {
          "id": "LON03-E11",
          "part": 2,
          "type": "type",
          "before": "When you cross the road, look ",
          "after": "!",
          "answer": "right",
          "hint": "Os carros vêm da ___.",
          "explanation": "Certo! **Look right!** = Olhe para a direita!",
          "correction": "A resposta é **right**: look right!"
        },
        {
          "id": "LON03-E12",
          "part": 2,
          "type": "choice",
          "before": "At a zebra crossing, cars must ",
          "after": " for you.",
          "options": [
            "drive",
            "wait in line",
            "stop"
          ],
          "correctAnswer": "stop",
          "hint": "A faixa listrada dá preferência ao pedestre.",
          "explanation": "Isso! Os carros **stop** (param).",
          "correction": "É **stop**."
        },
        {
          "id": "LON03-E13",
          "part": 2,
          "type": "build",
          "prompt": "Espere o bonequinho verde.",
          "answer": [
            "Wait",
            "for",
            "the",
            "green",
            "man"
          ],
          "bank": [
            "man",
            "Wait",
            "the",
            "green",
            "waits",
            "for",
            "red"
          ],
          "hint": "Esperar = **wait for**.",
          "explanation": "Muito bem! **Wait for the green man.**",
          "correction": "A frase certa é **Wait for the green man.**"
        },
        {
          "id": "LON03-E14",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "look right",
              "olhe para a direita"
            ],
            [
              "zebra crossing",
              "faixa de pedestres"
            ],
            [
              "double-decker",
              "ônibus de dois andares"
            ],
            [
              "no cash",
              "sem dinheiro vivo"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Agora você anda por Londres em segurança.",
          "correction": "look right = **olhe para a direita** · zebra crossing = **faixa de pedestres** · double-decker = **ônibus de dois andares** · no cash = **sem dinheiro vivo**"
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
