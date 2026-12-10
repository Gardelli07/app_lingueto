import createLessonScreen from "../../LessonScreen";
import { BUSINESS_STORAGE_KEY } from "../storage";
import { BZA1 } from "../../../../util/images";

// Global Trade (Business, Set 3, Módulo 1 Trade Talk) · Aula 1 — "About You" (A1).
// Roteiro do chefe (aulas_business_ Global TradeA2-B1_set03a03.txt). Exercise33, molde Fl01:
// cada parte traz o proprio glossary e dictionary.
// Resumo: Camila, 29, analista de comércio exterior na Verde Trading, em Itajaí, que exporta café brasileiro e importa máquinas. Ela lê bem em inglês, mas fala pouco. Nesta aula: apresentar-se e a empresa ("I'm an import and export analyst at...", "We export coffee to Europe"), falar dos produtos e mercados ("Our main market is..."), das responsabilidades ("I'm responsible for...", "I deal with...") e da experiência ("I've worked in foreign trade for five years").
// Audios em mp3/BZ/A0-A1 (Trd01P1-6 das partes, Trd01L1-2 dos listens).
// Imagens em assets/BZ/A0-A1 (mapa BZA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "About You",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "Meet Camila",
          "imageDescription": "Camila, 29, num escritório moderno em Itajaí com vista para o porto e guindastes de contêineres; ela segura uma caneca de café e olha um email em inglês no computador",
          "image": BZA1.Trd01P1,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Trd01P1.mp3"),
          "audioDurationMs": 36560,
          "blocks": [
            {
              "kind": "p",
              "text": "Camila is 29 and she works at Verde Trading, a company in Itajaí, in_the_south_of Brazil. Verde Trading exports Brazilian coffee and imports machines for the_coffee_industry."
            },
            {
              "kind": "p",
              "text": "Camila reads emails in English every day. She uses translation_tools a_lot. But now her boss wants her to speak with clients and suppliers on calls, and she's_worried."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Roberto",
                  "text": "Camila, from_next_month, you'll_handle the calls with Germany and China."
                },
                {
                  "who": "Camila",
                  "text": "Me? In English? I'm not ready, Roberto!"
                },
                {
                  "who": "Roberto",
                  "text": "You know the business better_than_anyone. The English will come. Let's start with the_basics."
                }
              ]
            }
          ],
          "glossary": {
            "in the south of": "no sul do",
            "the coffee industry": "a indústria do café",
            "translation tools": "ferramentas de tradução",
            "a lot": "muito",
            "she's worried": "ela está preocupada",
            "from next month": "a partir do mês que vem",
            "you'll handle": "você vai cuidar de",
            "better than anyone": "melhor que ninguém",
            "the basics": "o básico"
          },
          "dictionary": {
            "camila": "Camila",
            "is": "é / está",
            "29": "29",
            "and": "e",
            "she": "ela",
            "works": "funciona",
            "at": "em / no / na / às",
            "verde": "Verde (nome da empresa)",
            "trading": "comércio / trading",
            "a": "um / uma",
            "company": "empresa",
            "in": "em / no / na",
            "itajaí": "Itajaí",
            "the": "o / a / os / as",
            "south": "sul",
            "of": "de",
            "brazil": "Brasil",
            "exports": "exporta",
            "brazilian": "brasileiro(a)",
            "coffee": "café",
            "imports": "importa · importações",
            "machines": "máquinas",
            "for": "para / por",
            "industry": "indústria",
            "reads": "lê",
            "emails": "emails",
            "english": "inglês",
            "every": "todo(a) / cada",
            "day": "dia",
            "uses": "usa",
            "translation": "tradução",
            "tools": "ferramentas",
            "lot": "monte (a lot of = muito)",
            "but": "mas",
            "now": "agora",
            "her": "dela / ela",
            "boss": "chefe (jeito simpático de chamar o cliente)",
            "wants": "quer",
            "to": "para / a",
            "speak": "falam / falar",
            "with": "com",
            "clients": "clientes",
            "suppliers": "fornecedores",
            "on": "em / no / na",
            "calls": "liga para",
            "she's": "ela é / ela está",
            "worried": "preocupada",
            "from": "de / desde",
            "next": "próximo(a)",
            "month": "mês",
            "you'll": "você vai",
            "handle": "alça",
            "germany": "Alemanha",
            "china": "China",
            "me": "me / mim",
            "i'm": "eu estou / eu sou",
            "not": "não",
            "ready": "pronto(s) / em mãos",
            "roberto": "Roberto",
            "you": "você / vocês",
            "know": "saber / sabe",
            "business": "negócios",
            "better": "melhor",
            "than": "do que",
            "anyone": "qualquer pessoa",
            "will": "vai / vão",
            "come": "vir (come on = anda logo)",
            "let's": "vamos",
            "start": "comece / começar",
            "basics": "básico",
            "in the south of": "no sul do",
            "the coffee industry": "a indústria do café",
            "translation tools": "ferramentas de tradução",
            "a lot": "muito",
            "she's worried": "ela está preocupada",
            "from next month": "a partir do mês que vem",
            "you'll handle": "você vai cuidar de",
            "better than anyone": "melhor que ninguém",
            "the basics": "o básico"
          }
        },
        {
          "title": "Who are you?",
          "imageDescription": "Uma chamada de vídeo com um comprador alemão de terno casual; Camila na tela pequena, sorrindo de nervoso, com o logo da Verde Trading atrás",
          "image": BZA1.Trd01P2,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Trd01P2.mp3"),
          "audioDurationMs": 26400,
          "blocks": [
            {
              "kind": "p",
              "text": "Her first call is with Klaus Weber, a coffee_buyer from Hamburg, Germany. Camila prepared_her_introduction."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Klaus",
                  "text": "Good morning! Klaus Weber, from Hanse Coffee."
                },
                {
                  "who": "Camila",
                  "text": "Good morning, Klaus! I'm Camila Rocha. I'm an import_and_export_analyst at Verde Trading, in Brazil. I'll be your_contact for the coffee_shipments."
                },
                {
                  "who": "Klaus",
                  "text": "Nice to meet you, Camila. Finally_a_face, not only emails!"
                },
                {
                  "who": "Camila",
                  "text": "Ha! Yes, nice to meet you too."
                }
              ]
            }
          ],
          "glossary": {
            "coffee buyer": "comprador de café",
            "prepared her introduction": "preparou a apresentação",
            "import and export analyst": "analista de importação e exportação",
            "your contact": "seu contato",
            "coffee shipments": "embarques de café",
            "finally a face": "finalmente um rosto"
          },
          "dictionary": {
            "her": "dela / ela",
            "first": "primeiro(a)",
            "call": "chamamos / chamar",
            "is": "é / está",
            "with": "com",
            "klaus": "Klaus",
            "weber": "Weber (sobrenome)",
            "a": "um / uma",
            "coffee": "café",
            "buyer": "comprador",
            "from": "de / desde",
            "hamburg": "Hamburgo",
            "germany": "Alemanha",
            "camila": "Camila",
            "prepared": "preparou",
            "introduction": "apresentação",
            "good": "bom / boa",
            "morning": "manhã",
            "hanse": "Hanse (nome da empresa)",
            "i'm": "eu estou / eu sou",
            "rocha": "Rocha (sobrenome)",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "import": "importar · importação",
            "and": "e",
            "export": "exportar",
            "analyst": "analista",
            "at": "em / no / na / às",
            "verde": "Verde (nome da empresa)",
            "trading": "comércio / trading",
            "in": "em / no / na",
            "brazil": "Brasil",
            "i'll": "eu vou",
            "be": "ser / estar (be careful = tome cuidado)",
            "your": "seu / sua / de vocês",
            "contact": "contate / entre em contato",
            "for": "para / por",
            "the": "o / a / os / as",
            "shipments": "embarques",
            "nice": "legal / bom",
            "to": "para / a",
            "meet": "encontrar / encontre",
            "you": "você / vocês",
            "finally": "finalmente",
            "face": "rosto",
            "not": "não",
            "only": "só / apenas",
            "emails": "emails",
            "ha": "ha",
            "yes": "sim",
            "too": "também",
            "coffee buyer": "comprador de café",
            "prepared her introduction": "preparou a apresentação",
            "import and export analyst": "analista de importação e exportação",
            "your contact": "seu contato",
            "coffee shipments": "embarques de café",
            "finally a face": "finalmente um rosto"
          }
        },
        {
          "title": "Our company",
          "imageDescription": "Uma apresentação simples compartilhada na tela: mapa do Brasil com uma fazenda de café em Minas Gerais e o porto de Itajaí; números grandes: '20 years', '300 containers a year', '15 countries'",
          "image": BZA1.Trd01P3,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Trd01P3.mp3"),
          "audioDurationMs": 42240,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Klaus",
                  "text": "Can you tell me a_bit_about Verde Trading?"
                },
                {
                  "who": "Camila",
                  "text": "Sure. We're a_family_company, founded_twenty_years_ago. We export green_coffee from Minas Gerais, about three hundred containers a_year. Our main_market is Europe, but we also sell to the US and Japan."
                },
                {
                  "who": "Klaus",
                  "text": "And you import too?"
                },
                {
                  "who": "Camila",
                  "text": "Yes, we import roasting_machines from China and sell them to Brazilian_roasters."
                }
              ]
            },
            {
              "kind": "ad",
              "badge": "TALKING ABOUT YOUR COMPANY",
              "title": "USEFUL PHRASES",
              "text": "We're a_family_company / a multinational / a trading company.\nWe were founded in 2006.\nWe export coffee to Europe.\nWe import machines from China.\nOur main_market is Europe.\nWe ship about 300 containers a_year."
            }
          ],
          "glossary": {
            "a bit about": "um pouco sobre",
            "a family company": "uma empresa familiar",
            "founded twenty years ago": "fundada há vinte anos",
            "green coffee": "café verde (cru)",
            "a year": "por ano",
            "main market": "principal mercado",
            "roasting machines": "máquinas de torra",
            "brazilian roasters": "torrefações brasileiras"
          },
          "dictionary": {
            "can": "pode / podemos / consegue",
            "you": "você / vocês",
            "tell": "contar / dizer (tell me about it = nem me fala)",
            "me": "me / mim",
            "a": "um / uma",
            "bit": "pouco (a bit = um pouco)",
            "about": "cerca de / sobre",
            "verde": "Verde (nome da empresa)",
            "trading": "comércio / trading",
            "sure": "claro",
            "we're": "nós estamos",
            "family": "família",
            "company": "empresa",
            "founded": "fundada",
            "twenty": "vinte",
            "years": "anos",
            "ago": "atrás (years ago = anos atrás)",
            "we": "nós / a gente",
            "export": "exportar",
            "green": "verde",
            "coffee": "café",
            "from": "de / desde",
            "minas": "Minas (Minas Gerais)",
            "gerais": "Gerais (Minas Gerais)",
            "three": "três",
            "hundred": "cem (one hundred)",
            "containers": "contêineres",
            "year": "ano",
            "our": "nosso(a)",
            "main": "principal",
            "market": "mercado",
            "is": "é / está",
            "europe": "Europa",
            "but": "mas",
            "also": "também",
            "sell": "vender (sell out = esgotar)",
            "to": "para / a",
            "the": "o / a / os / as",
            "US": "EUA (Estados Unidos)",
            "and": "e",
            "japan": "Japão",
            "import": "importar · importação",
            "too": "também",
            "yes": "sim",
            "roasting": "torra",
            "machines": "máquinas",
            "china": "China",
            "them": "eles / elas",
            "brazilian": "brasileiro(a)",
            "roasters": "torrefações",
            "useful": "útil",
            "phrases": "frases",
            "multinational": "multinacional",
            "were": "estavam / eram",
            "in": "em / no / na",
            "2006": "2006",
            "ship": "enviar / publicar (ship it = manda pra produção)",
            "300": "300",
            "a bit about": "um pouco sobre",
            "a family company": "uma empresa familiar",
            "founded twenty years ago": "fundada há vinte anos",
            "green coffee": "café verde (cru)",
            "a year": "por ano",
            "main market": "principal mercado",
            "roasting machines": "máquinas de torra",
            "brazilian roasters": "torrefações brasileiras"
          }
        },
        {
          "title": "What I do",
          "imageDescription": "Uma mesa de trabalho organizada com pastas de documentos de embarque, um calendário de navios e o computador com uma planilha de embarques",
          "image": BZA1.Trd01P4,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Trd01P4.mp3"),
          "audioDurationMs": 34400,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Klaus",
                  "text": "And what_exactly_do_you_do, Camila?"
                },
                {
                  "who": "Camila",
                  "text": "I'm responsible_for the export_documents and the shipments. I_deal_with the freight_forwarders and the customs_brokers. And I follow every container until_it_arrives."
                },
                {
                  "who": "Klaus",
                  "text": "Perfect. So you're the person I write to when something_goes_wrong!"
                },
                {
                  "who": "Camila",
                  "text": "Exactly. Or when something goes_right!"
                }
              ]
            },
            {
              "kind": "ad",
              "badge": "RESPONSIBILITIES",
              "title": "SAY WHAT YOU DO",
              "text": "I'm responsible_for the export_documents.\nI_deal_with freight_forwarders.\nI'm in_charge_of the imports from China.\nI handle the customs process.\nI follow_up_on the shipments."
            }
          ],
          "glossary": {
            "what exactly do you do": "o que exatamente você faz",
            "responsible for": "responsável por",
            "export documents": "documentos de exportação",
            "i deal with": "eu lido com",
            "freight forwarders": "agentes de carga",
            "customs brokers": "despachantes aduaneiros",
            "until it arrives": "até chegar",
            "something goes wrong": "algo dá errado",
            "goes right": "dá certo",
            "in charge of": "responsável por",
            "follow up on": "acompanho"
          },
          "dictionary": {
            "and": "e",
            "what": "o que / qual",
            "exactly": "exatamente",
            "do": "(auxiliar de pergunta, sem tradução)",
            "you": "você / vocês",
            "camila": "Camila",
            "i'm": "eu estou / eu sou",
            "responsible": "responsável",
            "for": "para / por",
            "the": "o / a / os / as",
            "export": "exportar",
            "documents": "documentos",
            "shipments": "embarques",
            "i": "eu",
            "deal": "acordo / fechado",
            "with": "com",
            "freight": "frete",
            "forwarders": "agentes de carga",
            "customs": "alfândega",
            "brokers": "despachantes",
            "follow": "seguem",
            "every": "todo(a) / cada",
            "container": "contêiner (Docker)",
            "until": "até",
            "it": "isso / ele / ela",
            "arrives": "chega",
            "perfect": "perfeito",
            "so": "então / tão",
            "you're": "você é / você está",
            "person": "pessoa",
            "write": "escrever",
            "to": "para / a",
            "when": "quando",
            "something": "alguma coisa",
            "goes": "vai",
            "wrong": "errado",
            "or": "ou",
            "right": "direita / certo",
            "say": "dizer / diga",
            "in": "em / no / na",
            "charge": "cobrar · cobrança",
            "of": "de",
            "imports": "importa · importações",
            "from": "de / desde",
            "china": "China",
            "handle": "alça",
            "process": "processo",
            "up": "para cima (go up = subir)",
            "on": "em / no / na",
            "what exactly do you do": "o que exatamente você faz",
            "responsible for": "responsável por",
            "export documents": "documentos de exportação",
            "i deal with": "eu lido com",
            "freight forwarders": "agentes de carga",
            "customs brokers": "despachantes aduaneiros",
            "until it arrives": "até chegar",
            "something goes wrong": "algo dá errado",
            "goes right": "dá certo",
            "in charge of": "responsável por",
            "follow up on": "acompanho"
          }
        },
        {
          "title": "How long?",
          "imageDescription": "Camila contando nos dedos; um card com uma linha do tempo: 2019 'started at a freight forwarder', 2022 'Verde Trading'",
          "image": BZA1.Trd01P5,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Trd01P5.mp3"),
          "audioDurationMs": 25440,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Klaus",
                  "text": "How_long_have_you_worked in foreign_trade?"
                },
                {
                  "who": "Camila",
                  "text": "For five years. I_started_at a_freight_forwarder in Santos. I've_been_at Verde Trading since 2022."
                },
                {
                  "who": "Klaus",
                  "text": "So you know both_sides: logistics and trade."
                },
                {
                  "who": "Camila",
                  "text": "Yes, that_helps_a_lot."
                }
              ]
            },
            {
              "kind": "p",
              "text": "Remember: How long have you...? I've worked here for five years. I've_been_at the company since 2022. For + a period, since + a_starting_point."
            }
          ],
          "glossary": {
            "how long have you worked": "há quanto tempo você trabalha",
            "foreign trade": "comércio exterior",
            "i started at": "comecei em",
            "a freight forwarder": "um agente de carga",
            "i've been at": "estou na",
            "both sides": "os dois lados",
            "that helps a lot": "isso ajuda muito",
            "a starting point": "um ponto de início"
          },
          "dictionary": {
            "how": "como",
            "long": "longo(a) / comprida",
            "have": "têm / ter",
            "you": "você / vocês",
            "worked": "trabalhei / trabalhou",
            "in": "em / no / na",
            "foreign": "estrangeiro / exterior (foreign trade = comércio exterior)",
            "trade": "comércio",
            "for": "para / por",
            "five": "cinco",
            "years": "anos",
            "i": "eu",
            "started": "começaram",
            "at": "em / no / na / às",
            "a": "um / uma",
            "freight": "frete",
            "forwarder": "agente de carga",
            "santos": "Santos",
            "i've": "eu já",
            "been": "(has been coming = vem há)",
            "verde": "Verde (nome da empresa)",
            "trading": "comércio / trading",
            "since": "desde",
            "2022": "2022",
            "so": "então / tão",
            "know": "saber / sabe",
            "both": "os dois / ambos",
            "sides": "lados",
            "logistics": "logística",
            "and": "e",
            "yes": "sim",
            "that": "isso / aquilo / que",
            "helps": "ajuda",
            "lot": "monte (a lot of = muito)",
            "remember": "lembre-se",
            "here": "aqui",
            "the": "o / a / os / as",
            "company": "empresa",
            "period": "período",
            "starting": "começando",
            "point": "ponto",
            "how long have you worked": "há quanto tempo você trabalha",
            "foreign trade": "comércio exterior",
            "i started at": "comecei em",
            "a freight forwarder": "um agente de carga",
            "i've been at": "estou na",
            "both sides": "os dois lados",
            "that helps a lot": "isso ajuda muito",
            "a starting point": "um ponto de início"
          }
        },
        {
          "title": "After the call",
          "imageDescription": "Camila tirando o fone de ouvido, aliviada; Roberto na porta da sala fazendo sinal de positivo; pela janela, um navio porta-contêineres saindo do porto",
          "image": BZA1.Trd01P6,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Trd01P6.mp3"),
          "audioDurationMs": 27280,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Roberto",
                  "text": "So? How_was_it?"
                },
                {
                  "who": "Camila",
                  "text": "Better_than_I_expected! I made_some_mistakes, but Klaus understood everything."
                },
                {
                  "who": "Roberto",
                  "text": "That's_the_point. Clients don't need perfect English. They need someone who knows_the_business and answers_clearly."
                }
              ]
            },
            {
              "kind": "p",
              "text": "That night, Camila writes her new introduction on a card and keeps_it_next_to her computer: I'm Camila, an import and export analyst at Verde Trading. I'm responsible for the export documents and shipments."
            }
          ],
          "glossary": {
            "how was it": "como foi",
            "better than i expected": "melhor do que eu esperava",
            "made some mistakes": "cometi alguns erros",
            "that's the point": "é isso que importa",
            "knows the business": "conhece o negócio",
            "answers clearly": "responde com clareza",
            "keeps it next to": "deixa ao lado de"
          },
          "dictionary": {
            "so": "então / tão",
            "how": "como",
            "was": "era / foi",
            "it": "isso / ele / ela",
            "better": "melhor",
            "than": "do que",
            "i": "eu",
            "expected": "esperado",
            "made": "fez / conseguiu",
            "some": "alguns / algumas",
            "mistakes": "erros",
            "but": "mas",
            "klaus": "Klaus",
            "understood": "entendido / entendeu",
            "everything": "tudo",
            "that's": "isso é",
            "the": "o / a / os / as",
            "point": "ponto",
            "clients": "clientes",
            "don't": "não",
            "need": "precisam / precisar",
            "perfect": "perfeito",
            "english": "inglês",
            "they": "eles / elas",
            "someone": "alguém",
            "who": "que / quem",
            "knows": "sabe / conhece",
            "business": "negócios",
            "and": "e",
            "answers": "respostas",
            "clearly": "claramente",
            "that": "isso / aquilo / que",
            "night": "noite",
            "camila": "Camila",
            "writes": "escreve",
            "her": "dela / ela",
            "new": "novo(a)",
            "introduction": "apresentação",
            "on": "em / no / na",
            "a": "um / uma",
            "card": "cartão",
            "keeps": "continua",
            "next": "próximo(a)",
            "to": "para / a",
            "computer": "computador",
            "i'm": "eu estou / eu sou",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "import": "importar · importação",
            "export": "exportar",
            "analyst": "analista",
            "at": "em / no / na / às",
            "verde": "Verde (nome da empresa)",
            "trading": "comércio / trading",
            "responsible": "responsável",
            "for": "para / por",
            "documents": "documentos",
            "shipments": "embarques",
            "how was it": "como foi",
            "better than i expected": "melhor do que eu esperava",
            "made some mistakes": "cometi alguns erros",
            "that's the point": "é isso que importa",
            "knows the business": "conhece o negócio",
            "answers clearly": "responde com clareza",
            "keeps it next to": "deixa ao lado de"
          }
        }
      ],
      "questions": [
        {
          "id": "TRD01-E01",
          "part": 0,
          "type": "choice",
          "before": "Verde Trading exports Brazilian ",
          "after": " and imports machines.",
          "options": [
            "coffee",
            "sugar",
            "soy"
          ],
          "correctAnswer": "coffee",
          "hint": "O produto de exportação.",
          "explanation": "Isso! **Coffee**.",
          "correction": "É **coffee**."
        },
        {
          "id": "TRD01-E02",
          "part": 0,
          "type": "listen",
          "say": "You know the business better than anyone.",
          "options": [
            "You know the business better than everyone else does.",
            "You know the business is better than anyone.",
            "You know the business better than anyone."
          ],
          "correctAnswer": "You know the business better than anyone.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Trd01L1.mp3"),
          "hint": "O que o Roberto diz para a Camila.",
          "explanation": "Isso! Melhor que ninguém.",
          "correction": "Você ouviu: **You know the business better than anyone.**"
        },
        {
          "id": "TRD01-E03",
          "part": 1,
          "type": "build",
          "prompt": "Eu sou analista de importação e exportação na Verde Trading.",
          "answer": [
            "I'm",
            "an",
            "import",
            "and",
            "export",
            "analyst",
            "at",
            "Verde",
            "Trading"
          ],
          "bank": [
            "at",
            "Verde",
            "I'm",
            "Trading",
            "analyst",
            "and",
            "an",
            "a",
            "import",
            "in",
            "export"
          ],
          "hint": "Antes de import (som de vogal): **an**.",
          "explanation": "Muito bem! **I'm an import and export analyst at Verde Trading.**",
          "correction": "A frase certa é **I'm an import and export analyst at Verde Trading.**"
        },
        {
          "id": "TRD01-E04",
          "part": 1,
          "type": "choice",
          "before": "I'll be your ",
          "after": " for the coffee shipments.",
          "options": [
            "contract",
            "client",
            "contact"
          ],
          "correctAnswer": "contact",
          "hint": "Seu contato.",
          "explanation": "Certo! **Your contact**.",
          "correction": "É **contact**."
        },
        {
          "id": "TRD01-E05",
          "part": 2,
          "type": "choice",
          "before": "Our main ",
          "after": " is Europe.",
          "options": [
            "market",
            "marker",
            "product"
          ],
          "correctAnswer": "market",
          "hint": "Principal mercado.",
          "explanation": "Isso! **Main market**.",
          "correction": "É **market**."
        },
        {
          "id": "TRD01-E06",
          "part": 2,
          "type": "type",
          "before": "We were ",
          "after": " in 2006.",
          "answer": "founded",
          "hint": "Fundada = ___.",
          "explanation": "Certo! **We were founded in 2006.**",
          "correction": "A resposta é **founded**."
        },
        {
          "id": "TRD01-E07",
          "part": 3,
          "type": "build",
          "prompt": "Eu sou responsável pelos documentos de exportação.",
          "answer": [
            "I'm",
            "responsible",
            "for",
            "the",
            "export",
            "documents"
          ],
          "bank": [
            "I'm",
            "the",
            "export",
            "responsible",
            "documents",
            "for",
            "responsible",
            "of"
          ],
          "hint": "Responsável POR = responsible **for**.",
          "explanation": "Muito bem! **I'm responsible for the export documents.**",
          "correction": "A frase certa é **I'm responsible for the export documents.** (responsible **for**)."
        },
        {
          "id": "TRD01-E08",
          "part": 3,
          "type": "choice",
          "before": "I deal ",
          "after": " the freight forwarders.",
          "options": [
            "with",
            "for",
            "to"
          ],
          "correctAnswer": "with",
          "hint": "Lidar COM = deal ___.",
          "explanation": "Isso! **Deal with**.",
          "correction": "É **with**."
        },
        {
          "id": "TRD01-E09",
          "part": 4,
          "type": "listen",
          "say": "How long have you worked in foreign trade?",
          "options": [
            "How long did you work in foreign trade?",
            "How long have you worked in foreign trade?",
            "How long have you walked in foreign trade?"
          ],
          "correctAnswer": "How long have you worked in foreign trade?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Trd01L2.mp3"),
          "hint": "A pergunta do Klaus.",
          "explanation": "Isso! Há quanto tempo você trabalha com comex?",
          "correction": "Você ouviu: **How long have you worked in foreign trade?**"
        },
        {
          "id": "TRD01-E10",
          "part": 4,
          "type": "choice",
          "before": "I've been at Verde Trading ",
          "after": " 2022.",
          "options": [
            "since",
            "for",
            "from"
          ],
          "correctAnswer": "since",
          "hint": "Ponto de início: since.",
          "explanation": "Certo! **Since 2022**.",
          "correction": "É **since** (ponto de início)."
        },
        {
          "id": "TRD01-E11",
          "part": 5,
          "type": "type",
          "before": "Better than I ",
          "after": "!",
          "answer": "expected",
          "hint": "Esperava = ___.",
          "explanation": "Isso! **Better than I expected.**",
          "correction": "A resposta é **expected**."
        },
        {
          "id": "TRD01-E12",
          "part": 5,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "freight forwarder",
              "agente de carga"
            ],
            [
              "customs broker",
              "despachante aduaneiro"
            ],
            [
              "shipment",
              "embarque"
            ],
            [
              "main market",
              "principal mercado"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão da aula.",
          "explanation": "Perfeito! Você já se apresenta no comex.",
          "correction": "freight forwarder = **agente de carga** · customs broker = **despachante aduaneiro** · shipment = **embarque** · main market = **principal mercado**"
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
  storageKey: BUSINESS_STORAGE_KEY,
  // Volta para as aulas do Modulo 1 de Global Trade.
  nextRouteName: "GlobalTradeClasses",
  nextRouteParams: { topicNum: "01" },
  screenName: "BusinessA0A1LessonScreen",
});
