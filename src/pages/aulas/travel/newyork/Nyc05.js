import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { NYCA1 } from "../../../../util/images";

// New York (Viagem, Set 2) · Aula 5 — "The Big Sights Without the Traps" (A0-A1).
// Roteiro do chefe (aulas_viagem_NEW YORK2.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: Mirantes (Empire State, Top of the Rock, Edge, Summit) com horário marcado e pôr do sol mais caro; a Estátua da Liberdade só pela Statue City Cruises (online ou no Castle Clinton) e os vendedores falsos do Battery Park; a coroa com 162 degraus; a balsa de Staten Island grátis; e os museus com ingresso por horário (o Met: residentes de NY pagam o quanto quiserem, turistas pagam US$ 30).
// Audios das partes em mp3/NYC/A0-A1 (Nyc05P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/NYC/A0-A1 (mapa NYCA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "The Big Sights Without the Traps",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "Up high",
          "imageDescription": "Vista de cima de Manhattan ao pôr do sol, do terraço do Top of the Rock, com o Empire State Building no meio da foto; Lucas e Bia tirando selfie",
          "image": NYCA1.Nyc05P1,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc05P1.mp3"),
          "audioDurationMs": 23440,
          "blocks": [
            {
              "kind": "p",
              "text": "New York has four famous observation_decks: the Empire State Building, Top of the Rock, Edge and Summit. You need a ticket with a time on it. Buy it online, before you go."
            },
            {
              "kind": "p",
              "text": "Sunset tickets are more expensive, and they sell_out fast."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Bia",
                  "text": "Empire State or Top of the Rock?"
                },
                {
                  "who": "Nia",
                  "text": "Top of the Rock. From there, you can see the Empire State Building in your photo!"
                },
                {
                  "who": "Lucas",
                  "text": "Smart! Let's book the sunset tickets."
                }
              ]
            }
          ],
          "glossary": {
            "observation decks": "mirantes",
            "sell out": "esgotar"
          },
          "dictionary": {
            "new": "novo(a)",
            "york": "York (New York)",
            "has": "tem",
            "four": "quatro",
            "famous": "famoso(s)",
            "observation": "observação (observation deck = mirante)",
            "decks": "deques (observation decks = mirantes)",
            "the": "o / a / os / as",
            "empire": "império (Empire State Building)",
            "state": "estado",
            "building": "prédio",
            "top": "topo",
            "of": "de",
            "rock": "rocha (Top of the Rock = mirante)",
            "edge": "Edge (mirante; edge = beirada)",
            "and": "e",
            "summit": "Summit (mirante; summit = cume)",
            "you": "você / vocês",
            "need": "precisam / precisar",
            "a": "um / uma",
            "ticket": "ingresso / bilhete",
            "with": "com",
            "time": "vez / tempo / hora",
            "on": "em / no / na",
            "it": "isso / ele / ela",
            "buy": "comprar",
            "online": "online / pela internet",
            "before": "antes (de)",
            "go": "ir / vão",
            "sunset": "pôr do sol",
            "tickets": "bilhetes / ingressos",
            "are": "são / estão",
            "more": "mais",
            "expensive": "caro(a)",
            "they": "eles / elas",
            "sell": "vender (sell out = esgotar)",
            "out": "fora (walk out = sair)",
            "fast": "rápido",
            "or": "ou",
            "from": "de / desde",
            "there": "lá / ali",
            "can": "pode / podemos / consegue",
            "see": "ver",
            "in": "em / no / na",
            "your": "seu / sua / de vocês",
            "photo": "foto",
            "smart": "esperto / inteligente",
            "let's": "vamos",
            "book": "reservar / livro",
            "observation decks": "mirantes",
            "sell out": "esgotar"
          }
        },
        {
          "title": "The Statue of Liberty",
          "imageDescription": "Parque Battery com vários vendedores de colete oferecendo ingressos para turistas; ao fundo, o forte redondo Castle Clinton e a balsa oficial",
          "image": NYCA1.Nyc05P2,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc05P2.mp3"),
          "audioDurationMs": 34320,
          "blocks": [
            {
              "kind": "p",
              "text": "At Battery Park, a man in a vest comes to Lucas and Bia. \"Statue of Liberty tickets! Fifty dollars, last chance!\""
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Tony",
                  "text": "Don't buy from those guys! Only Statue City Cruises goes to the island. Buy online, or at the ticket_office inside Castle Clinton."
                },
                {
                  "who": "Bia",
                  "text": "And can we go up to the crown?"
                },
                {
                  "who": "Tony",
                  "text": "Yes, but crown tickets are limited, so book_ahead. And there's no elevator: it's 162 steps!"
                }
              ]
            },
            {
              "kind": "p",
              "text": "Tony has one more tip: the Staten Island Ferry is free. It doesn't stop at the island, but it goes near the statue, and the view is great."
            }
          ],
          "glossary": {
            "ticket office": "bilheteria",
            "book ahead": "reservar com antecedência"
          },
          "dictionary": {
            "at": "em / no / na / às",
            "battery": "Battery (Battery Park)",
            "park": "parque",
            "a": "um / uma",
            "man": "homem / moço",
            "in": "em / no / na",
            "vest": "colete",
            "comes": "vem / chega",
            "to": "para / a",
            "lucas": "Lucas",
            "and": "e",
            "bia": "Bia",
            "statue": "estátua",
            "of": "de",
            "liberty": "liberdade",
            "tickets": "bilhetes / ingressos",
            "fifty": "cinquenta",
            "dollars": "dólares",
            "last": "último(a)",
            "chance": "chance",
            "don't": "não",
            "buy": "comprar",
            "from": "de / desde",
            "those": "aqueles / aquelas",
            "guys": "caras",
            "only": "só / apenas",
            "city": "cidade",
            "cruises": "cruzeiros (Statue City Cruises = a empresa da balsa)",
            "goes": "vai",
            "the": "o / a / os / as",
            "island": "ilha",
            "online": "online / pela internet",
            "or": "ou",
            "ticket": "ingresso / bilhete",
            "office": "escritório (ticket office = bilheteria)",
            "inside": "dentro",
            "castle": "castelo (Castle Clinton)",
            "clinton": "Clinton (Castle Clinton)",
            "can": "pode / podemos / consegue",
            "we": "nós / a gente",
            "go": "ir / vão",
            "up": "para cima (go up = subir)",
            "crown": "coroa",
            "yes": "sim",
            "but": "mas",
            "are": "são / estão",
            "limited": "limitado(s)",
            "so": "então / tão",
            "book": "reservar / livro",
            "ahead": "antes / com antecedência",
            "there's": "tem / há",
            "no": "não / nenhum",
            "elevator": "elevador",
            "it's": "é / está",
            "162": "162",
            "steps": "degraus / escadaria",
            "tony": "Tony",
            "has": "tem",
            "one": "um / uma",
            "more": "mais",
            "tip": "gorjeta",
            "staten": "Staten (Staten Island)",
            "ferry": "balsa",
            "is": "é / está",
            "free": "grátis / livre",
            "it": "isso / ele / ela",
            "doesn't": "não",
            "stop": "parar / parada",
            "near": "perto (de)",
            "view": "vista",
            "great": "ótimo / grande",
            "ticket office": "bilheteria",
            "book ahead": "reservar com antecedência"
          }
        },
        {
          "title": "Museums",
          "imageDescription": "A grande escadaria de entrada do Metropolitan Museum na Fifth Avenue, com bandeiras coloridas e turistas sentados nos degraus",
          "image": NYCA1.Nyc05P3,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc05P3.mp3"),
          "audioDurationMs": 26640,
          "blocks": [
            {
              "kind": "p",
              "text": "Many museums in New York have timed tickets. You choose a day and a time online."
            },
            {
              "kind": "ad",
              "badge": "THE MET",
              "title": "ADMISSION",
              "text": "New York State residents: pay_what_you_wish\nAdults: $30\nStudents: $17\nChildren under 12: free"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "Pay_what_you_wish? Great! One dollar for me."
                },
                {
                  "who": "Nia",
                  "text": "Sorry, Lucas. That's only for New York residents. You're a tourist, so it's thirty bucks."
                },
                {
                  "who": "Lucas",
                  "text": "Ah... fair_enough."
                }
              ]
            }
          ],
          "glossary": {
            "pay what you wish": "pague o quanto quiser",
            "fair enough": "justo / tudo bem"
          },
          "dictionary": {
            "many": "muitos(as)",
            "museums": "museus",
            "in": "em / no / na",
            "new": "novo(a)",
            "york": "York (New York)",
            "have": "têm / ter",
            "timed": "com horário marcado",
            "tickets": "bilhetes / ingressos",
            "you": "você / vocês",
            "choose": "escolhe / escolher",
            "a": "um / uma",
            "day": "dia",
            "and": "e",
            "time": "vez / tempo / hora",
            "online": "online / pela internet",
            "admission": "entrada / ingresso",
            "state": "estado",
            "residents": "moradores",
            "pay": "pagar",
            "what": "o que / qual",
            "wish": "desejar (pay what you wish = pague o quanto quiser)",
            "adults": "adultos",
            "30": "US$ 30",
            "students": "estudantes",
            "17": "US$ 17",
            "children": "crianças",
            "under": "embaixo de",
            "12": "12",
            "free": "grátis / livre",
            "great": "ótimo / grande",
            "one": "um / uma",
            "dollar": "dólar",
            "for": "para / por",
            "me": "me / mim",
            "sorry": "desculpe / foi mal",
            "lucas": "Lucas",
            "that's": "isso é",
            "only": "só / apenas",
            "you're": "você é / você está",
            "tourist": "turista",
            "so": "então / tão",
            "it's": "é / está",
            "thirty": "trinta",
            "bucks": "dólares (gíria)",
            "ah": "ah",
            "fair": "justo",
            "enough": "suficiente (fair enough = justo / tudo bem)",
            "pay what you wish": "pague o quanto quiser",
            "fair enough": "justo / tudo bem"
          }
        }
      ],
      "questions": [
        {
          "id": "NYC05-E01",
          "part": 0,
          "type": "choice",
          "before": "For the observation decks, you need a ticket with a ",
          "after": " on it.",
          "options": [
            "photo",
            "name",
            "time"
          ],
          "correctAnswer": "time",
          "hint": "Os mirantes têm horário marcado.",
          "explanation": "Isso! O ingresso tem um **time** (horário). Compre online antes.",
          "correction": "É **time** (horário): o ingresso dos mirantes tem horário marcado."
        },
        {
          "id": "NYC05-E02",
          "part": 0,
          "type": "type",
          "before": "Sunset tickets are more expensive, and they sell ",
          "after": " fast.",
          "answer": "out",
          "hint": "Sell ___ = esgotar.",
          "explanation": "Certo! **Sell out** = esgotar.",
          "correction": "A resposta é **out**: sell out = esgotar."
        },
        {
          "id": "NYC05-E03",
          "part": 0,
          "type": "listen",
          "say": "From there, you can see the Empire State Building.",
          "options": [
            "From there, you can see the Empire State Building.",
            "From here, you can see the Empire State Building.",
            "From there, you can't see the Empire State Building."
          ],
          "correctAnswer": "From there, you can see the Empire State Building.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A Nia explica por que prefere o Top of the Rock.",
          "explanation": "Isso! Do Top of the Rock, o Empire State aparece na sua foto.",
          "correction": "Você ouviu: **From there, you can see the Empire State Building.**"
        },
        {
          "id": "NYC05-E04",
          "part": 0,
          "type": "build",
          "prompt": "Vamos reservar os ingressos do pôr do sol.",
          "answer": [
            "Let's",
            "book",
            "the",
            "sunset",
            "tickets"
          ],
          "bank": [
            "sunset",
            "tickets",
            "sun",
            "ticket",
            "the",
            "buy",
            "Let's",
            "book"
          ],
          "hint": "Reservar = **book**. Vamos = **let's**.",
          "explanation": "Muito bem! **Let's book the sunset tickets.**",
          "correction": "A frase certa é **Let's book the sunset tickets.**"
        },
        {
          "id": "NYC05-E05",
          "part": 1,
          "type": "choice",
          "before": "The only company that goes to the Statue of Liberty is ",
          "after": ".",
          "options": [
            "Statue City Cruises",
            "Battery Park Tours",
            "Liberty Bus"
          ],
          "correctAnswer": "Statue City Cruises",
          "hint": "O Tony diz de quem comprar.",
          "explanation": "Exato! Só a **Statue City Cruises** leva até a ilha.",
          "correction": "É **Statue City Cruises**: compre no site deles ou na bilheteria do Castle Clinton."
        },
        {
          "id": "NYC05-E06",
          "part": 1,
          "type": "choice",
          "before": "Don't buy tickets from the men in vests ",
          "after": " Battery Park.",
          "options": [
            "on",
            "under",
            "at"
          ],
          "correctAnswer": "at",
          "hint": "Preposição de lugar para um parque: ___ Battery Park.",
          "explanation": "Certo! **At** Battery Park.",
          "correction": "A resposta é **at**: at Battery Park."
        },
        {
          "id": "NYC05-E07",
          "part": 1,
          "type": "match",
          "pairs": [
            [
              "crown",
              "coroa"
            ],
            [
              "steps",
              "degraus"
            ],
            [
              "elevator",
              "elevador"
            ],
            [
              "ferry",
              "balsa"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Palavras da Estátua da Liberdade.",
          "explanation": "Perfeito!",
          "correction": "crown = **coroa** · steps = **degraus** · elevator = **elevador** · ferry = **balsa**"
        },
        {
          "id": "NYC05-E08",
          "part": 1,
          "type": "type",
          "before": "Crown tickets are limited, so book ",
          "after": ".",
          "answer": "ahead",
          "hint": "Book ___ = reservar com antecedência.",
          "explanation": "Isso! **Book ahead** = reservar com antecedência.",
          "correction": "A resposta é **ahead**: book ahead = reserve com antecedência."
        },
        {
          "id": "NYC05-E09",
          "part": 1,
          "type": "listen",
          "say": "The Staten Island Ferry is free.",
          "options": [
            "The Staten Island Ferry is free.",
            "The Staten Island Ferry is three.",
            "The Staten Island Ferry is full."
          ],
          "correctAnswer": "The Staten Island Ferry is free.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "É a dica de ouro do Tony.",
          "explanation": "Isso! A balsa de Staten Island é **free** e passa perto da estátua.",
          "correction": "Você ouviu: **The Staten Island Ferry is free.**"
        },
        {
          "id": "NYC05-E10",
          "part": 2,
          "type": "choice",
          "before": "Many museums have ",
          "after": " tickets: you choose a day and a time.",
          "options": [
            "free",
            "old",
            "timed"
          ],
          "correctAnswer": "timed",
          "hint": "Ingresso com dia e horário.",
          "explanation": "Isso! **Timed tickets** = ingressos com horário.",
          "correction": "É **timed**: timed tickets = ingressos com dia e horário marcados."
        },
        {
          "id": "NYC05-E11",
          "part": 2,
          "type": "choice",
          "before": "At the Met, \"pay what you wish\" is only for New York ",
          "after": ".",
          "options": [
            "tourists",
            "residents",
            "students"
          ],
          "correctAnswer": "residents",
          "hint": "A Nia explica por que o Lucas não pode pagar 1 dólar.",
          "explanation": "Certo! Só os **residents** (moradores) do estado de NY pagam o quanto quiserem.",
          "correction": "É **residents**: turistas adultos pagam US$ 30."
        },
        {
          "id": "NYC05-E12",
          "part": 2,
          "type": "build",
          "prompt": "Você é turista, então são trinta dólares.",
          "answer": [
            "You're",
            "a",
            "tourist",
            "so",
            "it's",
            "thirty",
            "bucks"
          ],
          "bank": [
            "You're",
            "your",
            "it's",
            "tourist",
            "so",
            "three",
            "a",
            "thirty",
            "bucks"
          ],
          "hint": "Turista = **tourist** · então = **so**.",
          "explanation": "Muito bem! **You're a tourist, so it's thirty bucks.**",
          "correction": "A frase certa é **You're a tourist, so it's thirty bucks.**"
        },
        {
          "id": "NYC05-E13",
          "part": 2,
          "type": "listen",
          "say": "Fair enough.",
          "options": [
            "Fair and free.",
            "Fair enough.",
            "Far enough."
          ],
          "correctAnswer": "Fair enough.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "O Lucas aceita a explicação.",
          "explanation": "Isso! **Fair enough** = justo, tudo bem.",
          "correction": "Você ouviu: **Fair enough.** (justo / tudo bem)"
        },
        {
          "id": "NYC05-E14",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "sell out",
              "esgotar"
            ],
            [
              "book ahead",
              "reservar antes"
            ],
            [
              "observation deck",
              "mirante"
            ],
            [
              "ticket office",
              "bilheteria"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Agora ninguém te engana nos pontos turísticos.",
          "correction": "sell out = **esgotar** · book ahead = **reservar antes** · observation deck = **mirante** · ticket office = **bilheteria**"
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
