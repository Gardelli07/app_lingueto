import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { LONA1 } from "../../../../util/images";

// London (Viagem, Set 3) · Aula 2 — "The Tube" (A0-A1).
// Roteiro do chefe (aulas_viagem_LONDON_set03a03.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: O metrô de Londres (the Tube): pagar encostando o cartão (contactless) ou com Oyster, encostar na entrada E na saída, limite diário (£8,90 nas zonas 1-2), horário de pico mais caro, as linhas por cor e nome, "Mind the gap", ficar à direita na escada rolante e o Night Tube nas sextas e sábados.
// Audios das partes em mp3/LON/A0-A1 (Lon02P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/LON/A0-A1 (mapa LONA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "The Tube",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "Touch in, touch out",
          "imageDescription": "Catracas amarelas do metrô de Londres com o leitor de cartão redondo; Priya mostrando a Bia como encostar o cartão",
          "image": LONA1.Lon02P1,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon02P1.mp3"),
          "audioDurationMs": 27920,
          "blocks": [
            {
              "kind": "p",
              "text": "Priya, Bia's friend from London, meets them at King's Cross station. She explains the Tube."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Priya",
                  "text": "Use your contactless card or your phone. Touch_in at the start and touch_out at the end. Always!"
                },
                {
                  "who": "Bia",
                  "text": "Why at the end too?"
                },
                {
                  "who": "Priya",
                  "text": "Because the price depends on the zones. If you don't touch_out, you pay the maximum fare."
                }
              ]
            },
            {
              "kind": "p",
              "text": "There's a daily_cap: in zones 1 and 2, you never pay more than £8.90 a day. Use the same card every time."
            }
          ],
          "glossary": {
            "touch in": "encostar o cartão na entrada",
            "touch out": "encostar o cartão na saída",
            "daily cap": "limite diário"
          },
          "dictionary": {
            "priya": "Priya",
            "bia's": "da Bia",
            "friend": "amigo(a)",
            "from": "de / desde",
            "london": "Londres",
            "meets": "encontra",
            "them": "eles / elas",
            "at": "em / no / na / às",
            "king's": "King's (King's Cross, estação)",
            "cross": "atravessar",
            "station": "estação",
            "she": "ela",
            "explains": "explica",
            "the": "o / a / os / as",
            "tube": "metrô de Londres (the Tube)",
            "use": "usar",
            "your": "seu / sua / de vocês",
            "contactless": "por aproximação",
            "card": "cartão",
            "or": "ou",
            "phone": "celular / telefone",
            "touch": "tocam / tocar",
            "in": "em / no / na",
            "start": "comece / começar",
            "and": "e",
            "out": "fora (walk out = sair)",
            "end": "ponta / fim",
            "always": "sempre",
            "why": "por que",
            "too": "também",
            "because": "porque",
            "price": "preço",
            "depends": "depende",
            "on": "em / no / na",
            "zones": "zonas",
            "if": "se",
            "you": "você / vocês",
            "don't": "não",
            "pay": "pagar",
            "maximum": "máxima",
            "fare": "tarifa / passagem",
            "there's": "tem / há",
            "a": "um / uma",
            "daily": "diário(a)",
            "cap": "limite (daily cap = limite diário)",
            "1": "1",
            "2": "2",
            "never": "nunca",
            "more": "mais",
            "than": "do que",
            "8.90": "£ 8,90 (libras)",
            "day": "dia",
            "same": "mesmo(a)",
            "every": "todo(a) / cada",
            "time": "vez / tempo / hora",
            "touch in": "encostar o cartão na entrada",
            "touch out": "encostar o cartão na saída",
            "daily cap": "limite diário"
          }
        },
        {
          "title": "Lines and colours",
          "imageDescription": "Mapa colorido do metrô de Londres com linhas de várias cores; placa de plataforma 'Victoria line – Northbound'",
          "image": LONA1.Lon02P2,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon02P2.mp3"),
          "audioDurationMs": 33520,
          "blocks": [
            {
              "kind": "p",
              "text": "Every Tube line has a name and a colour: the Victoria line is light blue, the Central line is red, the Piccadilly line is dark blue."
            },
            {
              "kind": "p",
              "text": "The signs say \"Northbound\", \"Southbound\", \"Eastbound\" or \"Westbound\". That's the direction of the train."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "We want to go to Oxford Circus. Which line?"
                },
                {
                  "who": "Priya",
                  "text": "The Victoria line, southbound. It's two stops."
                },
                {
                  "who": "Bia",
                  "text": "And when is it busy?"
                },
                {
                  "who": "Priya",
                  "text": "In the rush_hour, from about 6:30 to 9:30 in the morning and 4 to 7 in the evening. It's packed, and it's more expensive."
                }
              ]
            }
          ],
          "glossary": {
            "rush hour": "hora do rush"
          },
          "dictionary": {
            "every": "todo(a) / cada",
            "tube": "metrô de Londres (the Tube)",
            "line": "fila / linha",
            "has": "tem",
            "a": "um / uma",
            "name": "nome",
            "and": "e",
            "colour": "cor (grafia britânica)",
            "the": "o / a / os / as",
            "victoria": "Victoria (linha do metrô)",
            "is": "é / está",
            "light": "luz",
            "blue": "azul",
            "central": "central",
            "red": "vermelho(a)",
            "piccadilly": "Piccadilly (linha do metrô / Piccadilly Circus)",
            "dark": "escuro(a)",
            "signs": "placas",
            "say": "dizer / diga",
            "northbound": "sentido norte",
            "southbound": "sentido sul",
            "eastbound": "sentido leste",
            "or": "ou",
            "westbound": "sentido oeste",
            "that's": "isso é",
            "direction": "direção / sentido",
            "of": "de",
            "train": "trem",
            "we": "nós / a gente",
            "want": "querem / quer",
            "to": "para / a",
            "go": "ir / vão",
            "oxford": "Oxford (Oxford Circus / Oxford Street)",
            "circus": "praça redonda (Oxford Circus, Piccadilly Circus)",
            "which": "qual",
            "it's": "é / está",
            "two": "dois / duas",
            "stops": "para / paradas",
            "when": "quando",
            "it": "isso / ele / ela",
            "busy": "movimentado(a)",
            "in": "em / no / na",
            "rush": "correria (rush tickets = ingressos de última hora)",
            "hour": "hora",
            "from": "de / desde",
            "about": "cerca de / sobre",
            "6:30": "6:30",
            "9:30": "9:30",
            "morning": "manhã",
            "4": "4",
            "7": "7",
            "evening": "noite (começo da noite)",
            "packed": "lotado",
            "more": "mais",
            "expensive": "caro(a)",
            "rush hour": "hora do rush"
          }
        },
        {
          "title": "Mind the gap",
          "imageDescription": "Plataforma do metrô com a famosa frase MIND THE GAP pintada no chão; escada rolante comprida com pessoas paradas à direita e outras subindo pela esquerda",
          "image": LONA1.Lon02P3,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon02P3.mp3"),
          "audioDurationMs": 25680,
          "blocks": [
            {
              "kind": "p",
              "text": "On the platform, a voice says: \"Mind_the_gap between the train and the platform.\" Some platforms are curved, so there's a big space."
            },
            {
              "kind": "p",
              "text": "On the escalators, stand_on_the_right and walk on the left. Londoners get very annoyed when tourists block the left side!"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "Does the Tube run all night?"
                },
                {
                  "who": "Priya",
                  "text": "Only some lines, on Friday and Saturday nights. It's called the Night Tube. Other nights, take a night_bus."
                }
              ]
            }
          ],
          "glossary": {
            "mind the gap": "cuidado com o vão",
            "stand on the right": "fique parado do lado direito",
            "night bus": "ônibus noturno"
          },
          "dictionary": {
            "on": "em / no / na",
            "the": "o / a / os / as",
            "platform": "plataforma",
            "a": "um / uma",
            "voice": "voz",
            "says": "diz",
            "mind": "cuidado com (mind the gap)",
            "gap": "vão / espaço",
            "between": "entre",
            "train": "trem",
            "and": "e",
            "some": "alguns / algumas",
            "platforms": "plataformas",
            "are": "são / estão",
            "curved": "curvas",
            "so": "então / tão",
            "there's": "tem / há",
            "big": "grande",
            "space": "espaço",
            "escalators": "escadas rolantes",
            "stand": "fique / ficar (em pé)",
            "right": "direita / certo",
            "walk": "andar / caminhar",
            "left": "esquerda",
            "londoners": "londrinos",
            "get": "pegar / conseguir / chegar",
            "very": "muito",
            "annoyed": "irritados",
            "when": "quando",
            "tourists": "turistas",
            "block": "quarteirão",
            "side": "lado",
            "does": "(auxiliar de pergunta, sem tradução)",
            "tube": "metrô de Londres (the Tube)",
            "run": "funciona / roda",
            "all": "todo(a) / tudo",
            "night": "noite",
            "only": "só / apenas",
            "lines": "linhas",
            "friday": "sexta-feira",
            "saturday": "sábado",
            "nights": "noites",
            "it's": "é / está",
            "called": "chamado(a)",
            "other": "outro(a)",
            "take": "pegar / tomar",
            "bus": "ônibus",
            "mind the gap": "cuidado com o vão",
            "stand on the right": "fique parado do lado direito",
            "night bus": "ônibus noturno"
          }
        }
      ],
      "questions": [
        {
          "id": "LON02-E01",
          "part": 0,
          "type": "choice",
          "before": "Touch in at the start and touch ",
          "after": " at the end.",
          "options": [
            "off",
            "out",
            "down"
          ],
          "correctAnswer": "out",
          "hint": "Na saída também encosta o cartão.",
          "explanation": "Isso! **Touch out** = encostar na saída.",
          "correction": "É **out**: touch out na saída."
        },
        {
          "id": "LON02-E02",
          "part": 0,
          "type": "choice",
          "before": "If you don't touch out, you pay the ",
          "after": " fare.",
          "options": [
            "maximum",
            "minimum",
            "free"
          ],
          "correctAnswer": "maximum",
          "hint": "É a punição por esquecer.",
          "explanation": "Certo! Você paga a tarifa **maximum** (máxima).",
          "correction": "É **maximum**: sem touch out, você paga o máximo."
        },
        {
          "id": "LON02-E03",
          "part": 0,
          "type": "type",
          "before": "In zones 1 and 2, you never pay more than £8.90 a ",
          "after": ".",
          "answer": "day",
          "hint": "É o limite diário.",
          "explanation": "Isso! £8,90 por **day** (dia).",
          "correction": "A resposta é **day**."
        },
        {
          "id": "LON02-E04",
          "part": 0,
          "type": "listen",
          "say": "Touch in at the start and touch out at the end.",
          "options": [
            "Touch in at the start and tap out at the end.",
            "Touch in at the start and touch out at the end.",
            "Touch in at the stop and touch out at the end."
          ],
          "correctAnswer": "Touch in at the start and touch out at the end.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A regra de ouro da Priya.",
          "explanation": "Isso! Entrada e saída.",
          "correction": "Você ouviu: **Touch in at the start and touch out at the end.**"
        },
        {
          "id": "LON02-E05",
          "part": 0,
          "type": "match",
          "pairs": [
            [
              "touch in",
              "encostar na entrada"
            ],
            [
              "touch out",
              "encostar na saída"
            ],
            [
              "daily cap",
              "limite diário"
            ],
            [
              "fare",
              "tarifa"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Palavras da parte 1.",
          "explanation": "Perfeito!",
          "correction": "touch in = **encostar na entrada** · touch out = **encostar na saída** · daily cap = **limite diário** · fare = **tarifa**"
        },
        {
          "id": "LON02-E06",
          "part": 1,
          "type": "choice",
          "before": "The Central line is ",
          "after": ".",
          "options": [
            "red",
            "light blue",
            "dark blue"
          ],
          "correctAnswer": "red",
          "hint": "Cada linha tem uma cor.",
          "explanation": "Isso! A Central line é **red** (vermelha).",
          "correction": "É **red**: Central = vermelha, Victoria = azul-claro."
        },
        {
          "id": "LON02-E07",
          "part": 1,
          "type": "choice",
          "before": "\"Northbound\" means the train goes ",
          "after": ".",
          "options": [
            "south",
            "to the airport",
            "north"
          ],
          "correctAnswer": "north",
          "hint": "Bound = em direção a.",
          "explanation": "Certo! **Northbound** = sentido norte.",
          "correction": "É **north**: northbound = sentido norte."
        },
        {
          "id": "LON02-E08",
          "part": 1,
          "type": "build",
          "prompt": "Qual linha vai para Oxford Circus?",
          "answer": [
            "Which",
            "line",
            "goes",
            "to",
            "Oxford",
            "Circus"
          ],
          "bank": [
            "to",
            "goes",
            "what",
            "go",
            "line",
            "Which",
            "Oxford",
            "Circus"
          ],
          "hint": "Qual = **which** · vai = **goes**.",
          "explanation": "Muito bem! **Which line goes to Oxford Circus?**",
          "correction": "A frase certa é **Which line goes to Oxford Circus?**"
        },
        {
          "id": "LON02-E09",
          "part": 1,
          "type": "listen",
          "say": "It's packed, and it's more expensive.",
          "options": [
            "It's packed, and it's more expensive.",
            "It's parked, and it's more expensive.",
            "It's packed, and it's less expensive."
          ],
          "correctAnswer": "It's packed, and it's more expensive.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A Priya fala do horário de pico.",
          "explanation": "Isso! **Packed** = lotado.",
          "correction": "Você ouviu: **It's packed, and it's more expensive.**"
        },
        {
          "id": "LON02-E10",
          "part": 2,
          "type": "choice",
          "before": "\"Mind the gap\" means: be careful with the space between the train and the ",
          "after": ".",
          "options": [
            "door",
            "platform",
            "seat"
          ],
          "correctAnswer": "platform",
          "hint": "O vão entre o trem e...",
          "explanation": "Isso! A **platform** (plataforma).",
          "correction": "É **platform**."
        },
        {
          "id": "LON02-E11",
          "part": 2,
          "type": "type",
          "before": "On the escalators, stand on the right and walk on the ",
          "after": ".",
          "answer": "left",
          "hint": "Quem tem pressa passa pela ___.",
          "explanation": "Certo! Ande pela **left** (esquerda).",
          "correction": "A resposta é **left**."
        },
        {
          "id": "LON02-E12",
          "part": 2,
          "type": "choice",
          "before": "The Night Tube runs on ",
          "after": " nights.",
          "options": [
            "every",
            "Sunday",
            "Friday and Saturday"
          ],
          "correctAnswer": "Friday and Saturday",
          "hint": "Só algumas linhas, no fim de semana.",
          "explanation": "Isso! **Friday and Saturday** (sexta e sábado).",
          "correction": "É **Friday and Saturday**."
        },
        {
          "id": "LON02-E13",
          "part": 2,
          "type": "listen",
          "say": "Mind the gap between the train and the platform.",
          "options": [
            "Mind the gap between the trains and the platforms.",
            "Mind the gap between the train and the platform.",
            "Mind the cap between the train and the platform."
          ],
          "correctAnswer": "Mind the gap between the train and the platform.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A voz mais famosa de Londres.",
          "explanation": "Isso! **Mind the gap!**",
          "correction": "Você ouviu: **Mind the gap between the train and the platform.**"
        },
        {
          "id": "LON02-E14",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "mind the gap",
              "cuidado com o vão"
            ],
            [
              "packed",
              "lotado"
            ],
            [
              "northbound",
              "sentido norte"
            ],
            [
              "escalator",
              "escada rolante"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Você já anda no Tube como londrino.",
          "correction": "mind the gap = **cuidado com o vão** · packed = **lotado** · northbound = **sentido norte** · escalator = **escada rolante**"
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
