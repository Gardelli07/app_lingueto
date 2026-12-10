import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { LONA1 } from "../../../../util/images";

// London (Viagem, Set 3) · Aula 1 — "Arriving: The ETA and Heathrow" (A0-A1).
// Roteiro do chefe (aulas_viagem_LONDON_set03a03.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: Antes de viajar: o ETA (autorização eletrônica de viagem) obrigatório para brasileiros, pedido no app ou no site do governo. Na chegada: a fronteira (UK Border) e as três formas de ir de Heathrow ao centro: Piccadilly line (£5,90, a mais barata), Elizabeth line (£15,50) e Heathrow Express (a mais rápida e a mais cara).
// Audios das partes em mp3/LON/A0-A1 (Lon01P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/LON/A0-A1 (mapa LONA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Arriving: The ETA and Heathrow",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "The ETA",
          "imageDescription": "Bia no sofá em São Paulo com o celular, preenchendo o formulário do ETA do Reino Unido num app, com o passaporte brasileiro na mão",
          "image": LONA1.Lon01P1,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon01P1.mp3"),
          "audioDurationMs": 36720,
          "blocks": [
            {
              "kind": "p",
              "text": "Lucas and Bia's next trip is London! But before they buy the tickets, Bia reads something important."
            },
            {
              "kind": "ad",
              "badge": "UK GOVERNMENT",
              "title": "ELECTRONIC TRAVEL AUTHORISATION (ETA)",
              "text": "Brazilian visitors need an ETA before they travel.\nApply on the UK ETA app or on GOV.UK.\nYou need your passport and a photo of your face.\nPrice: £20. No ETA, no flight!"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Bia",
                  "text": "Lucas, we need an ETA for the UK. Without it, we can't get_on the plane."
                },
                {
                  "who": "Lucas",
                  "text": "Is it a visa?"
                },
                {
                  "who": "Bia",
                  "text": "No, it's an authorisation. It's online and it's quick. Let's apply today!"
                }
              ]
            }
          ],
          "glossary": {
            "get on": "embarcar / entrar"
          },
          "dictionary": {
            "lucas": "Lucas",
            "and": "e",
            "bia's": "da Bia",
            "next": "próximo(a)",
            "trip": "viagem",
            "is": "é / está",
            "london": "Londres",
            "but": "mas",
            "before": "antes (de)",
            "they": "eles / elas",
            "buy": "comprar",
            "the": "o / a / os / as",
            "tickets": "bilhetes / ingressos",
            "bia": "Bia",
            "reads": "lê",
            "something": "alguma coisa",
            "important": "importante",
            "electronic": "eletrônica",
            "travel": "viajam / viajar",
            "authorisation": "autorização",
            "eta": "ETA (autorização eletrônica de viagem)",
            "brazilian": "brasileiro(a)",
            "visitors": "visitantes",
            "need": "precisam / precisar",
            "an": "um / uma",
            "apply": "pedir / solicitar",
            "on": "em / no / na",
            "uk": "Reino Unido (UK)",
            "app": "aplicativo",
            "or": "ou",
            "gov.uk": "GOV.UK (site do governo britânico)",
            "you": "você / vocês",
            "your": "seu / sua / de vocês",
            "passport": "passaporte",
            "a": "um / uma",
            "photo": "foto",
            "of": "de",
            "face": "rosto",
            "price": "preço",
            "20": "£ 20 (libras)",
            "no": "não / nenhum",
            "flight": "voo",
            "we": "nós / a gente",
            "for": "para / por",
            "without": "sem",
            "it": "isso / ele / ela",
            "can't": "não pode / não consigo",
            "get": "pegar / conseguir / chegar",
            "plane": "avião",
            "visa": "visto",
            "it's": "é / está",
            "online": "online / pela internet",
            "quick": "rápido",
            "let's": "vamos",
            "today": "hoje",
            "get on": "embarcar / entrar"
          }
        },
        {
          "title": "At the border",
          "imageDescription": "Saguão de chegada do aeroporto de Heathrow, fila na imigração com placas roxas 'UK Border'; um agente britânico conversando com Lucas no guichê",
          "image": LONA1.Lon01P2,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon01P2.mp3"),
          "audioDurationMs": 23920,
          "blocks": [
            {
              "kind": "p",
              "text": "They land at Heathrow, the biggest airport in London. At the UK Border, an officer looks at Lucas's passport."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Officer",
                  "text": "Good morning. What's the purpose of your visit?"
                },
                {
                  "who": "Lucas",
                  "text": "Tourism. We're on_holiday for ten days."
                },
                {
                  "who": "Officer",
                  "text": "And where are you staying?"
                },
                {
                  "who": "Lucas",
                  "text": "At a hotel near King's Cross."
                },
                {
                  "who": "Officer",
                  "text": "Lovely. Enjoy_your_stay."
                }
              ]
            },
            {
              "kind": "p",
              "text": "In the UK, people say \"holiday\", not \"vacation\"."
            }
          ],
          "glossary": {
            "on holiday": "de férias",
            "enjoy your stay": "aproveite a estadia"
          },
          "dictionary": {
            "they": "eles / elas",
            "land": "pousam / chegam (de avião)",
            "at": "em / no / na / às",
            "heathrow": "Heathrow (aeroporto)",
            "the": "o / a / os / as",
            "biggest": "maior",
            "airport": "aeroporto",
            "in": "em / no / na",
            "london": "Londres",
            "uk": "Reino Unido (UK)",
            "border": "fronteira",
            "an": "um / uma",
            "officer": "agente / policial",
            "looks": "olha",
            "lucas's": "do Lucas",
            "passport": "passaporte",
            "good": "bom / boa",
            "morning": "manhã",
            "what's": "o que é",
            "purpose": "motivo / propósito",
            "of": "de",
            "your": "seu / sua / de vocês",
            "visit": "visita",
            "tourism": "turismo",
            "we're": "nós estamos",
            "on": "em / no / na",
            "holiday": "férias (britânico)",
            "for": "para / por",
            "ten": "dez",
            "days": "dias",
            "and": "e",
            "where": "onde",
            "are": "são / estão",
            "you": "você / vocês",
            "staying": "ficando / hospedados",
            "a": "um / uma",
            "hotel": "hotel",
            "near": "perto (de)",
            "king's": "King's (King's Cross, estação)",
            "cross": "atravessar",
            "lovely": "ótimo / que bom / lindo",
            "enjoy": "aproveite / aproveitar",
            "stay": "fique / ficar",
            "people": "pessoas",
            "say": "dizer / diga",
            "not": "não",
            "vacation": "férias (americano)",
            "on holiday": "de férias",
            "enjoy your stay": "aproveite a estadia"
          }
        },
        {
          "title": "Into London",
          "imageDescription": "Placas dentro do aeroporto de Heathrow mostrando 'Underground (Piccadilly line)', 'Elizabeth line' e 'Heathrow Express'; Lucas e Bia com malas decidindo",
          "image": LONA1.Lon01P3,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon01P3.mp3"),
          "audioDurationMs": 31520,
          "blocks": [
            {
              "kind": "p",
              "text": "There are three trains from Heathrow to central London."
            },
            {
              "kind": "ad",
              "badge": "HEATHROW",
              "title": "TRAINS TO CENTRAL LONDON",
              "text": "Piccadilly line (the Tube) – £5.90 – about 50 minutes\nElizabeth line – £15.50 – about 30 minutes\nHeathrow Express – the fastest and the most expensive – 15 minutes to Paddington"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "Our hotel is near King's Cross. The Piccadilly line goes there."
                },
                {
                  "who": "Bia",
                  "text": "And it's the cheapest. Just tap your card at the barrier."
                },
                {
                  "who": "Lucas",
                  "text": "Brilliant! London, here_we_come!"
                }
              ]
            }
          ],
          "glossary": {
            "here we come": "lá vamos nós"
          },
          "dictionary": {
            "there": "lá / ali",
            "are": "são / estão",
            "three": "três",
            "trains": "trens",
            "from": "de / desde",
            "heathrow": "Heathrow (aeroporto)",
            "to": "para / a",
            "central": "central",
            "london": "Londres",
            "piccadilly": "Piccadilly (linha do metrô / Piccadilly Circus)",
            "line": "fila / linha",
            "the": "o / a / os / as",
            "tube": "metrô de Londres (the Tube)",
            "5.90": "£ 5,90 (libras)",
            "about": "cerca de / sobre",
            "50": "50",
            "minutes": "minutos",
            "elizabeth": "Elizabeth (Elizabeth line)",
            "15.50": "£ 15,50 (libras)",
            "30": "30",
            "express": "expresso (para só nas estações grandes)",
            "fastest": "o mais rápido",
            "and": "e",
            "most": "a maioria (de)",
            "expensive": "caro(a)",
            "15": "15",
            "paddington": "Paddington (estação)",
            "our": "nosso(a)",
            "hotel": "hotel",
            "is": "é / está",
            "near": "perto (de)",
            "king's": "King's (King's Cross, estação)",
            "cross": "atravessar",
            "goes": "vai",
            "it's": "é / está",
            "cheapest": "o mais barato",
            "just": "só / apenas",
            "tap": "encostar (o cartão)",
            "your": "seu / sua / de vocês",
            "card": "cartão",
            "at": "em / no / na / às",
            "barrier": "catraca",
            "brilliant": "ótimo / demais (muito britânico)",
            "here": "aqui",
            "we": "nós / a gente",
            "come": "vir (come on = anda logo)",
            "here we come": "lá vamos nós"
          }
        }
      ],
      "questions": [
        {
          "id": "LON01-E01",
          "part": 0,
          "type": "choice",
          "before": "Brazilian visitors need an ",
          "after": " before they travel to the UK.",
          "options": [
            "MetroCard",
            "ESTA",
            "ETA"
          ],
          "correctAnswer": "ETA",
          "hint": "É a autorização eletrônica do Reino Unido.",
          "explanation": "Isso! O **ETA** (Electronic Travel Authorisation).",
          "correction": "É **ETA**: sem ele, você não embarca para o Reino Unido."
        },
        {
          "id": "LON01-E02",
          "part": 0,
          "type": "choice",
          "before": "The ETA costs ",
          "after": ".",
          "options": [
            "£20",
            "£5.90",
            "free"
          ],
          "correctAnswer": "£20",
          "hint": "Olhe o card do governo.",
          "explanation": "Certo! Custa **£20**.",
          "correction": "É **£20** (vinte libras)."
        },
        {
          "id": "LON01-E03",
          "part": 0,
          "type": "type",
          "before": "Without the ETA, we can't get ",
          "after": " the plane.",
          "answer": "on",
          "hint": "Get ___ the plane = embarcar.",
          "explanation": "Isso! **Get on** = entrar / embarcar.",
          "correction": "A resposta é **on**: get on the plane = embarcar."
        },
        {
          "id": "LON01-E04",
          "part": 0,
          "type": "listen",
          "say": "It's online and it's quick.",
          "options": [
            "It's on time and it's quick.",
            "It's online and it's quick.",
            "It's online and it's cheap."
          ],
          "correctAnswer": "It's online and it's quick.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A Bia explica o ETA.",
          "explanation": "Isso! Online e rápido.",
          "correction": "Você ouviu: **It's online and it's quick.**"
        },
        {
          "id": "LON01-E05",
          "part": 1,
          "type": "choice",
          "before": "\"What's the purpose of your visit?\" The answer is: \"",
          "after": ".\"",
          "options": [
            "Tourism",
            "Ten days",
            "King's Cross"
          ],
          "correctAnswer": "Tourism",
          "hint": "Purpose = motivo da viagem.",
          "explanation": "Isso! **Tourism** = turismo.",
          "correction": "É **Tourism**: purpose = o motivo da visita."
        },
        {
          "id": "LON01-E06",
          "part": 1,
          "type": "choice",
          "before": "In the UK, people say \"holiday\", not \"",
          "after": "\".",
          "options": [
            "travel",
            "vacation",
            "trip"
          ],
          "correctAnswer": "vacation",
          "hint": "É a palavra americana para férias.",
          "explanation": "Certo! Britânico: **holiday** · americano: **vacation**.",
          "correction": "É **vacation**: na Inglaterra se diz holiday."
        },
        {
          "id": "LON01-E07",
          "part": 1,
          "type": "build",
          "prompt": "Estamos de férias por dez dias.",
          "answer": [
            "We're",
            "on",
            "holiday",
            "for",
            "ten",
            "days"
          ],
          "bank": [
            "ten",
            "days",
            "holiday",
            "on",
            "in",
            "vacation",
            "for",
            "We're"
          ],
          "hint": "De férias = **on holiday**.",
          "explanation": "Muito bem! **We're on holiday for ten days.**",
          "correction": "A frase certa é **We're on holiday for ten days.**"
        },
        {
          "id": "LON01-E08",
          "part": 1,
          "type": "listen",
          "say": "Where are you staying?",
          "options": [
            "Where are you going?",
            "When are you staying?",
            "Where are you staying?"
          ],
          "correctAnswer": "Where are you staying?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "O agente quer saber o hotel.",
          "explanation": "Isso! **Where are you staying?** = Onde vocês vão ficar?",
          "correction": "Você ouviu: **Where are you staying?**"
        },
        {
          "id": "LON01-E09",
          "part": 1,
          "type": "match",
          "pairs": [
            [
              "officer",
              "agente"
            ],
            [
              "purpose",
              "motivo"
            ],
            [
              "lovely",
              "ótimo / que bom"
            ],
            [
              "stay",
              "estadia"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Palavras da fronteira.",
          "explanation": "Perfeito!",
          "correction": "officer = **agente** · purpose = **motivo** · lovely = **ótimo / que bom** · stay = **estadia**"
        },
        {
          "id": "LON01-E10",
          "part": 2,
          "type": "choice",
          "before": "The cheapest train from Heathrow is the ",
          "after": " line.",
          "options": [
            "Elizabeth",
            "Express",
            "Piccadilly"
          ],
          "correctAnswer": "Piccadilly",
          "hint": "Custa £5,90.",
          "explanation": "Isso! A **Piccadilly** line, do metrô (the Tube).",
          "correction": "É **Piccadilly**: £5,90."
        },
        {
          "id": "LON01-E11",
          "part": 2,
          "type": "choice",
          "before": "The fastest train is the ",
          "after": ".",
          "options": [
            "Heathrow Express",
            "Piccadilly line",
            "Elizabeth line"
          ],
          "correctAnswer": "Heathrow Express",
          "hint": "15 minutos até Paddington.",
          "explanation": "Certo! O **Heathrow Express**, o mais caro também.",
          "correction": "É o **Heathrow Express**."
        },
        {
          "id": "LON01-E12",
          "part": 2,
          "type": "type",
          "before": "Just tap your card at the ",
          "after": ".",
          "answer": "barrier",
          "hint": "Em Londres, a catraca se chama ___.",
          "explanation": "Isso! **Barrier** = catraca.",
          "correction": "A resposta é **barrier** (catraca)."
        },
        {
          "id": "LON01-E13",
          "part": 2,
          "type": "listen",
          "say": "Brilliant! London, here we come!",
          "options": [
            "Brilliant! London, here we go!",
            "Brilliant! London, here we come!",
            "Brilliant! London, we're home!"
          ],
          "correctAnswer": "Brilliant! London, here we come!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A empolgação do Lucas.",
          "explanation": "Isso! **Brilliant** = ótimo, demais (muito britânico!).",
          "correction": "Você ouviu: **Brilliant! London, here we come!**"
        },
        {
          "id": "LON01-E14",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "the Tube",
              "o metrô de Londres"
            ],
            [
              "holiday",
              "férias"
            ],
            [
              "brilliant",
              "ótimo"
            ],
            [
              "cheapest",
              "o mais barato"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Bem-vindos a Londres.",
          "correction": "the Tube = **o metrô de Londres** · holiday = **férias** · brilliant = **ótimo** · cheapest = **o mais barato**"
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
