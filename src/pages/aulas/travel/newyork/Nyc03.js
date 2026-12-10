import createLessonScreen from "../../LessonScreen";
import { TRAVEL_STORAGE_KEY } from "../storage";
import { NYCA1 } from "../../../../util/images";

// New York (Viagem, Set 2) · Aula 3 — "Finding Your Way" (A0-A1).
// Roteiro do chefe (aulas_viagem_NEW YORK2.txt). Motor do Business (Exercise33),
// molde Fl01: cada parte traz o proprio glossary e dictionary.
// Resumo: Como funciona o mapa de Manhattan: streets (leste-oeste, numeradas) e avenues (norte-sul), a Fifth Avenue dividindo East e West, endereços tipo "42nd and 7th", contar em blocks, o sul antigo de ruas com nome, como chamar um táxi amarelo (luz acesa = livre) e as regras de andar na calçada e atravessar a rua.
// Audios das partes em mp3/NYC/A0-A1 (Nyc03P1-3); os listens ainda sem mp3
// (voz do celular). Imagens em assets/NYC/A0-A1 (mapa NYCA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Finding Your Way",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "Streets and avenues",
          "imageDescription": "Mapa simples de Manhattan: ruas horizontais numeradas (streets) e avenidas verticais (avenues); Tony, senhor de 68 anos de boné, explicando num café para Lucas e Bia",
          "image": NYCA1.Nyc03P1,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc03P1.mp3"),
          "audioDurationMs": 32880,
          "blocks": [
            {
              "kind": "p",
              "text": "Tony meets Lucas and Bia at a diner. He draws a map on a napkin."
            },
            {
              "kind": "p",
              "text": "In Manhattan, most streets have numbers. Streets go east and west. Avenues go north and south. When you walk north, the numbers go_up: 34th Street, 35th Street, 36th Street..."
            },
            {
              "kind": "p",
              "text": "Fifth Avenue is in the middle. West 42nd Street is on one side, and East 42nd Street is on the other side."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Tony",
                  "text": "So, tomorrow, meet_me at 42nd and 7th."
                },
                {
                  "who": "Bia",
                  "text": "What does that mean?"
                },
                {
                  "who": "Tony",
                  "text": "The corner of 42nd Street and Seventh Avenue. That's Times Square!"
                }
              ]
            }
          ],
          "glossary": {
            "go up": "sobem (aumentam)",
            "meet me": "me encontre"
          },
          "dictionary": {
            "tony": "Tony",
            "meets": "encontra",
            "lucas": "Lucas",
            "and": "e",
            "bia": "Bia",
            "at": "em / no / na / às",
            "a": "um / uma",
            "diner": "lanchonete (diner)",
            "he": "ele",
            "draws": "desenha",
            "map": "mapa",
            "on": "em / no / na",
            "napkin": "guardanapo",
            "in": "em / no / na",
            "manhattan": "Manhattan",
            "most": "a maioria (de)",
            "streets": "ruas",
            "have": "têm / ter",
            "numbers": "números",
            "go": "ir / vão",
            "east": "leste",
            "west": "oeste",
            "avenues": "avenidas",
            "north": "norte",
            "south": "sul",
            "when": "quando",
            "you": "você / vocês",
            "walk": "andar / caminhar",
            "the": "o / a / os / as",
            "up": "para cima (go up = subir)",
            "34th": "34ª / 34º",
            "street": "rua",
            "35th": "35ª / 35º",
            "36th": "36ª / 36º",
            "fifth": "quinta (Fifth Avenue = 5ª Avenida)",
            "avenue": "avenida",
            "is": "é / está",
            "middle": "meio",
            "42nd": "42ª / 42º",
            "one": "um / uma",
            "side": "lado",
            "other": "outro(a)",
            "so": "então / tão",
            "tomorrow": "amanhã",
            "meet": "encontrar / encontre",
            "me": "me / mim",
            "7th": "7ª / 7º",
            "what": "o que / qual",
            "does": "(auxiliar de pergunta, sem tradução)",
            "that": "isso / aquilo / que",
            "mean": "significa / significar",
            "corner": "esquina",
            "of": "de",
            "seventh": "sétima (Seventh Avenue = 7ª Avenida)",
            "that's": "isso é",
            "times": "vezes (Times Square = a praça)",
            "square": "praça",
            "go up": "sobem (aumentam)",
            "meet me": "me encontre"
          }
        },
        {
          "title": "Blocks and old streets",
          "imageDescription": "Rua antiga e arborizada do Greenwich Village com placa 'Bleecker St'; Lucas pedindo informação a uma mulher na calçada",
          "image": NYCA1.Nyc03P2,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc03P2.mp3"),
          "audioDurationMs": 25680,
          "blocks": [
            {
              "kind": "p",
              "text": "New Yorkers count in blocks. A block is the space from one street to the next street. \"Three blocks up\" means three streets north."
            },
            {
              "kind": "p",
              "text": "Downtown, below 14th Street, it's different. The old streets have names, not numbers, like Bleecker Street in Greenwich Village. Use the map on your phone there!"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lucas",
                  "text": "Excuse me, is the museum far?"
                },
                {
                  "who": "Woman",
                  "text": "No, honey. It's two blocks down and one block over."
                },
                {
                  "who": "Lucas",
                  "text": "Thank you!"
                },
                {
                  "who": "Woman",
                  "text": "You're_welcome. Have_a_good_one!"
                }
              ]
            }
          ],
          "glossary": {
            "have a good one": "tenha um bom dia (despedida)",
            "you're welcome": "de nada"
          },
          "dictionary": {
            "new": "novo(a)",
            "yorkers": "nova-iorquinos (New Yorkers)",
            "count": "contam / contar",
            "in": "em / no / na",
            "blocks": "quarteirões",
            "a": "um / uma",
            "block": "quarteirão",
            "is": "é / está",
            "the": "o / a / os / as",
            "space": "espaço",
            "from": "de / desde",
            "one": "um / uma",
            "street": "rua",
            "to": "para / a",
            "next": "próximo(a)",
            "three": "três",
            "up": "para cima (go up = subir)",
            "means": "significa",
            "streets": "ruas",
            "north": "norte",
            "downtown": "para o sul (centro antigo de Manhattan)",
            "below": "abaixo de",
            "14th": "14ª / 14º",
            "it's": "é / está",
            "different": "diferentes",
            "old": "velho / antigo",
            "have": "têm / ter",
            "names": "nomes",
            "not": "não",
            "numbers": "números",
            "like": "como / gostar",
            "bleecker": "Bleecker (nome de rua)",
            "greenwich": "Greenwich (Greenwich Village)",
            "village": "vila / bairro (Greenwich Village)",
            "use": "usar",
            "map": "mapa",
            "on": "em / no / na",
            "your": "seu / sua / de vocês",
            "phone": "celular / telefone",
            "there": "lá / ali",
            "excuse": "com licença (excuse me)",
            "me": "me / mim",
            "museum": "museu",
            "far": "longe",
            "no": "não / nenhum",
            "honey": "querido(a) (jeito carinhoso)",
            "two": "dois / duas",
            "down": "para baixo (para o sul)",
            "and": "e",
            "over": "sobre / para o lado (one block over)",
            "thank": "agradecer (thank you = obrigado)",
            "you": "você / vocês",
            "you're": "você é / você está",
            "welcome": "bem-vindo(s)",
            "good": "bom / boa",
            "have a good one": "tenha um bom dia (despedida)",
            "you're welcome": "de nada"
          }
        },
        {
          "title": "Taxis and sidewalks",
          "imageDescription": "Bia com o braço levantado chamando um táxi amarelo com a luz do teto acesa; ao lado, um semáforo de pedestres com a mãozinha vermelha e pessoas atravessando",
          "image": NYCA1.Nyc03P3,
          "audioSource": require("../../../../../mp3/NYC/A0-A1/Nyc03P3.mp3"),
          "audioDurationMs": 32480,
          "blocks": [
            {
              "kind": "p",
              "text": "To stop a yellow taxi, raise your arm. Look at the light on the roof: if the number is on, the taxi is free. If the light is off, there is a passenger inside."
            },
            {
              "kind": "p",
              "text": "At the crosswalk, a white person means \"walk\". A red hand means \"don't walk\". Many New Yorkers cross_on_red. It isn't a crime in New York City since 2024, but it's dangerous. Look both ways!"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Tony",
                  "text": "And on the sidewalk, walk fast and stay_on_the_right. Don't stop in the middle to look at your phone."
                },
                {
                  "who": "Lucas",
                  "text": "Why not?"
                },
                {
                  "who": "Tony",
                  "text": "Because in New York, the sidewalk is like a highway, kid!"
                }
              ]
            }
          ],
          "glossary": {
            "stay on the right": "fique do lado direito",
            "cross on red": "atravessar no vermelho"
          },
          "dictionary": {
            "to": "para / a",
            "stop": "parar / parada",
            "a": "um / uma",
            "yellow": "amarelo(s)",
            "taxi": "táxi",
            "raise": "levante / levantar",
            "your": "seu / sua / de vocês",
            "arm": "braço",
            "look": "olhe / olhar",
            "at": "em / no / na / às",
            "the": "o / a / os / as",
            "light": "luz",
            "on": "em / no / na",
            "roof": "teto",
            "if": "se",
            "number": "número",
            "is": "é / está",
            "free": "grátis / livre",
            "off": "fora (get off = descer)",
            "there": "lá / ali",
            "passenger": "passageiro",
            "inside": "dentro",
            "crosswalk": "faixa de pedestre",
            "white": "branco(a)",
            "person": "pessoa",
            "means": "significa",
            "walk": "andar / caminhar",
            "red": "vermelho(a)",
            "hand": "mão",
            "don't": "não",
            "many": "muitos(as)",
            "new": "novo(a)",
            "yorkers": "nova-iorquinos (New Yorkers)",
            "cross": "atravessar",
            "it": "isso / ele / ela",
            "isn't": "não é / não está",
            "crime": "crime",
            "in": "em / no / na",
            "york": "York (New York)",
            "city": "cidade",
            "since": "desde",
            "2024": "2024",
            "but": "mas",
            "it's": "é / está",
            "dangerous": "perigoso",
            "both": "os dois / ambos",
            "ways": "lados / direções",
            "and": "e",
            "sidewalk": "calçada",
            "fast": "rápido",
            "stay": "fique / ficar",
            "right": "direita / certo",
            "middle": "meio",
            "phone": "celular / telefone",
            "why": "por que",
            "not": "não",
            "because": "porque",
            "like": "como / gostar",
            "highway": "rodovia / estrada",
            "kid": "garoto (jeito carinhoso)",
            "stay on the right": "fique do lado direito",
            "cross on red": "atravessar no vermelho"
          }
        }
      ],
      "questions": [
        {
          "id": "NYC03-E01",
          "part": 0,
          "type": "choice",
          "before": "In Manhattan, streets go east and west. Avenues go ",
          "after": ".",
          "options": [
            "north and south",
            "east and west",
            "up and down the river"
          ],
          "correctAnswer": "north and south",
          "hint": "Streets são as ruas na horizontal do mapa; avenues, na vertical.",
          "explanation": "Isso! **Avenues** vão de norte a sul; **streets**, de leste a oeste.",
          "correction": "A resposta é **north and south**: avenues = norte-sul; streets = leste-oeste."
        },
        {
          "id": "NYC03-E02",
          "part": 0,
          "type": "choice",
          "before": "When you walk north, the street numbers ",
          "after": ".",
          "options": [
            "go down",
            "go up",
            "stop"
          ],
          "correctAnswer": "go up",
          "hint": "34th, 35th, 36th... indo para o norte.",
          "explanation": "Certo! Indo para o norte, os números **go up** (aumentam).",
          "correction": "É **go up**: andando para o norte, 34th, 35th, 36th... os números sobem."
        },
        {
          "id": "NYC03-E03",
          "part": 0,
          "type": "type",
          "before": "",
          "after": " Avenue is in the middle: West 42nd Street is on one side, East 42nd Street on the other.",
          "answer": "Fifth",
          "hint": "É a avenida famosa das lojas, a 5ª.",
          "explanation": "Exato! A **Fifth Avenue** divide East e West.",
          "correction": "A resposta é **Fifth**: a Fifth Avenue divide o lado East e o lado West."
        },
        {
          "id": "NYC03-E04",
          "part": 0,
          "type": "listen",
          "say": "Meet me at 42nd and 7th.",
          "options": [
            "Meet me at 24th and 7th.",
            "Meet me at 42nd and 11th.",
            "Meet me at 42nd and 7th."
          ],
          "correctAnswer": "Meet me at 42nd and 7th.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "Preste atenção nos dois números do endereço.",
          "explanation": "Isso! **42nd and 7th** = esquina da 42nd Street com a Seventh Avenue: Times Square!",
          "correction": "Você ouviu: **Meet me at 42nd and 7th.** (esquina da 42nd Street com a 7th Avenue)"
        },
        {
          "id": "NYC03-E05",
          "part": 0,
          "type": "match",
          "pairs": [
            [
              "street",
              "rua (leste-oeste)"
            ],
            [
              "avenue",
              "avenida (norte-sul)"
            ],
            [
              "corner",
              "esquina"
            ],
            [
              "napkin",
              "guardanapo"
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
          "correction": "street = **rua (leste-oeste)** · avenue = **avenida (norte-sul)** · corner = **esquina** · napkin = **guardanapo**"
        },
        {
          "id": "NYC03-E06",
          "part": 1,
          "type": "choice",
          "before": "\"Three blocks up\" means three streets ",
          "after": ".",
          "options": [
            "south",
            "east",
            "north"
          ],
          "correctAnswer": "north",
          "hint": "Up = subindo no mapa.",
          "explanation": "Certo! **Up** = para o norte. Down = para o sul.",
          "correction": "É **north**: three blocks up = três quarteirões para o norte."
        },
        {
          "id": "NYC03-E07",
          "part": 1,
          "type": "build",
          "prompt": "As ruas antigas têm nomes, não números.",
          "answer": [
            "The",
            "old",
            "streets",
            "have",
            "names",
            "not",
            "numbers"
          ],
          "bank": [
            "new",
            "has",
            "streets",
            "streets",
            "not",
            "old",
            "The",
            "numbers",
            "names",
            "have"
          ],
          "hint": "Ter = **have** (para they / the streets).",
          "explanation": "Muito bem! **The old streets have names, not numbers.**",
          "correction": "A frase certa é **The old streets have names, not numbers.**"
        },
        {
          "id": "NYC03-E08",
          "part": 1,
          "type": "listen",
          "say": "Excuse me, is the museum far?",
          "options": [
            "Excuse me, is the museum free?",
            "Excuse me, is the museum open?",
            "Excuse me, is the museum far?"
          ],
          "correctAnswer": "Excuse me, is the museum far?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "O Lucas quer saber a distância.",
          "explanation": "Isso! **Is the museum far?** = O museu é longe?",
          "correction": "Você ouviu: **Excuse me, is the museum far?** (far = longe)"
        },
        {
          "id": "NYC03-E09",
          "part": 1,
          "type": "choice",
          "before": "\"Have a good ",
          "after": "!\" is a friendly way to say goodbye.",
          "options": [
            "day one",
            "one",
            "bye"
          ],
          "correctAnswer": "one",
          "hint": "É uma despedida bem comum nos EUA.",
          "explanation": "Isso! **Have a good one!** = Tenha um bom dia! (ou boa tarde, boa noite...)",
          "correction": "A resposta é **one**: Have a good one! = Tenha um bom dia!"
        },
        {
          "id": "NYC03-E10",
          "part": 2,
          "type": "choice",
          "before": "If the number on the taxi roof is on, the taxi is ",
          "after": ".",
          "options": [
            "free",
            "busy",
            "broken"
          ],
          "correctAnswer": "free",
          "hint": "Luz do teto acesa = pode chamar.",
          "explanation": "Exato! Número aceso = táxi **free** (livre).",
          "correction": "É **free**: número aceso = táxi livre; luz apagada = tem passageiro."
        },
        {
          "id": "NYC03-E11",
          "part": 2,
          "type": "type",
          "before": "To stop a yellow taxi, raise your ",
          "after": ".",
          "answer": "arm",
          "hint": "Levante o ___ para chamar o táxi.",
          "explanation": "Certo! **Raise your arm** = levante o braço.",
          "correction": "A resposta é **arm** (braço): raise your arm."
        },
        {
          "id": "NYC03-E12",
          "part": 2,
          "type": "choice",
          "before": "A red hand at the crosswalk means \"",
          "after": "\".",
          "options": [
            "don't walk",
            "walk",
            "run"
          ],
          "correctAnswer": "don't walk",
          "hint": "Mãozinha vermelha = pare.",
          "explanation": "Isso! Mão vermelha = **don't walk** (não atravesse).",
          "correction": "É **don't walk**: mão vermelha = não atravesse; bonequinho branco = walk."
        },
        {
          "id": "NYC03-E13",
          "part": 2,
          "type": "build",
          "prompt": "Olhe para os dois lados!",
          "answer": [
            "Look",
            "both",
            "ways"
          ],
          "bank": [
            "side",
            "ways",
            "Look",
            "both",
            "two",
            "looks"
          ],
          "hint": "Os dois lados = **both ways**.",
          "explanation": "Muito bem! **Look both ways!**",
          "correction": "A frase certa é **Look both ways!** (olhe para os dois lados)"
        },
        {
          "id": "NYC03-E14",
          "part": 2,
          "type": "listen",
          "say": "In New York, the sidewalk is like a highway.",
          "options": [
            "In New York, the subway is like a highway.",
            "In New York, the sidewalk is like a highway.",
            "In New York, the sidewalk is a highway."
          ],
          "correctAnswer": "In New York, the sidewalk is like a highway.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "hint": "O Tony compara a calçada com uma estrada.",
          "explanation": "Isso! Na calçada de NY, ande rápido e pela direita.",
          "correction": "Você ouviu: **In New York, the sidewalk is like a highway.**"
        },
        {
          "id": "NYC03-E15",
          "part": 2,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "block",
              "quarteirão"
            ],
            [
              "crosswalk",
              "faixa de pedestre"
            ],
            [
              "sidewalk",
              "calçada"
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
          "hint": "Revisão das três partes.",
          "explanation": "Perfeito! Agora você se acha em Manhattan.",
          "correction": "block = **quarteirão** · crosswalk = **faixa de pedestre** · sidewalk = **calçada** · roof = **teto**"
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
