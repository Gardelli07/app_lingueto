import createLessonScreen from "../../LessonScreen";
import { BUSINESS_STORAGE_KEY } from "../storage";
import { BZA1 } from "../../../../util/images";

// Tech Talk (Business, Set 2, Módulo 1 Talking About Your Work) · Aula 1 — "About You" (A1).
// Roteiro do chefe (aulas_business_IT A2-B1_set02a02.txt). Exercise33, molde Fl01:
// cada parte traz o proprio glossary e dictionary.
// Resumo: Bruno, 24, desenvolvedor back-end de São Paulo, começa a trabalhar remoto na Nexa, uma empresa internacional de tecnologia. Ele entende bem o inglês escrito, mas trava para falar. Nesta aula: apresentar-se numa call ("I'm a back-end developer", "I'm based in..."), falar das tecnologias que usa ("I work mostly with...", "I'm familiar with..."), apresentar os colegas ("She's in charge of...") e dizer há quanto tempo faz isso ("I've been a developer for three years").
// Audios em mp3/BZ/A0-A1 (Tec01P1-6 das partes, Tec01L1-2 dos listens).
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
          "title": "Day one",
          "imageDescription": "Bruno, 24, em casa em São Paulo, sentado na frente de dois monitores com código, fone de ouvido com microfone, nervoso, olhando o relógio; na tela, um convite de reunião 'Welcome call – 9:00'",
          "image": BZA1.Tec01P1,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Tec01P1.mp3"),
          "audioDurationMs": 32800,
          "blocks": [
            {
              "kind": "p",
              "text": "Bruno is 24 and he's a back-end_developer from São Paulo. Today is his first_day at Nexa, an international tech_company. He works_remotely, with people from all_over_the_world."
            },
            {
              "kind": "p",
              "text": "Bruno reads English every day: documentation, error messages, forums. But speaking is a_different_story. When he has to talk, he_freezes."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Bruno",
                  "text": "OK, Bruno. Breathe. It's just a call."
                },
                {
                  "who": "Ken",
                  "text": "Good morning, Bruno! Welcome to Nexa. I'm Ken, your team_lead. Can_you_hear_me OK?"
                },
                {
                  "who": "Bruno",
                  "text": "Yes, I can hear you. Good morning!"
                }
              ]
            }
          ],
          "glossary": {
            "back-end developer": "desenvolvedor back-end",
            "first day": "primeiro dia",
            "tech company": "empresa de tecnologia",
            "works remotely": "trabalha remoto",
            "all over the world": "do mundo todo",
            "a different story": "outra história",
            "he freezes": "ele trava",
            "team lead": "líder da equipe",
            "can you hear me": "você está me ouvindo"
          },
          "dictionary": {
            "bruno": "Bruno",
            "is": "é / está",
            "24": "24",
            "and": "e",
            "he's": "ele está / ele é",
            "a": "um / uma",
            "back-end": "back-end (parte do servidor)",
            "developer": "desenvolvedor",
            "from": "de / desde",
            "são": "São (São Paulo)",
            "paulo": "Paulo (São Paulo)",
            "today": "hoje",
            "his": "dele / seu",
            "first": "primeiro(a)",
            "day": "dia",
            "at": "em / no / na / às",
            "nexa": "Nexa (nome da empresa)",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "international": "internacional",
            "tech": "tecnologia",
            "company": "empresa",
            "he": "ele",
            "works": "funciona",
            "remotely": "remotamente",
            "with": "com",
            "people": "pessoas",
            "all": "todo(a) / tudo",
            "over": "sobre / para o lado (one block over)",
            "the": "o / a / os / as",
            "world": "mundo",
            "reads": "lê",
            "english": "inglês",
            "every": "todo(a) / cada",
            "documentation": "documentação",
            "error": "erro",
            "messages": "mensagens",
            "forums": "fóruns",
            "but": "mas",
            "speaking": "falar / fala",
            "different": "diferentes",
            "story": "história · Story? = e aí? (Dublin)",
            "when": "quando",
            "has": "tem",
            "to": "para / a",
            "talk": "conversar / falar",
            "freezes": "trava / congela",
            "ok": "ok",
            "breathe": "respire",
            "it's": "é / está",
            "just": "só / apenas",
            "call": "chamamos / chamar",
            "good": "bom / boa",
            "morning": "manhã",
            "welcome": "bem-vindo(s)",
            "i'm": "eu estou / eu sou",
            "ken": "Ken",
            "your": "seu / sua / de vocês",
            "team": "equipe",
            "lead": "líder",
            "can": "pode / podemos / consegue",
            "you": "você / vocês",
            "hear": "ouvem / ouvir",
            "me": "me / mim",
            "yes": "sim",
            "i": "eu",
            "back-end developer": "desenvolvedor back-end",
            "first day": "primeiro dia",
            "tech company": "empresa de tecnologia",
            "works remotely": "trabalha remoto",
            "all over the world": "do mundo todo",
            "a different story": "outra história",
            "he freezes": "ele trava",
            "team lead": "líder da equipe",
            "can you hear me": "você está me ouvindo"
          }
        },
        {
          "title": "Hi, everyone",
          "imageDescription": "Uma chamada de vídeo com cinco janelas: Bruno, Ken (americano, 40), Sofia, Omar e Mia; Bruno falando com a mão levantada num aceno tímido",
          "image": BZA1.Tec01P2,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Tec01P2.mp3"),
          "audioDurationMs": 25920,
          "blocks": [
            {
              "kind": "p",
              "text": "At ten, Ken introduces_Bruno_to the team on a video call."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Ken",
                  "text": "Everyone, this is Bruno, our new back-end developer. Bruno, do you want to say_a_few_words?"
                },
                {
                  "who": "Bruno",
                  "text": "Sure. Hi, everyone! I'm Bruno. I'm a back-end developer and I'm_based_in São Paulo, Brazil. I'm really happy to join_the_team."
                },
                {
                  "who": "Mia",
                  "text": "Welcome, Bruno! Great_to_have_you_here."
                },
                {
                  "who": "Omar",
                  "text": "Welcome_aboard!"
                }
              ]
            },
            {
              "kind": "p",
              "text": "Short and simple: your name, your role, where you are. That's all you need."
            }
          ],
          "glossary": {
            "introduces bruno to": "apresenta o Bruno para",
            "say a few words": "dizer algumas palavras",
            "i'm based in": "eu moro / trabalho em",
            "join the team": "entrar na equipe",
            "great to have you here": "que bom ter você aqui",
            "welcome aboard": "bem-vindo a bordo"
          },
          "dictionary": {
            "at": "em / no / na / às",
            "ten": "dez",
            "ken": "Ken",
            "introduces": "apresenta",
            "bruno": "Bruno",
            "to": "para / a",
            "the": "o / a / os / as",
            "team": "equipe",
            "on": "em / no / na",
            "a": "um / uma",
            "video": "vídeo",
            "call": "chamamos / chamar",
            "everyone": "todo mundo",
            "this": "isto / este / esta",
            "is": "é / está",
            "our": "nosso(a)",
            "new": "novo(a)",
            "back-end": "back-end (parte do servidor)",
            "developer": "desenvolvedor",
            "do": "(auxiliar de pergunta, sem tradução)",
            "you": "você / vocês",
            "want": "querem / quer",
            "say": "dizer / diga",
            "few": "poucos",
            "words": "palavras",
            "sure": "claro",
            "hi": "oi",
            "i'm": "eu estou / eu sou",
            "and": "e",
            "based": "baseado (I'm based in = moro / trabalho em)",
            "in": "em / no / na",
            "são": "São (São Paulo)",
            "paulo": "Paulo (São Paulo)",
            "brazil": "Brasil",
            "really": "muito / de verdade",
            "happy": "feliz / felizes",
            "join": "participar / entrar",
            "welcome": "bem-vindo(s)",
            "great": "ótimo / grande",
            "have": "têm / ter",
            "here": "aqui",
            "aboard": "a bordo",
            "short": "curto(a)",
            "simple": "simples",
            "your": "seu / sua / de vocês",
            "name": "nome",
            "role": "vaga / cargo / função",
            "where": "onde",
            "are": "são / estão",
            "that's": "isso é",
            "all": "todo(a) / tudo",
            "need": "precisam / precisar",
            "introduces bruno to": "apresenta o Bruno para",
            "say a few words": "dizer algumas palavras",
            "i'm based in": "eu moro / trabalho em",
            "join the team": "entrar na equipe",
            "great to have you here": "que bom ter você aqui",
            "welcome aboard": "bem-vindo a bordo"
          }
        },
        {
          "title": "Your stack",
          "imageDescription": "Close da tela do Bruno com logos genéricos de linguagens e ferramentas (sem marcas reais) e um bloco de notas com as frases 'I work mostly with...', 'I'm familiar with...'",
          "image": BZA1.Tec01P3,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Tec01P3.mp3"),
          "audioDurationMs": 30400,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Sofia",
                  "text": "Bruno, what's_your_stack? What do you usually work with?"
                },
                {
                  "who": "Bruno",
                  "text": "I work_mostly_with Python and PostgreSQL. I'm also familiar_with Docker, but I'm not_an_expert."
                },
                {
                  "who": "Sofia",
                  "text": "Nice. We use a_lot_of Python here."
                },
                {
                  "who": "Bruno",
                  "text": "Great! And I'm learning Go right_now."
                }
              ]
            },
            {
              "kind": "ad",
              "badge": "TALKING ABOUT YOUR STACK",
              "title": "USEFUL PHRASES",
              "text": "I work_mostly_with Python.\nI have_experience_in APIs and databases.\nI'm familiar_with Docker.\nI'm not_an_expert in front-end.\nI'm learning Go right_now."
            }
          ],
          "glossary": {
            "what's your stack": "qual é a sua stack (tecnologias)",
            "work mostly with": "trabalho principalmente com",
            "familiar with": "familiarizado com",
            "not an expert": "não sou especialista",
            "a lot of": "muito",
            "right now": "agora / no momento",
            "have experience in": "tenho experiência em"
          },
          "dictionary": {
            "bruno": "Bruno",
            "what's": "o que é",
            "your": "seu / sua / de vocês",
            "stack": "pilha (short stack = poucas panquecas)",
            "what": "o que / qual",
            "do": "(auxiliar de pergunta, sem tradução)",
            "you": "você / vocês",
            "usually": "normalmente",
            "work": "funciona / trabalho",
            "with": "com",
            "i": "eu",
            "mostly": "principalmente",
            "python": "Python (linguagem)",
            "and": "e",
            "postgresql": "PostgreSQL (banco de dados)",
            "i'm": "eu estou / eu sou",
            "also": "também",
            "familiar": "familiarizado",
            "docker": "Docker",
            "but": "mas",
            "not": "não",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "expert": "especialista",
            "nice": "legal / bom",
            "we": "nós / a gente",
            "use": "usar",
            "a": "um / uma",
            "lot": "monte (a lot of = muito)",
            "of": "de",
            "here": "aqui",
            "great": "ótimo / grande",
            "learning": "aprendendo",
            "go": "ir / vão",
            "right": "direita / certo",
            "now": "agora",
            "useful": "útil",
            "phrases": "frases",
            "have": "têm / ter",
            "experience": "experiência",
            "in": "em / no / na",
            "apis": "APIs (interfaces de programação)",
            "databases": "bancos de dados",
            "front-end": "front-end (parte visual)",
            "what's your stack": "qual é a sua stack (tecnologias)",
            "work mostly with": "trabalho principalmente com",
            "familiar with": "familiarizado com",
            "not an expert": "não sou especialista",
            "a lot of": "muito",
            "right now": "agora / no momento",
            "have experience in": "tenho experiência em"
          }
        },
        {
          "title": "Meet the team",
          "imageDescription": "Um organograma simples na tela compartilhada pelo Ken, com fotos e cargos: Ken – Team Lead, Mia – Product Manager, Sofia – QA Engineer, Omar – DevOps Engineer, Bruno – Back-end Developer",
          "image": BZA1.Tec01P4,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Tec01P4.mp3"),
          "audioDurationMs": 25120,
          "blocks": [
            {
              "kind": "p",
              "text": "After the call, Ken shares_a_slide with the team."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Ken",
                  "text": "Mia is our product_manager. She's in_charge_of the product: what_we_build and when."
                },
                {
                  "who": "Ken",
                  "text": "Sofia is our QA_engineer. She tests everything before it goes_live."
                },
                {
                  "who": "Ken",
                  "text": "And Omar takes_care_of the infrastructure: servers, cloud and deploys."
                },
                {
                  "who": "Bruno",
                  "text": "So if a_deploy_fails, I talk to Omar?"
                },
                {
                  "who": "Ken",
                  "text": "Exactly. And if you have questions about a task, ask Mia or me."
                }
              ]
            }
          ],
          "glossary": {
            "shares a slide": "compartilha um slide",
            "product manager": "gerente de produto",
            "in charge of": "responsável por",
            "what we build": "o que construímos",
            "qa engineer": "engenheira de QA (testes)",
            "goes live": "vai para o ar",
            "takes care of": "cuida de",
            "a deploy fails": "um deploy falha"
          },
          "dictionary": {
            "after": "depois de",
            "the": "o / a / os / as",
            "call": "chamamos / chamar",
            "ken": "Ken",
            "shares": "divide",
            "a": "um / uma",
            "slide": "slide",
            "with": "com",
            "team": "equipe",
            "mia": "Mia",
            "is": "é / está",
            "our": "nosso(a)",
            "product": "produto",
            "manager": "gerente / gestor",
            "she's": "ela é / ela está",
            "in": "em / no / na",
            "charge": "cobrar · cobrança",
            "of": "de",
            "what": "o que / qual",
            "we": "nós / a gente",
            "build": "construir · build (versão compilada)",
            "and": "e",
            "when": "quando",
            "sofia": "Sofia",
            "qa": "QA (garantia de qualidade / testes)",
            "engineer": "engenheiro(a)",
            "she": "ela",
            "tests": "testa · testes",
            "everything": "tudo",
            "before": "antes (de)",
            "it": "isso / ele / ela",
            "goes": "vai",
            "live": "moram / morar",
            "omar": "Omar",
            "takes": "leva",
            "care": "cuidado (take care of = cuidar de)",
            "infrastructure": "infraestrutura",
            "servers": "garçons",
            "cloud": "nuvem",
            "deploys": "deploys (publicações do sistema)",
            "so": "então / tão",
            "if": "se",
            "deploy": "deploy (publicar o sistema)",
            "fails": "falha",
            "i": "eu",
            "talk": "conversar / falar",
            "to": "para / a",
            "exactly": "exatamente",
            "you": "você / vocês",
            "have": "têm / ter",
            "questions": "perguntas",
            "about": "cerca de / sobre",
            "task": "tarefa",
            "ask": "peça / perguntar",
            "or": "ou",
            "me": "me / mim",
            "shares a slide": "compartilha um slide",
            "product manager": "gerente de produto",
            "in charge of": "responsável por",
            "what we build": "o que construímos",
            "qa engineer": "engenheira de QA (testes)",
            "goes live": "vai para o ar",
            "takes care of": "cuida de",
            "a deploy fails": "um deploy falha"
          }
        },
        {
          "title": "How long?",
          "imageDescription": "Ken e Bruno numa call só os dois; Ken com uma caneca de café; na lateral, um card com a frase 'I've been a developer for three years'",
          "image": BZA1.Tec01P5,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Tec01P5.mp3"),
          "audioDurationMs": 32240,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Ken",
                  "text": "So, how_long_have_you_been a developer?"
                },
                {
                  "who": "Bruno",
                  "text": "I've been a developer for three years. Before_that, I was an_intern for one year."
                },
                {
                  "who": "Ken",
                  "text": "And how_long_have_you_worked_with Python?"
                },
                {
                  "who": "Bruno",
                  "text": "Since 2021. It's my favorite_language."
                }
              ]
            },
            {
              "kind": "ad",
              "badge": "GRAMMAR",
              "title": "HOW LONG?",
              "text": "How_long_have_you_been a developer?\nI've been a developer for three years.\nI've worked with Python since 2021.\nfor + a period: for two years, for six months\nsince + a starting point: since 2021, since January"
            }
          ],
          "glossary": {
            "how long have you been": "há quanto tempo você é",
            "before that": "antes disso",
            "an intern": "estagiário",
            "how long have you worked with": "há quanto tempo você trabalha com",
            "favorite language": "linguagem favorita"
          },
          "dictionary": {
            "so": "então / tão",
            "how": "como",
            "long": "longo(a) / comprida",
            "have": "têm / ter",
            "you": "você / vocês",
            "been": "(has been coming = vem há)",
            "a": "um / uma",
            "developer": "desenvolvedor",
            "i've": "eu já",
            "for": "para / por",
            "three": "três",
            "years": "anos",
            "before": "antes (de)",
            "that": "isso / aquilo / que",
            "i": "eu",
            "was": "era / foi",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "intern": "estagiário",
            "one": "um / uma",
            "year": "ano",
            "and": "e",
            "worked": "trabalhei / trabalhou",
            "with": "com",
            "python": "Python (linguagem)",
            "since": "desde",
            "2021": "2021",
            "it's": "é / está",
            "my": "meu / minha",
            "favorite": "favorito(a)",
            "language": "língua / idioma",
            "period": "período",
            "two": "dois / duas",
            "six": "seis",
            "months": "meses",
            "starting": "começando",
            "point": "ponto",
            "january": "janeiro",
            "how long have you been": "há quanto tempo você é",
            "before that": "antes disso",
            "an intern": "estagiário",
            "how long have you worked with": "há quanto tempo você trabalha com",
            "favorite language": "linguagem favorita"
          }
        },
        {
          "title": "Not perfect, but clear",
          "imageDescription": "Bruno no fim do dia, tirando o fone de ouvido, aliviado e sorrindo; um post-it no monitor escrito 'Clear > Perfect'",
          "image": BZA1.Tec01P6,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Tec01P6.mp3"),
          "audioDurationMs": 20640,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Bruno",
                  "text": "Ken, sorry_about_my_English. I know it's not perfect."
                },
                {
                  "who": "Ken",
                  "text": "Bruno, I_understood_everything. Half of this team speaks English as a_second_language. Clear is more_important_than perfect."
                },
                {
                  "who": "Bruno",
                  "text": "Thanks. That_helps_a_lot."
                }
              ]
            },
            {
              "kind": "p",
              "text": "That night, Bruno writes a note on a sticky_note and puts it on his monitor: Clear is better than perfect."
            }
          ],
          "glossary": {
            "sorry about my english": "desculpe pelo meu inglês",
            "i understood everything": "entendi tudo",
            "a second language": "uma segunda língua",
            "more important than": "mais importante que",
            "that helps a lot": "isso ajuda muito",
            "sticky note": "post-it"
          },
          "dictionary": {
            "ken": "Ken",
            "sorry": "desculpe / foi mal",
            "about": "cerca de / sobre",
            "my": "meu / minha",
            "english": "inglês",
            "i": "eu",
            "know": "saber / sabe",
            "it's": "é / está",
            "not": "não",
            "perfect": "perfeito",
            "bruno": "Bruno",
            "understood": "entendi",
            "everything": "tudo",
            "half": "metade",
            "of": "de",
            "this": "isto / este / esta",
            "team": "equipe",
            "speaks": "fala",
            "as": "como (same as = o mesmo que)",
            "a": "um / uma",
            "second": "segundo(a)",
            "language": "língua / idioma",
            "clear": "livre / afastado (stand clear = afaste-se)",
            "is": "é / está",
            "more": "mais",
            "important": "importante",
            "than": "do que",
            "thanks": "valeu / obrigado",
            "that": "isso / aquilo / que",
            "helps": "ajuda",
            "lot": "monte (a lot of = muito)",
            "night": "noite",
            "writes": "escreve",
            "note": "nota / mensagem curta",
            "on": "em / no / na",
            "sticky": "adesivo (sticky note = post-it)",
            "and": "e",
            "puts": "coloca",
            "it": "isso / ele / ela",
            "his": "dele / seu",
            "monitor": "monitor",
            "better": "melhor",
            "sorry about my english": "desculpe pelo meu inglês",
            "i understood everything": "entendi tudo",
            "a second language": "uma segunda língua",
            "more important than": "mais importante que",
            "that helps a lot": "isso ajuda muito",
            "sticky note": "post-it"
          }
        }
      ],
      "questions": [
        {
          "id": "TEC01-E01",
          "part": 0,
          "type": "choice",
          "before": "Bruno reads English every day, but when he has to talk, he ",
          "after": ".",
          "options": [
            "freezes",
            "sleeps",
            "leaves"
          ],
          "correctAnswer": "freezes",
          "hint": "O problema do Bruno com a fala.",
          "explanation": "Isso! **He freezes** = ele trava.",
          "correction": "Na história: when he has to talk, he **freezes**."
        },
        {
          "id": "TEC01-E02",
          "part": 0,
          "type": "listen",
          "say": "Good morning, Bruno! Can you hear me OK?",
          "options": [
            "Good morning, Bruno! Can you see me OK?",
            "Good morning, Bruno! Can you help me OK?",
            "Good morning, Bruno! Can you hear me OK?"
          ],
          "correctAnswer": "Good morning, Bruno! Can you hear me OK?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Tec01L1.mp3"),
          "hint": "A primeira pergunta de toda call.",
          "explanation": "Isso! **Can you hear me?** = está me ouvindo?",
          "correction": "Você ouviu: **Good morning, Bruno! Can you hear me OK?**"
        },
        {
          "id": "TEC01-E03",
          "part": 1,
          "type": "build",
          "prompt": "Eu moro em São Paulo, no Brasil.",
          "answer": [
            "I'm",
            "based",
            "in",
            "São",
            "Paulo",
            "Brazil"
          ],
          "bank": [
            "Paulo",
            "I'm",
            "São",
            "Brazil",
            "in",
            "base",
            "on",
            "based"
          ],
          "hint": "Para dizer onde você está: **I'm based in**.",
          "explanation": "Muito bem! **I'm based in São Paulo, Brazil.**",
          "correction": "A frase certa é **I'm based in São Paulo, Brazil.**"
        },
        {
          "id": "TEC01-E04",
          "part": 1,
          "type": "choice",
          "before": "Omar says: Welcome ",
          "after": "!",
          "options": [
            "abroad",
            "about",
            "aboard"
          ],
          "correctAnswer": "aboard",
          "hint": "Bem-vindo a bordo.",
          "explanation": "Certo! **Welcome aboard!**",
          "correction": "É **aboard** (a bordo). Abroad = no exterior."
        },
        {
          "id": "TEC01-E05",
          "part": 2,
          "type": "choice",
          "before": "I work ",
          "after": " with Python and PostgreSQL.",
          "options": [
            "mostly",
            "most",
            "almost"
          ],
          "correctAnswer": "mostly",
          "hint": "Principalmente = ___.",
          "explanation": "Isso! **I work mostly with...**",
          "correction": "É **mostly** (principalmente)."
        },
        {
          "id": "TEC01-E06",
          "part": 2,
          "type": "type",
          "before": "I'm also familiar ",
          "after": " Docker.",
          "answer": "with",
          "hint": "Familiarizado COM = familiar ___.",
          "explanation": "Certo! **Familiar with**.",
          "correction": "A resposta é **with**."
        },
        {
          "id": "TEC01-E07",
          "part": 3,
          "type": "listen",
          "say": "She's in charge of the product.",
          "options": [
            "She's in charge of the project.",
            "She's in charge of the product.",
            "She's in the charge of the product."
          ],
          "correctAnswer": "She's in charge of the product.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Tec01L2.mp3"),
          "hint": "O que a Mia faz.",
          "explanation": "Isso! **In charge of** = responsável por.",
          "correction": "Você ouviu: **She's in charge of the product.**"
        },
        {
          "id": "TEC01-E08",
          "part": 3,
          "type": "choice",
          "before": "Omar takes ",
          "after": " of the infrastructure.",
          "options": [
            "care",
            "charge",
            "part"
          ],
          "correctAnswer": "care",
          "hint": "Cuidar de = take ___ of.",
          "explanation": "Certo! **Takes care of**.",
          "correction": "É **care**: Omar **takes care of** the infrastructure."
        },
        {
          "id": "TEC01-E09",
          "part": 4,
          "type": "choice",
          "before": "I've been a developer ",
          "after": " three years.",
          "options": [
            "since",
            "for",
            "in"
          ],
          "correctAnswer": "for",
          "hint": "Período de tempo: for ou since?",
          "explanation": "Isso! **For** + período (three years).",
          "correction": "É **for**: for + período, since + ponto de início."
        },
        {
          "id": "TEC01-E10",
          "part": 4,
          "type": "build",
          "prompt": "Eu trabalho com Python desde 2021.",
          "answer": [
            "I've",
            "worked",
            "with",
            "Python",
            "since",
            "2021"
          ],
          "bank": [
            "Python",
            "with",
            "work",
            "for",
            "worked",
            "I've",
            "since",
            "2021"
          ],
          "hint": "Desde = **since**, com o present perfect.",
          "explanation": "Muito bem! **I've worked with Python since 2021.**",
          "correction": "A frase certa é **I've worked with Python since 2021.**"
        },
        {
          "id": "TEC01-E11",
          "part": 5,
          "type": "type",
          "before": "Clear is more important than ",
          "after": ".",
          "answer": "perfect",
          "hint": "O conselho do Ken.",
          "explanation": "Certo! Claro é mais importante que **perfect**.",
          "correction": "A resposta é **perfect**."
        },
        {
          "id": "TEC01-E12",
          "part": 5,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "team lead",
              "líder da equipe"
            ],
            [
              "in charge of",
              "responsável por"
            ],
            [
              "familiar with",
              "familiarizado com"
            ],
            [
              "welcome aboard",
              "bem-vindo a bordo"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão da aula.",
          "explanation": "Perfeito! Você já se apresenta em inglês.",
          "correction": "team lead = **líder da equipe** · in charge of = **responsável por** · familiar with = **familiarizado com** · welcome aboard = **bem-vindo a bordo**"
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
  // Volta para as aulas do Modulo 1 de Tech Talk.
  nextRouteName: "TechTalkClasses",
  nextRouteParams: { topicNum: "01" },
  screenName: "BusinessA0A1LessonScreen",
});
