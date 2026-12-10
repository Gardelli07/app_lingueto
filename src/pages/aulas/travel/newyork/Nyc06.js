import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { NYCA1 } from "../../../../util/images";

// New York (Viagem, Set 2) · Aula 6 — "Broadway" (A0-A1).
// Roteiro do chefe (aulas_viagem_NEW YORK2.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: Como ver um musical da Broadway pagando menos: a TKTS embaixo da escadaria vermelha da Times Square (até 50% de desconto, mesmo dia e matinê do dia seguinte), a loteria digital e os rush tickets; e como é no teatro: matinê, sem traje especial, o Playbill, o intervalo e celular desligado.
// Audios das partes em mp3/NYC/A0-A1 (Nyc06P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/NYC/A0-A1 (mapa NYCA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Broadway",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "The TKTS booth",
          "imageDescription": "A escadaria vermelha da Times Square com a bilheteria TKTS embaixo e um telão com nomes de musicais e descontos; fila de turistas",
          "image": NYCA1.Nyc06P1,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc06P1.mp3"),
          "audioDurationMs": 27600,
          "blocks": [
            {
              "kind": "p",
              "text": "Bia wants to see a Broadway musical, but the tickets are expensive. Nia knows a secret."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Nia",
                  "text": "Go to the TKTS booth, under the red steps in Times Square. It has tickets for today's shows, up to half_price."
                },
                {
                  "who": "Bia",
                  "text": "Only for today?"
                },
                {
                  "who": "Nia",
                  "text": "For today, and for tomorrow's matinees. Check the TKTS app first, so you know what's on_sale."
                }
              ]
            },
            {
              "kind": "p",
              "text": "There's a long line, but Lucas and Bia wait. After forty minutes, they get two tickets at half_price!"
            }
          ],
          "glossary": {
            "half price": "metade do preço",
            "on sale": "à venda / em promoção"
          },
          "dictionary": {
            "bia": "Bia",
            "wants": "quer",
            "to": "para / a",
            "see": "ver",
            "a": "um / uma",
            "broadway": "Broadway (região dos teatros)",
            "musical": "musical",
            "but": "mas",
            "the": "o / a / os / as",
            "tickets": "bilhetes / ingressos",
            "are": "são / estão",
            "expensive": "caro(a)",
            "nia": "Nia",
            "knows": "sabe / conhece",
            "secret": "segredo",
            "go": "ir / vão",
            "tkts": "TKTS (bilheteria de descontos)",
            "booth": "cabine / guichê",
            "under": "embaixo de",
            "red": "vermelho(a)",
            "steps": "degraus / escadaria",
            "in": "em / no / na",
            "times": "vezes (Times Square = a praça)",
            "square": "praça",
            "it": "isso / ele / ela",
            "has": "tem",
            "for": "para / por",
            "today's": "de hoje",
            "shows": "espetáculos",
            "up": "para cima (go up = subir)",
            "half": "metade",
            "price": "preço",
            "only": "só / apenas",
            "today": "hoje",
            "and": "e",
            "tomorrow's": "de amanhã",
            "matinees": "matinês (sessões da tarde)",
            "check": "verifique / olhe",
            "app": "aplicativo",
            "first": "primeiro(a)",
            "so": "então / tão",
            "you": "você / vocês",
            "know": "saber / sabe",
            "what's": "o que é",
            "on": "em / no / na",
            "sale": "venda (on sale = à venda)",
            "there's": "tem / há",
            "long": "longo(a) / comprida",
            "line": "fila / linha",
            "lucas": "Lucas",
            "wait": "esperam / esperar",
            "after": "depois de",
            "forty": "quarenta",
            "minutes": "minutos",
            "they": "eles / elas",
            "get": "pegar / conseguir / chegar",
            "two": "dois / duas",
            "at": "em / no / na / às",
            "half price": "metade do preço",
            "on sale": "à venda / em promoção"
          }
        },
        {
          "title": "Lottery and rush",
          "imageDescription": "Bia olhando o celular com a tela de uma loteria de ingressos; ao lado, a bilheteria de um teatro da Broadway às 10 da manhã com fila",
          "image": NYCA1.Nyc06P2,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc06P2.mp3"),
          "audioDurationMs": 21200,
          "blocks": [
            {
              "kind": "p",
              "text": "There are two more cheap ways to get tickets."
            },
            {
              "kind": "ad",
              "badge": "CHEAP TICKETS",
              "title": "BROADWAY",
              "text": "Digital lottery: enter online, and if you win, you can buy cheap tickets.\nRush tickets: go to the box_office when it opens. Cheap tickets for today, but only a few."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "Did you win the lottery?"
                },
                {
                  "who": "Bia",
                  "text": "No... I lost again."
                },
                {
                  "who": "Lucas",
                  "text": "Don't give_up. Try again tomorrow!"
                }
              ]
            }
          ],
          "glossary": {
            "box office": "bilheteria do teatro",
            "give up": "desistir"
          },
          "dictionary": {
            "there": "lá / ali",
            "are": "são / estão",
            "two": "dois / duas",
            "more": "mais",
            "cheap": "barato(a)",
            "ways": "lados / direções",
            "to": "para / a",
            "get": "pegar / conseguir / chegar",
            "tickets": "bilhetes / ingressos",
            "broadway": "Broadway (região dos teatros)",
            "digital": "digital",
            "lottery": "loteria / sorteio",
            "enter": "entrar / se inscrever",
            "online": "online / pela internet",
            "and": "e",
            "if": "se",
            "you": "você / vocês",
            "win": "ganhar / ganha",
            "can": "pode / podemos / consegue",
            "buy": "comprar",
            "rush": "correria (rush tickets = ingressos de última hora)",
            "go": "ir / vão",
            "the": "o / a / os / as",
            "box": "caixa (box office = bilheteria)",
            "office": "escritório (ticket office = bilheteria)",
            "when": "quando",
            "it": "isso / ele / ela",
            "opens": "abre",
            "for": "para / por",
            "today": "hoje",
            "but": "mas",
            "only": "só / apenas",
            "a": "um / uma",
            "few": "poucos",
            "did": "(auxiliar do passado, sem tradução)",
            "no": "não / nenhum",
            "i": "eu",
            "lost": "perdi / perdeu",
            "again": "de novo",
            "don't": "não",
            "give": "dar (give back = devolver · give up = desistir)",
            "up": "para cima (go up = subir)",
            "try": "tente / tentar",
            "tomorrow": "amanhã",
            "box office": "bilheteria do teatro",
            "give up": "desistir"
          }
        },
        {
          "title": "At the theater",
          "imageDescription": "Interior dourado de um teatro da Broadway, com cortina vermelha; Lucas de calça jeans segurando um livreto amarelo (Playbill)",
          "image": NYCA1.Nyc06P3,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc06P3.mp3"),
          "audioDurationMs": 22560,
          "blocks": [
            {
              "kind": "p",
              "text": "A matinee is a show in the afternoon, usually on Wednesday, Saturday and Sunday. There is no dress_code. Jeans are fine!"
            },
            {
              "kind": "p",
              "text": "At the door, they get a free Playbill, the little yellow book about the show. In the middle of the show, there's a break of fifteen minutes: the intermission."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Usher",
                  "text": "Please turn_off your phones. No photos or videos during the show."
                },
                {
                  "who": "Bia",
                  "text": "This is a dream. Thank you, Lucas!"
                }
              ]
            }
          ],
          "glossary": {
            "dress code": "traje obrigatório",
            "turn off": "desligar"
          },
          "dictionary": {
            "a": "um / uma",
            "matinee": "matinê (sessão da tarde)",
            "is": "é / está",
            "show": "espetáculo / show",
            "in": "em / no / na",
            "the": "o / a / os / as",
            "afternoon": "tarde",
            "usually": "normalmente",
            "on": "em / no / na",
            "wednesday": "quarta-feira",
            "saturday": "sábado",
            "and": "e",
            "sunday": "domingo",
            "there": "lá / ali",
            "no": "não / nenhum",
            "dress": "roupa (dress code = traje obrigatório)",
            "code": "código (dress code = traje obrigatório)",
            "jeans": "jeans",
            "are": "são / estão",
            "fine": "ok / tudo bem",
            "at": "em / no / na / às",
            "door": "porta",
            "they": "eles / elas",
            "get": "pegar / conseguir / chegar",
            "free": "grátis / livre",
            "playbill": "Playbill (livreto do espetáculo)",
            "little": "pequeno(a)",
            "yellow": "amarelo(s)",
            "book": "reservar / livro",
            "about": "cerca de / sobre",
            "middle": "meio",
            "of": "de",
            "there's": "tem / há",
            "break": "intervalo / pausa",
            "fifteen": "quinze",
            "minutes": "minutos",
            "intermission": "intervalo",
            "please": "por favor",
            "turn": "vez",
            "off": "fora (get off = descer)",
            "your": "seu / sua / de vocês",
            "phones": "celulares",
            "photos": "fotos",
            "or": "ou",
            "videos": "vídeos",
            "during": "durante",
            "this": "isto / este / esta",
            "dream": "sonho",
            "thank": "agradecer (thank you = obrigado)",
            "you": "você / vocês",
            "lucas": "Lucas",
            "dress code": "traje obrigatório",
            "turn off": "desligar"
          }
        }
      ],
      "questions": [
        {
          "id": "NYC06-E01",
          "part": 0,
          "type": "choice",
          "before": "The TKTS booth is under the ",
          "after": " steps in Times Square.",
          "options": [
            "yellow",
            "red",
            "white"
          ],
          "correctAnswer": "red",
          "hint": "É a escadaria famosa da Times Square.",
          "explanation": "Isso! A TKTS fica embaixo da escadaria **red** (vermelha).",
          "correction": "É **red**: a TKTS fica embaixo da escadaria vermelha."
        },
        {
          "id": "NYC06-E02",
          "part": 0,
          "type": "choice",
          "before": "TKTS has tickets for today's shows and for tomorrow's ",
          "after": ".",
          "options": [
            "matinees",
            "lotteries",
            "trains"
          ],
          "correctAnswer": "matinees",
          "hint": "Além dos shows de hoje, a TKTS vende as sessões da tarde de amanhã.",
          "explanation": "Certo! Hoje e as **matinees** (sessões da tarde) de amanhã.",
          "correction": "É **matinees**: a TKTS vende shows de hoje e matinês de amanhã."
        },
        {
          "id": "NYC06-E03",
          "part": 0,
          "type": "listen",
          "say": "Check the app first.",
          "options": [
            "Check the map first.",
            "Check the app last.",
            "Check the app first."
          ],
          "correctAnswer": "Check the app first.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A Nia diz para olhar o aplicativo antes de ir.",
          "explanation": "Isso! **Check the app first** = veja o app antes.",
          "correction": "Você ouviu: **Check the app first.**"
        },
        {
          "id": "NYC06-E04",
          "part": 0,
          "type": "type",
          "before": "They get two tickets at ",
          "after": " price!",
          "answer": "half",
          "hint": "Metade = ___.",
          "explanation": "Isso! **Half price** = metade do preço.",
          "correction": "A resposta é **half**: half price = metade do preço."
        },
        {
          "id": "NYC06-E05",
          "part": 0,
          "type": "build",
          "prompt": "Eu quero ver um musical da Broadway.",
          "answer": [
            "I",
            "want",
            "to",
            "see",
            "a",
            "Broadway",
            "musical"
          ],
          "bank": [
            "want",
            "see",
            "watch",
            "a",
            "musical",
            "to",
            "wants",
            "I",
            "Broadway"
          ],
          "hint": "Eu quero = **I want** · ver = **to see**.",
          "explanation": "Muito bem! **I want to see a Broadway musical.**",
          "correction": "A frase certa é **I want to see a Broadway musical.**"
        },
        {
          "id": "NYC06-E06",
          "part": 1,
          "type": "choice",
          "before": "For rush tickets, go to the ",
          "after": " when it opens.",
          "options": [
            "box office",
            "subway",
            "hotel"
          ],
          "correctAnswer": "box office",
          "hint": "É a bilheteria do próprio teatro.",
          "explanation": "Exato! **Box office** = bilheteria do teatro.",
          "correction": "É **box office**: a bilheteria do teatro, quando ela abre."
        },
        {
          "id": "NYC06-E07",
          "part": 1,
          "type": "choice",
          "before": "In the digital lottery, you enter ",
          "after": ".",
          "options": [
            "at the door",
            "by phone call",
            "online"
          ],
          "correctAnswer": "online",
          "hint": "Você se inscreve pela internet.",
          "explanation": "Certo! A loteria é **online**.",
          "correction": "É **online**: você se inscreve pela internet e, se ganhar, compra barato."
        },
        {
          "id": "NYC06-E08",
          "part": 1,
          "type": "listen",
          "say": "Don't give up. Try again tomorrow!",
          "options": [
            "Don't get up. Try again tomorrow!",
            "Don't give up. Try again tomorrow!",
            "Don't give up. Try again today!"
          ],
          "correctAnswer": "Don't give up. Try again tomorrow!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "O Lucas anima a Bia.",
          "explanation": "Isso! **Don't give up** = não desista.",
          "correction": "Você ouviu: **Don't give up. Try again tomorrow!**"
        },
        {
          "id": "NYC06-E09",
          "part": 1,
          "type": "match",
          "pairs": [
            [
              "lottery",
              "loteria / sorteio"
            ],
            [
              "win",
              "ganhar"
            ],
            [
              "lose",
              "perder"
            ],
            [
              "try again",
              "tentar de novo"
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
          "correction": "lottery = **loteria / sorteio** · win = **ganhar** · lose = **perder** · try again = **tentar de novo**"
        },
        {
          "id": "NYC06-E10",
          "part": 2,
          "type": "choice",
          "before": "A matinee is a show in the ",
          "after": ".",
          "options": [
            "morning",
            "afternoon",
            "night"
          ],
          "correctAnswer": "afternoon",
          "hint": "Matinê = sessão da tarde.",
          "explanation": "Isso! **Matinee** = sessão à tarde.",
          "correction": "É **afternoon**: matinee = sessão da tarde."
        },
        {
          "id": "NYC06-E11",
          "part": 2,
          "type": "type",
          "before": "There is no dress ",
          "after": ". Jeans are fine!",
          "answer": "code",
          "hint": "Dress ___ = traje obrigatório.",
          "explanation": "Certo! **No dress code** = pode ir de jeans.",
          "correction": "A resposta é **code**: dress code = traje obrigatório."
        },
        {
          "id": "NYC06-E12",
          "part": 2,
          "type": "choice",
          "before": "The break in the middle of the show is the ",
          "after": ".",
          "options": [
            "matinee",
            "Playbill",
            "intermission"
          ],
          "correctAnswer": "intermission",
          "hint": "São 15 minutos no meio do musical.",
          "explanation": "Isso! **Intermission** = intervalo.",
          "correction": "É **intermission** (intervalo). Playbill é o livrinho amarelo do espetáculo."
        },
        {
          "id": "NYC06-E13",
          "part": 2,
          "type": "build",
          "prompt": "Por favor, desliguem os celulares.",
          "answer": [
            "Please",
            "turn",
            "off",
            "your",
            "phones"
          ],
          "bank": [
            "your",
            "off",
            "you",
            "phone",
            "turn",
            "Please",
            "phones",
            "on"
          ],
          "hint": "Desligar = **turn off**.",
          "explanation": "Muito bem! **Please turn off your phones.**",
          "correction": "A frase certa é **Please turn off your phones.**"
        },
        {
          "id": "NYC06-E14",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "booth",
              "cabine / guichê"
            ],
            [
              "matinee",
              "sessão da tarde"
            ],
            [
              "intermission",
              "intervalo"
            ],
            [
              "usher",
              "lanterninha"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Bom espetáculo!",
          "correction": "booth = **cabine / guichê** · matinee = **sessão da tarde** · intermission = **intervalo** · usher = **lanterninha**"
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
