import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { NYCA1 } from "../../../../util/images";

// New York (Viagem, Set 2) · Aula 2 — "The Subway" (A0-A1).
// Roteiro do chefe (aulas_viagem_NEW YORK2.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: Nia, sobrinha do Tony, ensina o metrô: entradas uptown (norte) e downtown (sul), trem express (só estações grandes) e local (todas), bolinha branca e preta no mapa, limite semanal de US$ 35 encostando sempre o mesmo cartão, mudanças de fim de semana e segurança à noite.
// Audios das partes em mp3/NYC/A0-A1 (Nyc02P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/NYC/A0-A1 (mapa NYCA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "The Subway",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "Uptown or downtown?",
          "imageDescription": "Entrada de metrô em Nova York com duas placas, uma dizendo 'Uptown & The Bronx' e outra 'Downtown & Brooklyn'; Lucas e Bia confusos e Nia, jovem de tranças, apontando",
          "image": NYCA1.Nyc02P1,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc02P1.mp3"),
          "audioDurationMs": 34080,
          "blocks": [
            {
              "kind": "p",
              "text": "It's the second day. Lucas and Bia want to go to Central Park. Their hotel is on 34th Street. Nia, Tony's niece, meets them at the subway station."
            },
            {
              "kind": "ad",
              "badge": "SUBWAY",
              "title": "34 ST – HERALD SQ",
              "text": "Uptown & The Bronx →\n← Downtown & Brooklyn"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Nia",
                  "text": "Central Park is north, so you need the uptown train. Downtown is south."
                },
                {
                  "who": "Bia",
                  "text": "But we're on the downtown side!"
                },
                {
                  "who": "Nia",
                  "text": "No problem. Go_back_up and cross the street. Some stations have different entrances for uptown and downtown."
                }
              ]
            },
            {
              "kind": "p",
              "text": "They go up, cross the street and tap their phones at the uptown entrance."
            }
          ],
          "glossary": {
            "go back up": "subir de volta"
          },
          "dictionary": {
            "it's": "é / está",
            "the": "o / a / os / as",
            "second": "segundo(a)",
            "day": "dia",
            "lucas": "Lucas",
            "and": "e",
            "bia": "Bia",
            "want": "querem / quer",
            "to": "para / a",
            "go": "ir / vão",
            "central": "central",
            "park": "parque",
            "their": "deles / delas",
            "hotel": "hotel",
            "is": "é / está",
            "on": "em / no / na",
            "34th": "34ª / 34º",
            "street": "rua",
            "nia": "Nia",
            "tony's": "do Tony",
            "niece": "sobrinha",
            "meets": "encontra",
            "them": "eles / elas",
            "at": "em / no / na / às",
            "subway": "metrô",
            "station": "estação",
            "34": "34",
            "st": "St. (Street = rua)",
            "herald": "Herald (Herald Square)",
            "sq": "Sq. (Square = praça)",
            "uptown": "para o norte (parte norte de Manhattan)",
            "bronx": "Bronx (bairro de NY)",
            "downtown": "para o sul (centro antigo de Manhattan)",
            "brooklyn": "Brooklyn (bairro de NY)",
            "north": "norte",
            "so": "então / tão",
            "you": "você / vocês",
            "need": "precisam / precisar",
            "train": "trem",
            "south": "sul",
            "but": "mas",
            "we're": "nós estamos",
            "side": "lado",
            "no": "não / nenhum",
            "problem": "problema",
            "back": "de volta",
            "up": "para cima (go up = subir)",
            "cross": "atravessar",
            "some": "alguns / algumas",
            "stations": "estações",
            "have": "têm / ter",
            "different": "diferentes",
            "entrances": "entradas",
            "for": "para / por",
            "they": "eles / elas",
            "tap": "encostar (o cartão)",
            "phones": "celulares",
            "entrance": "entrada",
            "go back up": "subir de volta"
          }
        },
        {
          "title": "Express or local?",
          "imageDescription": "Plataforma do metrô; um trem passa direto sem parar e Lucas olha surpreso; Nia mostra o mapa do metrô no celular",
          "image": NYCA1.Nyc02P2,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc02P2.mp3"),
          "audioDurationMs": 29360,
          "blocks": [
            {
              "kind": "p",
              "text": "A train comes. They get_on. One station, two stations... but the train doesn't stop at their station!"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "Hey, the train didn't stop at our station!"
                },
                {
                  "who": "Nia",
                  "text": "That's an express train. It only stops at big stations. A local train stops at every station."
                },
                {
                  "who": "Bia",
                  "text": "So what do we do now?"
                },
                {
                  "who": "Nia",
                  "text": "Easy. We get_off at the next stop and take the local back."
                }
              ]
            },
            {
              "kind": "p",
              "text": "On the subway map, a white dot is a stop for express and local trains. A black dot is a stop for local trains only."
            }
          ],
          "glossary": {
            "get off": "descer (do trem)",
            "get on": "entrar (no trem)"
          },
          "dictionary": {
            "a": "um / uma",
            "train": "trem",
            "comes": "vem / chega",
            "they": "eles / elas",
            "get": "pegar / conseguir / chegar",
            "on": "em / no / na",
            "one": "um / uma",
            "station": "estação",
            "two": "dois / duas",
            "stations": "estações",
            "but": "mas",
            "the": "o / a / os / as",
            "doesn't": "não",
            "stop": "parar / parada",
            "at": "em / no / na / às",
            "their": "deles / delas",
            "hey": "ei / oi",
            "didn't": "não (passado)",
            "our": "nosso(a)",
            "that's": "isso é",
            "an": "um / uma",
            "express": "expresso (para só nas estações grandes)",
            "it": "isso / ele / ela",
            "only": "só / apenas",
            "stops": "para / paradas",
            "big": "grande",
            "local": "local (para em todas as estações)",
            "every": "todo(a) / cada",
            "so": "então / tão",
            "what": "o que / qual",
            "do": "(auxiliar de pergunta, sem tradução)",
            "we": "nós / a gente",
            "now": "agora",
            "easy": "fácil",
            "off": "fora (get off = descer)",
            "next": "próximo(a)",
            "and": "e",
            "take": "pegar / tomar",
            "back": "de volta",
            "subway": "metrô",
            "map": "mapa",
            "white": "branco(a)",
            "dot": "bolinha / ponto",
            "is": "é / está",
            "for": "para / por",
            "trains": "trens",
            "black": "preto(a)",
            "get off": "descer (do trem)",
            "get on": "entrar (no trem)"
          }
        },
        {
          "title": "Nia's subway tips",
          "imageDescription": "Nia sentada no vagão do metrô com Lucas e Bia, contando dicas nos dedos; no alto, um painel com o aviso de mudança de linha no fim de semana",
          "image": NYCA1.Nyc02P3,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc02P3.mp3"),
          "audioDurationMs": 36640,
          "blocks": [
            {
              "kind": "p",
              "text": "Nia has some tips for her new friends."
            },
            {
              "kind": "ad",
              "badge": "NIA'S TIPS",
              "title": "THE SUBWAY",
              "text": "Tap the same card or phone every time.\nAfter 12 rides in 7 days ($35), the rest of the week is free!\nOn weekends and at night, some lines change. Read the signs.\nThe subway is open 24 hours a day."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Nia",
                  "text": "And one more thing: an empty car on a full train? Don't go_in."
                },
                {
                  "who": "Lucas",
                  "text": "Why not?"
                },
                {
                  "who": "Nia",
                  "text": "There's always a reason. No air conditioning, or a bad smell. Trust_me!"
                }
              ]
            },
            {
              "kind": "p",
              "text": "Then they hear a voice: \"Stand_clear_of the closing doors, please!\" The doors close, and the train goes uptown."
            }
          ],
          "glossary": {
            "go in": "entrar",
            "stand clear of": "afaste-se de",
            "trust me": "confie em mim"
          },
          "dictionary": {
            "nia": "Nia",
            "has": "tem",
            "some": "alguns / algumas",
            "tips": "dicas",
            "for": "para / por",
            "her": "dela / ela",
            "new": "novo(a)",
            "friends": "amigos",
            "the": "o / a / os / as",
            "subway": "metrô",
            "tap": "encostar (o cartão)",
            "same": "mesmo(a)",
            "card": "cartão",
            "or": "ou",
            "phone": "celular / telefone",
            "every": "todo(a) / cada",
            "time": "vez / tempo / hora",
            "after": "depois de",
            "12": "12",
            "rides": "viagens / corridas",
            "in": "em / no / na",
            "7": "7",
            "days": "dias",
            "35": "US$ 35",
            "rest": "resto",
            "of": "de",
            "week": "semana",
            "is": "é / está",
            "free": "grátis / livre",
            "on": "em / no / na",
            "weekends": "fins de semana",
            "and": "e",
            "at": "em / no / na / às",
            "night": "noite",
            "lines": "linhas",
            "change": "mudam / mudar",
            "read": "leia / ler",
            "signs": "placas",
            "open": "aberto(a)",
            "24": "24",
            "hours": "horas",
            "a": "um / uma",
            "day": "dia",
            "one": "um / uma",
            "more": "mais",
            "thing": "coisa",
            "an": "um / uma",
            "empty": "vazio(a)",
            "car": "vagão / carro",
            "full": "cheio(a)",
            "train": "trem",
            "don't": "não",
            "go": "ir / vão",
            "why": "por que",
            "not": "não",
            "there's": "tem / há",
            "always": "sempre",
            "reason": "motivo",
            "no": "não / nenhum",
            "air": "ar",
            "conditioning": "condicionado (air conditioning = ar-condicionado)",
            "bad": "ruim",
            "smell": "cheiro",
            "trust": "confie / confiar",
            "me": "me / mim",
            "then": "depois / então",
            "they": "eles / elas",
            "hear": "ouvem / ouvir",
            "voice": "voz",
            "stand": "fique / ficar (em pé)",
            "clear": "livre / afastado (stand clear = afaste-se)",
            "closing": "fechando",
            "doors": "portas",
            "please": "por favor",
            "close": "fecham / fechar",
            "goes": "vai",
            "uptown": "para o norte (parte norte de Manhattan)",
            "go in": "entrar",
            "stand clear of": "afaste-se de",
            "trust me": "confie em mim"
          }
        }
      ],
      "questions": [
        {
          "id": "NYC02-E01",
          "part": 0,
          "type": "choice",
          "before": "Central Park is north, so they need the ",
          "after": " train.",
          "options": [
            "downtown",
            "Brooklyn",
            "uptown"
          ],
          "correctAnswer": "uptown",
          "hint": "Uptown = para o norte · downtown = para o sul.",
          "explanation": "Isso! **Uptown** é para o norte, na direção do Central Park e do Bronx.",
          "correction": "A resposta é **uptown**: em Manhattan, uptown = norte e downtown = sul."
        },
        {
          "id": "NYC02-E02",
          "part": 0,
          "type": "match",
          "pairs": [
            [
              "uptown",
              "para o norte"
            ],
            [
              "downtown",
              "para o sul"
            ],
            [
              "entrance",
              "entrada"
            ],
            [
              "cross the street",
              "atravessar a rua"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Olhe a placa da estação e o que a Nia diz.",
          "explanation": "Perfeito! Com essas palavras você não erra a entrada.",
          "correction": "uptown = **para o norte** · downtown = **para o sul** · entrance = **entrada** · cross the street = **atravessar a rua**"
        },
        {
          "id": "NYC02-E03",
          "part": 0,
          "type": "type",
          "before": "Go back up and ",
          "after": " the street.",
          "answer": "cross",
          "hint": "Atravessar a rua = ___ the street.",
          "explanation": "Certo! **Cross the street** = atravessar a rua.",
          "correction": "A resposta é **cross**: cross the street = atravessar a rua."
        },
        {
          "id": "NYC02-E04",
          "part": 0,
          "type": "listen",
          "say": "But we're on the downtown side!",
          "options": [
            "But we're on the downtown side!",
            "But we're on the uptown side!",
            "But we're on the wrong train!"
          ],
          "correctAnswer": "But we're on the downtown side!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "A Bia percebe que eles estão do lado errado.",
          "explanation": "Isso! **We're on the downtown side** = Estamos do lado downtown (sul).",
          "correction": "Você ouviu: **But we're on the downtown side!**"
        },
        {
          "id": "NYC02-E05",
          "part": 1,
          "type": "build",
          "prompt": "O trem não parou na nossa estação.",
          "answer": [
            "The",
            "train",
            "didn't",
            "stop",
            "at",
            "our",
            "station"
          ],
          "bank": [
            "didn't",
            "at",
            "your",
            "stop",
            "doesn't",
            "train",
            "station",
            "The",
            "our",
            "in"
          ],
          "hint": "Passado negativo: **didn't** + verbo (stop).",
          "explanation": "Muito bem! **The train didn't stop at our station.**",
          "correction": "A frase certa é **The train didn't stop at our station.**"
        },
        {
          "id": "NYC02-E06",
          "part": 1,
          "type": "choice",
          "before": "An express train only stops at ",
          "after": " stations.",
          "options": [
            "small",
            "big",
            "every"
          ],
          "correctAnswer": "big",
          "hint": "O express pula estações; o local para em todas.",
          "explanation": "Exato! O **express** só para nas estações **big** (grandes).",
          "correction": "É **big**: o express para só nas estações grandes. O local para em todas (every station)."
        },
        {
          "id": "NYC02-E07",
          "part": 1,
          "type": "choice",
          "before": "A ",
          "after": " train stops at every station.",
          "options": [
            "local",
            "express",
            "fast"
          ],
          "correctAnswer": "local",
          "hint": "É o trem que para em todas as estações.",
          "explanation": "Certo! O trem **local** para em todas as estações.",
          "correction": "É **local**. O express só para nas estações grandes."
        },
        {
          "id": "NYC02-E08",
          "part": 1,
          "type": "choice",
          "before": "On the map, a black dot is a stop for ",
          "after": " trains only.",
          "options": [
            "express",
            "local",
            "airport"
          ],
          "correctAnswer": "local",
          "hint": "Bolinha branca = express e local · bolinha preta = ?",
          "explanation": "Isso! **Bolinha preta** = só trens **local** param ali.",
          "correction": "A resposta é **local**: bolinha preta = só local; bolinha branca = express e local."
        },
        {
          "id": "NYC02-E09",
          "part": 1,
          "type": "listen",
          "say": "We get off at the next stop.",
          "options": [
            "We get off at the next stop.",
            "We get on at the next stop.",
            "We get off at the last stop."
          ],
          "correctAnswer": "We get off at the next stop.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "Get off = descer · get on = entrar.",
          "explanation": "Isso! **We get off at the next stop** = A gente desce na próxima parada.",
          "correction": "Você ouviu: **We get off at the next stop.** (descer na próxima parada)"
        },
        {
          "id": "NYC02-E10",
          "part": 2,
          "type": "choice",
          "before": "Tap the ",
          "after": " card or phone every time.",
          "options": [
            "new",
            "other",
            "same"
          ],
          "correctAnswer": "same",
          "hint": "O limite semanal só funciona se você usar sempre o mesmo cartão ou celular.",
          "explanation": "Certo! Sempre o **same** (mesmo) cartão ou celular.",
          "correction": "É **same** (mesmo). Com cartões diferentes, o limite de US$ 35 não funciona."
        },
        {
          "id": "NYC02-E11",
          "part": 2,
          "type": "type",
          "before": "After 12 rides in 7 days, the rest of the week is ",
          "after": "!",
          "answer": "free",
          "hint": "Depois de US$ 35 em 7 dias, você não paga mais.",
          "explanation": "Isso! O resto da semana é **free** (grátis).",
          "correction": "A resposta é **free**: depois de 12 viagens (US$ 35) em 7 dias, o resto é grátis."
        },
        {
          "id": "NYC02-E12",
          "part": 2,
          "type": "build",
          "prompt": "O metrô fica aberto 24 horas por dia.",
          "answer": [
            "The",
            "subway",
            "is",
            "open",
            "24",
            "hours",
            "a",
            "day"
          ],
          "bank": [
            "24",
            "close",
            "a",
            "day",
            "open",
            "is",
            "hours",
            "The",
            "subway",
            "are",
            "the"
          ],
          "hint": "Aberto = **open** · por dia = **a day**.",
          "explanation": "Muito bem! **The subway is open 24 hours a day.**",
          "correction": "A frase certa é **The subway is open 24 hours a day.**"
        },
        {
          "id": "NYC02-E13",
          "part": 2,
          "type": "listen",
          "say": "Stand clear of the closing doors, please!",
          "options": [
            "Stand clear of the closing doors, please!",
            "Stand close to the closing doors, please!",
            "Stand clear of the opening doors, please!"
          ],
          "correctAnswer": "Stand clear of the closing doors, please!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "É o aviso antes das portas fecharem.",
          "explanation": "Isso! **Stand clear of the closing doors** = Afaste-se das portas que estão fechando.",
          "correction": "Você ouviu: **Stand clear of the closing doors, please!** (afaste-se das portas)"
        },
        {
          "id": "NYC02-E14",
          "part": 2,
          "type": "choice",
          "before": "An empty car on a full train? Don't go ",
          "after": "!",
          "options": [
            "out",
            "up",
            "in"
          ],
          "correctAnswer": "in",
          "hint": "Vagão vazio num trem cheio quase sempre tem um problema.",
          "explanation": "Exato! **Don't go in** = não entre. Pode estar sem ar-condicionado ou com cheiro ruim.",
          "correction": "É **in**: Don't go in! = Não entre!"
        },
        {
          "id": "NYC02-E15",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "express",
              "para só nas grandes"
            ],
            [
              "local",
              "para em todas"
            ],
            [
              "get off",
              "descer"
            ],
            [
              "trust me",
              "confie em mim"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Agora você anda de metrô como um nova-iorquino.",
          "correction": "express = **para só nas grandes** · local = **para em todas** · get off = **descer** · trust me = **confie em mim**"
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
