import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { LONA1 } from "../../../../util/images";

// London (Viagem, Set 3) · Aula 4 — "Money: Pounds, Quid and the Service Charge" (A0-A1).
// Roteiro do chefe (aulas_viagem_LONDON_set03a03.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: O dinheiro britânico: libras (pounds) e pence, a gíria "quid" (libra) e "a fiver/a tenner" (nota de 5/10), pagamento por aproximação em quase todo lugar, o imposto já incluído no preço (diferente dos EUA) e a "service charge" de 12,5% que já vem na conta do restaurante (e é opcional).
// Audios das partes em mp3/LON/A0-A1 (Lon04P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/LON/A0-A1 (mapa LONA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Money: Pounds, Quid and the Service Charge",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "Pounds and pence",
          "imageDescription": "Moedas e notas de libra esterlina sobre uma mesa (notas de £5, £10 e £20, moedas de 1 e 2 libras); Bia segurando uma moeda de 2 libras",
          "image": LONA1.Lon04P1,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon04P1.mp3"),
          "audioDurationMs": 26000,
          "blocks": [
            {
              "kind": "p",
              "text": "The money in the UK is the pound (£). One pound is 100 pence. People often say \"p\": a coffee for \"three pounds fifty\", a sweet for \"80p\"."
            },
            {
              "kind": "p",
              "text": "Londoners almost never use the word \"pounds\" in normal conversation. They say \"quid\": \"It's ten quid.\""
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Priya",
                  "text": "Can you lend_me a fiver? I'll pay_you_back tomorrow."
                },
                {
                  "who": "Bia",
                  "text": "A fiver?"
                },
                {
                  "who": "Priya",
                  "text": "Five pounds! And a tenner is ten. I'll get the next round."
                }
              ]
            }
          ],
          "glossary": {
            "pay you back": "te pagar de volta",
            "lend me": "me emprestar"
          },
          "dictionary": {
            "the": "o / a / os / as",
            "money": "dinheiro",
            "in": "em / no / na",
            "uk": "Reino Unido (UK)",
            "is": "é / está",
            "pound": "libra",
            "one": "um / uma",
            "100": "100",
            "pence": "pence (centavos de libra)",
            "people": "pessoas",
            "often": "muitas vezes",
            "say": "dizer / diga",
            "p": "p (pence, centavos de libra)",
            "a": "um / uma",
            "coffee": "café",
            "for": "para / por",
            "three": "três",
            "pounds": "libras",
            "fifty": "cinquenta",
            "sweet": "doce / balinha",
            "80p": "80 pence (centavos de libra)",
            "londoners": "londrinos",
            "almost": "quase",
            "never": "nunca",
            "use": "usar",
            "word": "palavra",
            "normal": "normal",
            "conversation": "conversa",
            "they": "eles / elas",
            "quid": "libra(s) (gíria)",
            "it's": "é / está",
            "ten": "dez",
            "can": "pode / podemos / consegue",
            "you": "você / vocês",
            "lend": "emprestar",
            "me": "me / mim",
            "fiver": "nota de 5 libras",
            "i'll": "eu vou",
            "pay": "pagar",
            "back": "de volta",
            "tomorrow": "amanhã",
            "five": "cinco",
            "and": "e",
            "tenner": "nota de 10 libras",
            "get": "pegar / conseguir / chegar",
            "next": "próximo(a)",
            "round": "redondo(a)",
            "pay you back": "te pagar de volta",
            "lend me": "me emprestar"
          }
        },
        {
          "title": "Paying in London",
          "imageDescription": "Uma barraca de mercado em Londres com uma placa 'CARD ONLY – NO CASH'; Lucas encostando o celular na maquininha",
          "image": LONA1.Lon04P2,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon04P2.mp3"),
          "audioDurationMs": 30000,
          "blocks": [
            {
              "kind": "p",
              "text": "In London, almost everybody pays by card or by phone. Some shops and markets don't take cash at all."
            },
            {
              "kind": "ad",
              "badge": "MARKET STALL",
              "title": "CARD ONLY",
              "text": "Sorry, no cash!\nContactless and phones only."
            },
            {
              "kind": "p",
              "text": "Good news for Brazilians: in the UK, the price on the label is the final price. The tax (VAT) is already included. What you see is what you pay!"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "In New York, they added tax at_the_till."
                },
                {
                  "who": "Priya",
                  "text": "Not here. If it says £4, you pay £4."
                }
              ]
            }
          ],
          "glossary": {
            "at the till": "no caixa"
          },
          "dictionary": {
            "in": "em / no / na",
            "london": "Londres",
            "almost": "quase",
            "everybody": "todo mundo",
            "pays": "paga",
            "by": "de (by bike = de bicicleta)",
            "card": "cartão",
            "or": "ou",
            "phone": "celular / telefone",
            "some": "alguns / algumas",
            "shops": "lojas",
            "and": "e",
            "markets": "mercados",
            "don't": "não",
            "take": "pegar / tomar",
            "cash": "dinheiro vivo",
            "at": "em / no / na / às",
            "all": "todo(a) / tudo",
            "only": "só / apenas",
            "sorry": "desculpe / foi mal",
            "no": "não / nenhum",
            "contactless": "por aproximação",
            "phones": "celulares",
            "good": "bom / boa",
            "news": "notícia",
            "for": "para / por",
            "brazilians": "brasileiros",
            "the": "o / a / os / as",
            "uk": "Reino Unido (UK)",
            "price": "preço",
            "on": "em / no / na",
            "label": "etiqueta",
            "is": "é / está",
            "final": "final",
            "tax": "imposto",
            "vat": "VAT (imposto incluído no preço)",
            "already": "já",
            "included": "incluído",
            "what": "o que / qual",
            "you": "você / vocês",
            "see": "ver",
            "pay": "pagar",
            "new": "novo(a)",
            "york": "York (New York)",
            "they": "eles / elas",
            "added": "adicionavam",
            "till": "caixa (britânico)",
            "not": "não",
            "here": "aqui",
            "if": "se",
            "it": "isso / ele / ela",
            "says": "diz",
            "4": "£ 4 (libras)",
            "at the till": "no caixa"
          }
        },
        {
          "title": "The service charge",
          "imageDescription": "Conta de restaurante londrino na mesa, com a linha 'Discretionary service charge 12.5%' destacada; Lucas lendo e Priya explicando",
          "image": LONA1.Lon04P3,
          "audioSource": require("../../../../../mp3/LON/A0-A1/Lon04P3.mp3"),
          "audioDurationMs": 27600,
          "blocks": [
            {
              "kind": "p",
              "text": "At a restaurant, Lucas reads the bill. At the bottom, there's a line: \"Discretionary service_charge 12.5%\"."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "What's this? Do I add a tip too?"
                },
                {
                  "who": "Priya",
                  "text": "No, the tip is already on the bill. That's the service_charge. \"Discretionary\" means it's optional, but most people pay it."
                },
                {
                  "who": "Lucas",
                  "text": "And in the pub?"
                },
                {
                  "who": "Priya",
                  "text": "In the pub, you don't tip the bar_staff. Maybe just say \"and one_for_yourself\" if you're very happy!"
                }
              ]
            }
          ],
          "glossary": {
            "service charge": "taxa de serviço",
            "bar staff": "funcionários do bar",
            "one for yourself": "uma para você (oferecer uma bebida ao barman)"
          },
          "dictionary": {
            "at": "em / no / na / às",
            "a": "um / uma",
            "restaurant": "restaurante",
            "lucas": "Lucas",
            "reads": "lê",
            "the": "o / a / os / as",
            "bill": "conta",
            "bottom": "parte de baixo / fim",
            "there's": "tem / há",
            "line": "fila / linha",
            "discretionary": "opcional / a critério do cliente",
            "service": "culto / serviço",
            "charge": "cobram / cobrar",
            "12.5%": "12.5%",
            "what's": "o que é",
            "this": "isto / este / esta",
            "do": "(auxiliar de pergunta, sem tradução)",
            "i": "eu",
            "add": "adicionar",
            "tip": "gorjeta",
            "too": "também",
            "no": "não / nenhum",
            "is": "é / está",
            "already": "já",
            "on": "em / no / na",
            "that's": "isso é",
            "means": "significa",
            "it's": "é / está",
            "optional": "opcional",
            "but": "mas",
            "most": "a maioria (de)",
            "people": "pessoas",
            "pay": "pagar",
            "it": "isso / ele / ela",
            "and": "e",
            "in": "em / no / na",
            "pub": "pub (bar britânico)",
            "you": "você / vocês",
            "don't": "não",
            "bar": "balcão / bar",
            "staff": "funcionários",
            "maybe": "talvez",
            "just": "só / apenas",
            "say": "dizer / diga",
            "one": "um / uma",
            "for": "para / por",
            "yourself": "você mesmo",
            "if": "se",
            "you're": "você é / você está",
            "very": "muito",
            "happy": "feliz / felizes",
            "service charge": "taxa de serviço",
            "bar staff": "funcionários do bar",
            "one for yourself": "uma para você (oferecer uma bebida ao barman)"
          }
        }
      ],
      "questions": [
        {
          "id": "LON04-E01",
          "part": 0,
          "type": "choice",
          "before": "One pound is 100 ",
          "after": ".",
          "options": [
            "cents",
            "pence",
            "quid"
          ],
          "correctAnswer": "pence",
          "hint": "Como os centavos.",
          "explanation": "Isso! 100 **pence** = 1 libra.",
          "correction": "É **pence**: £1 = 100p."
        },
        {
          "id": "LON04-E02",
          "part": 0,
          "type": "choice",
          "before": "Londoners often say \"quid\" for ",
          "after": ".",
          "options": [
            "pounds",
            "pence",
            "dollars"
          ],
          "correctAnswer": "pounds",
          "hint": "It's ten quid = custa dez...",
          "explanation": "Certo! **Quid** = libra(s) na gíria.",
          "correction": "É **pounds**: quid = libra."
        },
        {
          "id": "LON04-E03",
          "part": 0,
          "type": "type",
          "before": "A fiver is five pounds, and a ",
          "after": " is ten.",
          "answer": "tenner",
          "hint": "Ten + -ner.",
          "explanation": "Isso! **Tenner** = nota de 10 libras.",
          "correction": "A resposta é **tenner**."
        },
        {
          "id": "LON04-E04",
          "part": 0,
          "type": "listen",
          "say": "Can you lend me a fiver?",
          "options": [
            "Can you lend me a fiver?",
            "Can you send me a fiver?",
            "Can you lend me a tenner?"
          ],
          "correctAnswer": "Can you lend me a fiver?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A Priya pede dinheiro emprestado.",
          "explanation": "Isso! **Lend me** = me empresta.",
          "correction": "Você ouviu: **Can you lend me a fiver?**"
        },
        {
          "id": "LON04-E05",
          "part": 0,
          "type": "build",
          "prompt": "Eu te pago de volta amanhã.",
          "answer": [
            "I'll",
            "pay",
            "you",
            "back",
            "tomorrow"
          ],
          "bank": [
            "pay",
            "return",
            "I'll",
            "tomorrow",
            "you",
            "back",
            "today"
          ],
          "hint": "Pagar de volta = **pay back**.",
          "explanation": "Muito bem! **I'll pay you back tomorrow.**",
          "correction": "A frase certa é **I'll pay you back tomorrow.**"
        },
        {
          "id": "LON04-E06",
          "part": 1,
          "type": "choice",
          "before": "Some shops and markets don't take ",
          "after": " at all.",
          "options": [
            "cards",
            "cash",
            "phones"
          ],
          "correctAnswer": "cash",
          "hint": "Placa: CARD ONLY.",
          "explanation": "Isso! Não aceitam **cash** (dinheiro vivo).",
          "correction": "É **cash**."
        },
        {
          "id": "LON04-E07",
          "part": 1,
          "type": "choice",
          "before": "In the UK, the tax (VAT) is already ",
          "after": " in the price.",
          "options": [
            "added",
            "free",
            "included"
          ],
          "correctAnswer": "included",
          "hint": "O preço da etiqueta é o final.",
          "explanation": "Certo! O imposto já vem **included** (incluído).",
          "correction": "É **included**: o preço da etiqueta é o preço final."
        },
        {
          "id": "LON04-E08",
          "part": 1,
          "type": "listen",
          "say": "What you see is what you pay!",
          "options": [
            "What you see is what you pay!",
            "What you see is what you buy!",
            "What you say is what you pay!"
          ],
          "correctAnswer": "What you see is what you pay!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A boa notícia do imposto incluído.",
          "explanation": "Isso! O que você vê é o que você paga.",
          "correction": "Você ouviu: **What you see is what you pay!**"
        },
        {
          "id": "LON04-E09",
          "part": 1,
          "type": "match",
          "pairs": [
            [
              "till",
              "caixa"
            ],
            [
              "label",
              "etiqueta"
            ],
            [
              "stall",
              "barraca"
            ],
            [
              "included",
              "incluído"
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
          "correction": "till = **caixa** · label = **etiqueta** · stall = **barraca** · included = **incluído**"
        },
        {
          "id": "LON04-E10",
          "part": 2,
          "type": "choice",
          "before": "The service charge on the bill is ",
          "after": ".",
          "options": [
            "20%",
            "12.5%",
            "5%"
          ],
          "correctAnswer": "12.5%",
          "hint": "Olhe a conta do Lucas.",
          "explanation": "Isso! **12,5%**.",
          "correction": "É **12.5%**."
        },
        {
          "id": "LON04-E11",
          "part": 2,
          "type": "choice",
          "before": "\"Discretionary\" means ",
          "after": ".",
          "options": [
            "optional",
            "included in the tax",
            "a mistake"
          ],
          "correctAnswer": "optional",
          "hint": "Você pode tirar, mas quase todo mundo paga.",
          "explanation": "Certo! **Discretionary** = opcional.",
          "correction": "É **optional**."
        },
        {
          "id": "LON04-E12",
          "part": 2,
          "type": "type",
          "before": "In the pub, you don't ",
          "after": " the bar staff.",
          "answer": "tip",
          "hint": "Dar gorjeta = ___.",
          "explanation": "Isso! No pub não se dá **tip** (gorjeta).",
          "correction": "A resposta é **tip**."
        },
        {
          "id": "LON04-E13",
          "part": 2,
          "type": "build",
          "prompt": "A gorjeta já está na conta.",
          "answer": [
            "The",
            "tip",
            "is",
            "already",
            "on",
            "the",
            "bill"
          ],
          "bank": [
            "already",
            "bill",
            "the",
            "check",
            "The",
            "tip",
            "is",
            "on",
            "in"
          ],
          "hint": "Já = **already** · conta = **bill** (britânico).",
          "explanation": "Muito bem! **The tip is already on the bill.**",
          "correction": "A frase certa é **The tip is already on the bill.**"
        },
        {
          "id": "LON04-E14",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "quid",
              "libra (gíria)"
            ],
            [
              "fiver",
              "nota de 5"
            ],
            [
              "service charge",
              "taxa de serviço"
            ],
            [
              "card only",
              "só cartão"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Seu dinheiro está seguro em Londres.",
          "correction": "quid = **libra (gíria)** · fiver = **nota de 5** · service charge = **taxa de serviço** · card only = **só cartão**"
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
