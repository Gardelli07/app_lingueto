import createLessonScreen from "../../LessonScreen";
import { BUSINESS_STORAGE_KEY } from "../storage";
import { BZA1 } from "../../../../util/images";

// Get Hired (Business, Set 1, Módulo 1 Getting Ready) · Aula 3 — "Your LinkedIn" (A1).
// Roteiro do chefe (aulas_business_interviewA2-B1_set01a01.txt). Exercise33, molde Fl01:
// cada parte traz o proprio glossary e dictionary.
// Resumo: O LinkedIn em inglês: a foto e o headline (o que você faz + o que você oferece), a seção About em primeira pessoa, o selo Open to Work, como se conectar com recrutadores com uma nota curta, como responder à mensagem de um recrutador e por que recomendações e posts ajudam.
// Audios em mp3/BZ/A0-A1 (Job03P1-6 das partes, Job03L1-2 dos listens).
// Imagens em assets/BZ/A0-A1 (mapa BZA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Your LinkedIn",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "The headline",
          "imageDescription": "Perfil do LinkedIn da Júlia na tela do notebook, com uma foto profissional sorrindo e o campo do headline sendo editado",
          "image": BZA1.Job03P1,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job03P1.mp3"),
          "audioDurationMs": 28080,
          "blocks": [
            {
              "kind": "p",
              "text": "The_next_day, Leo looks at Júlia's LinkedIn profile. Everything is in Portuguese."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "Recruiters from abroad search in English. So your_profile needs to be in English too. Let's start with the headline."
                },
                {
                  "who": "Júlia",
                  "text": "Now it only has my job title, in Portuguese."
                },
                {
                  "who": "Leo",
                  "text": "Your headline is the line under_your_name. Say what you do and what_you_offer. For example: Customer Support Specialist, helping customers by chat, email and phone."
                },
                {
                  "who": "Júlia",
                  "text": "That sounds_so_professional!"
                }
              ]
            }
          ],
          "glossary": {
            "the next day": "no dia seguinte",
            "your profile": "seu perfil",
            "under your name": "embaixo do seu nome",
            "what you offer": "o que você oferece",
            "sounds so professional": "parece tão profissional"
          },
          "dictionary": {
            "the": "o / a / os / as",
            "next": "próximo(a)",
            "day": "dia",
            "leo": "Leo",
            "looks": "olha",
            "at": "em / no / na / às",
            "júlia's": "da Júlia",
            "linkedin": "LinkedIn",
            "profile": "perfil",
            "everything": "tudo",
            "is": "é / está",
            "in": "em / no / na",
            "portuguese": "português",
            "recruiters": "recrutadores",
            "from": "de / desde",
            "abroad": "no exterior",
            "search": "busca / buscar",
            "english": "inglês",
            "so": "então / tão",
            "your": "seu / sua / de vocês",
            "needs": "precisa",
            "to": "para / a",
            "be": "ser / estar (be careful = tome cuidado)",
            "too": "também",
            "let's": "vamos",
            "start": "comece / começar",
            "with": "com",
            "headline": "título do perfil",
            "now": "agora",
            "it": "isso / ele / ela",
            "only": "só / apenas",
            "has": "tem",
            "my": "meu / minha",
            "job": "trabalho / emprego",
            "title": "título",
            "line": "fila / linha",
            "under": "embaixo de",
            "name": "nome",
            "say": "dizer / diga",
            "what": "o que / qual",
            "you": "você / vocês",
            "do": "(auxiliar de pergunta, sem tradução)",
            "and": "e",
            "offer": "oferta",
            "for": "para / por",
            "example": "exemplo",
            "customer": "cliente",
            "support": "suporte",
            "specialist": "especialista",
            "helping": "ajudando",
            "customers": "clientes",
            "by": "de (by bike = de bicicleta)",
            "chat": "chat / bate-papo",
            "email": "e-mail",
            "phone": "celular / telefone",
            "that": "isso / aquilo / que",
            "sounds": "soa / parece",
            "professional": "profissional",
            "the next day": "no dia seguinte",
            "your profile": "seu perfil",
            "under your name": "embaixo do seu nome",
            "what you offer": "o que você oferece",
            "sounds so professional": "parece tão profissional"
          }
        },
        {
          "title": "About you",
          "imageDescription": "Close da seção 'About' do perfil com um texto curto em inglês de quatro linhas; Júlia digitando com concentração",
          "image": BZA1.Job03P2,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job03P2.mp3"),
          "audioDurationMs": 32960,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "Now the About section. Write it in the first_person, like_you're_talking_to the reader."
                },
                {
                  "who": "Júlia",
                  "text": "Can I write: I am a hard_worker and very friendly?"
                },
                {
                  "who": "Leo",
                  "text": "Everybody writes that. Show_it_with_facts instead."
                }
              ]
            },
            {
              "kind": "ad",
              "badge": "ABOUT",
              "title": "JÚLIA SOUZA",
              "text": "I help customers solve problems quickly_and_kindly.\nFor three years, I have supported an online store with more than 50,000 customers.\nI love creating guides that make support faster.\nI'm_looking_for a remote role in customer support."
            },
            {
              "kind": "p",
              "text": "Short, clear and true. Facts and numbers again!"
            }
          ],
          "glossary": {
            "first person": "primeira pessoa",
            "like you're talking to": "como se estivesse falando com",
            "hard worker": "trabalhadora / esforçada",
            "show it with facts": "mostre com fatos",
            "quickly and kindly": "rápido e com gentileza",
            "i'm looking for": "estou procurando"
          },
          "dictionary": {
            "now": "agora",
            "the": "o / a / os / as",
            "about": "cerca de / sobre",
            "section": "seção",
            "write": "escrever",
            "it": "isso / ele / ela",
            "in": "em / no / na",
            "first": "primeiro(a)",
            "person": "pessoa",
            "like": "como / gostar",
            "you're": "você é / você está",
            "talking": "falando",
            "to": "para / a",
            "reader": "leitor (de cartão)",
            "can": "pode / podemos / consegue",
            "i": "eu",
            "am": "sou / estou · (depois da hora) da manhã",
            "a": "um / uma",
            "hard": "difícil / duro",
            "worker": "trabalhador(a)",
            "and": "e",
            "very": "muito",
            "friendly": "amigável / simpático",
            "everybody": "todo mundo",
            "writes": "escreve",
            "that": "isso / aquilo / que",
            "show": "mostrar · espetáculo / show",
            "with": "com",
            "facts": "verdade / fato (gíria)",
            "instead": "em vez disso",
            "júlia": "Júlia",
            "souza": "Souza",
            "help": "ajuda",
            "customers": "clientes",
            "solve": "resolver",
            "problems": "problemas",
            "quickly": "rapidamente",
            "kindly": "com gentileza",
            "for": "para / por",
            "three": "três",
            "years": "anos",
            "have": "têm / ter",
            "supported": "dei suporte / atendi",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "online": "online / pela internet",
            "store": "loja",
            "more": "mais",
            "than": "do que",
            "50,000": "50,000",
            "love": "amar · na Inglaterra, também: querido(a) (jeito de chamar alguém)",
            "creating": "criar",
            "guides": "guias",
            "make": "fazer",
            "support": "suporte",
            "faster": "mais rápido",
            "i'm": "eu estou / eu sou",
            "looking": "olhando",
            "remote": "remoto",
            "role": "vaga / cargo / função",
            "customer": "cliente",
            "short": "curto(a)",
            "clear": "livre / afastado (stand clear = afaste-se)",
            "true": "verdade",
            "numbers": "números",
            "again": "de novo",
            "first person": "primeira pessoa",
            "like you're talking to": "como se estivesse falando com",
            "hard worker": "trabalhadora / esforçada",
            "show it with facts": "mostre com fatos",
            "quickly and kindly": "rápido e com gentileza",
            "i'm looking for": "estou procurando"
          }
        },
        {
          "title": "Open to work",
          "imageDescription": "Tela de configurações do LinkedIn com a opção 'Open to work' e a escolha 'Recruiters only' marcada; um ícone de cadeado ao lado",
          "image": BZA1.Job03P3,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job03P3.mp3"),
          "audioDurationMs": 17360,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "What_about the green Open_to_Work frame on the photo?"
                },
                {
                  "who": "Leo",
                  "text": "You can show it to everybody, or only to recruiters. Your boss can see the green frame."
                },
                {
                  "who": "Júlia",
                  "text": "Then recruiters_only, please!"
                },
                {
                  "who": "Leo",
                  "text": "Good_choice. Then add the job_titles you want and choose remote. Recruiters use these filters when they search."
                }
              ]
            }
          ],
          "glossary": {
            "what about": "e quanto a",
            "open to work": "disponível para trabalhar",
            "recruiters only": "só recrutadores",
            "good choice": "boa escolha",
            "job titles": "cargos"
          },
          "dictionary": {
            "what": "o que / qual",
            "about": "cerca de / sobre",
            "the": "o / a / os / as",
            "green": "verde",
            "open": "aberto(a)",
            "to": "para / a",
            "work": "funciona / trabalho",
            "frame": "moldura",
            "on": "em / no / na",
            "photo": "foto",
            "you": "você / vocês",
            "can": "pode / podemos / consegue",
            "show": "mostrar · espetáculo / show",
            "it": "isso / ele / ela",
            "everybody": "todo mundo",
            "or": "ou",
            "only": "só / apenas",
            "recruiters": "recrutadores",
            "your": "seu / sua / de vocês",
            "boss": "chefe (jeito simpático de chamar o cliente)",
            "see": "ver",
            "then": "depois / então",
            "please": "por favor",
            "good": "bom / boa",
            "choice": "escolha",
            "add": "adicionar",
            "job": "trabalho / emprego",
            "titles": "títulos / cargos",
            "want": "querem / quer",
            "and": "e",
            "choose": "escolhe / escolher",
            "remote": "remoto",
            "use": "usar",
            "these": "estes / estas",
            "filters": "filtros",
            "when": "quando",
            "they": "eles / elas",
            "search": "busca / buscar",
            "what about": "e quanto a",
            "open to work": "disponível para trabalhar",
            "recruiters only": "só recrutadores",
            "good choice": "boa escolha",
            "job titles": "cargos"
          }
        },
        {
          "title": "Connecting",
          "imageDescription": "Tela de convite de conexão no LinkedIn com uma caixa 'Add a note' aberta e uma mensagem curta digitada para uma recrutadora chamada Sarah Mills",
          "image": BZA1.Job03P4,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job03P4.mp3"),
          "audioDurationMs": 29520,
          "blocks": [
            {
              "kind": "p",
              "text": "Leo shows Júlia how to connect_with recruiters. Brightlane has a recruiter called Sarah Mills."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "Send an_invitation with a_short_note. Never send an_empty_invitation to a recruiter."
                },
                {
                  "who": "Júlia",
                  "text": "What should I write?"
                }
              ]
            },
            {
              "kind": "ad",
              "badge": "INVITATION",
              "title": "ADD A NOTE",
              "text": "Hi Sarah, I_saw the Customer Support Specialist role at Brightlane. I have three years of experience in customer service and I'd_love_to connect. Thank you! Júlia"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "Short and polite. Don't ask_for_a_job in the first message. Just connect."
                }
              ]
            }
          ],
          "glossary": {
            "connect with": "se conectar com",
            "an invitation": "um convite",
            "a short note": "uma notinha / mensagem curta",
            "an empty invitation": "um convite vazio",
            "i saw": "eu vi",
            "i'd love to": "eu adoraria",
            "ask for a job": "pedir emprego"
          },
          "dictionary": {
            "leo": "Leo",
            "shows": "espetáculos",
            "júlia": "Júlia",
            "how": "como",
            "to": "para / a",
            "connect": "se conectar",
            "with": "com",
            "recruiters": "recrutadores",
            "brightlane": "Brightlane (nome da empresa)",
            "has": "tem",
            "a": "um / uma",
            "recruiter": "recrutador(a)",
            "called": "chamado(a)",
            "sarah": "Sarah",
            "mills": "Mills",
            "send": "mande / enviar",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "invitation": "convite",
            "short": "curto(a)",
            "note": "nota / mensagem curta",
            "never": "nunca",
            "empty": "vazio(a)",
            "what": "o que / qual",
            "should": "devo / deveria",
            "i": "eu",
            "write": "escrever",
            "add": "adicionar",
            "hi": "oi",
            "saw": "vi / viu",
            "the": "o / a / os / as",
            "customer": "cliente",
            "support": "suporte",
            "specialist": "especialista",
            "role": "vaga / cargo / função",
            "at": "em / no / na / às",
            "have": "têm / ter",
            "three": "três",
            "years": "anos",
            "of": "de",
            "experience": "experiência",
            "in": "em / no / na",
            "service": "culto / serviço",
            "and": "e",
            "i'd": "eu gostaria (I would)",
            "love": "amar · na Inglaterra, também: querido(a) (jeito de chamar alguém)",
            "thank": "agradecer (thank you = obrigado)",
            "you": "você / vocês",
            "polite": "educado(a)",
            "don't": "não",
            "ask": "peça / perguntar",
            "for": "para / por",
            "job": "trabalho / emprego",
            "first": "primeiro(a)",
            "message": "mensagem",
            "just": "só / apenas",
            "connect with": "se conectar com",
            "an invitation": "um convite",
            "a short note": "uma notinha / mensagem curta",
            "an empty invitation": "um convite vazio",
            "i saw": "eu vi",
            "i'd love to": "eu adoraria",
            "ask for a job": "pedir emprego"
          }
        },
        {
          "title": "A message",
          "imageDescription": "A caixa de mensagens do LinkedIn da Júlia mostrando uma mensagem nova de 'Sarah Mills – Talent Acquisition at Brightlane'; Júlia com a mão na boca, surpresa",
          "image": BZA1.Job03P5,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job03P5.mp3"),
          "audioDurationMs": 31120,
          "blocks": [
            {
              "kind": "p",
              "text": "Two days later, Júlia gets a message."
            },
            {
              "kind": "ad",
              "badge": "MESSAGE",
              "title": "SARAH MILLS – TALENT ACQUISITION",
              "text": "Hi Júlia, thanks_for_connecting! Your profile looks_great. Are you open_to_new_opportunities? If_so, please apply_through our careers page and let_me_know."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "Leo! The recruiter wrote to me! What do I say?"
                },
                {
                  "who": "Leo",
                  "text": "Calm_down! Answer today, short and positive."
                },
                {
                  "who": "Júlia",
                  "text": "Hi Sarah, thank you for your message! Yes, I'm very interested. I'll apply this week and let you know. Have a great day!"
                },
                {
                  "who": "Leo",
                  "text": "Perfect."
                }
              ]
            }
          ],
          "glossary": {
            "thanks for connecting": "obrigada por se conectar",
            "looks great": "parece ótimo",
            "open to new opportunities": "aberta a novas oportunidades",
            "if so": "se sim",
            "apply through": "se candidatar pela",
            "let me know": "me avise",
            "calm down": "calma"
          },
          "dictionary": {
            "two": "dois / duas",
            "days": "dias",
            "later": "depois / mais tarde",
            "júlia": "Júlia",
            "gets": "pega / pede",
            "a": "um / uma",
            "message": "mensagem",
            "sarah": "Sarah",
            "mills": "Mills",
            "talent": "talento",
            "acquisition": "aquisição (talent acquisition = recrutamento)",
            "hi": "oi",
            "thanks": "valeu / obrigado",
            "for": "para / por",
            "connecting": "de conexão",
            "your": "seu / sua / de vocês",
            "profile": "perfil",
            "looks": "olha",
            "great": "ótimo / grande",
            "are": "são / estão",
            "you": "você / vocês",
            "open": "aberto(a)",
            "to": "para / a",
            "new": "novo(a)",
            "opportunities": "oportunidades",
            "if": "se",
            "so": "então / tão",
            "please": "por favor",
            "apply": "pedir / solicitar",
            "through": "através (coming through = com licença, vou passar)",
            "our": "nosso(a)",
            "careers": "carreiras / vagas",
            "page": "página",
            "and": "e",
            "let": "deixe (let me see = deixa eu ver)",
            "me": "me / mim",
            "know": "saber / sabe",
            "leo": "Leo",
            "the": "o / a / os / as",
            "recruiter": "recrutador(a)",
            "wrote": "escreveu",
            "what": "o que / qual",
            "do": "(auxiliar de pergunta, sem tradução)",
            "i": "eu",
            "say": "dizer / diga",
            "calm": "calmo(a)",
            "down": "para baixo (para o sul)",
            "answer": "respondem / resposta",
            "today": "hoje",
            "short": "curto(a)",
            "positive": "positivo",
            "thank": "agradecer (thank you = obrigado)",
            "yes": "sim",
            "i'm": "eu estou / eu sou",
            "very": "muito",
            "interested": "interessado",
            "i'll": "eu vou",
            "this": "isto / este / esta",
            "week": "semana",
            "have": "têm / ter",
            "day": "dia",
            "perfect": "perfeito",
            "thanks for connecting": "obrigada por se conectar",
            "looks great": "parece ótimo",
            "open to new opportunities": "aberta a novas oportunidades",
            "if so": "se sim",
            "apply through": "se candidatar pela",
            "let me know": "me avise",
            "calm down": "calma"
          }
        },
        {
          "title": "Stay active",
          "imageDescription": "Feed do LinkedIn com um post da Júlia sobre atendimento ao cliente, com curtidas e comentários; uma recomendação de uma ex-chefe na lateral",
          "image": BZA1.Job03P6,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job03P6.mp3"),
          "audioDurationMs": 24960,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "One_more_thing. Ask your old_manager for a_recommendation. It's a short text about you, on your profile."
                },
                {
                  "who": "Júlia",
                  "text": "My old boss Ana loved my work. I'll ask her."
                },
                {
                  "who": "Leo",
                  "text": "And post_sometimes. Share something you learned at work. When you post, people see your name."
                }
              ]
            },
            {
              "kind": "p",
              "text": "That week, Júlia writes her first post in English: three tips for answering angry_customers. Twenty people like it, and two recruiters look at her profile!"
            }
          ],
          "glossary": {
            "one more thing": "mais uma coisa",
            "old manager": "ex-gestor / ex-chefe",
            "a recommendation": "uma recomendação",
            "post sometimes": "poste de vez em quando",
            "angry customers": "clientes irritados"
          },
          "dictionary": {
            "one": "um / uma",
            "more": "mais",
            "thing": "coisa",
            "ask": "peça / perguntar",
            "your": "seu / sua / de vocês",
            "old": "velho / antigo",
            "manager": "gerente / gestor",
            "for": "para / por",
            "a": "um / uma",
            "recommendation": "recomendação",
            "it's": "é / está",
            "short": "curto(a)",
            "text": "mande mensagem",
            "about": "cerca de / sobre",
            "you": "você / vocês",
            "on": "em / no / na",
            "profile": "perfil",
            "my": "meu / minha",
            "boss": "chefe (jeito simpático de chamar o cliente)",
            "ana": "Ana (Santa Ana winds)",
            "loved": "amou",
            "work": "funciona / trabalho",
            "i'll": "eu vou",
            "her": "dela / ela",
            "and": "e",
            "post": "enviar pelo correio",
            "sometimes": "às vezes",
            "share": "dividir / compartilhamento (house share = casa compartilhada)",
            "something": "alguma coisa",
            "learned": "aprendeu",
            "at": "em / no / na / às",
            "when": "quando",
            "people": "pessoas",
            "see": "ver",
            "name": "nome",
            "that": "isso / aquilo / que",
            "week": "semana",
            "júlia": "Júlia",
            "writes": "escreve",
            "first": "primeiro(a)",
            "in": "em / no / na",
            "english": "inglês",
            "three": "três",
            "tips": "dicas",
            "answering": "responder",
            "angry": "bravo / irritado",
            "customers": "clientes",
            "twenty": "vinte",
            "like": "como / gostar",
            "it": "isso / ele / ela",
            "two": "dois / duas",
            "recruiters": "recrutadores",
            "look": "olhe / olhar",
            "one more thing": "mais uma coisa",
            "old manager": "ex-gestor / ex-chefe",
            "a recommendation": "uma recomendação",
            "post sometimes": "poste de vez em quando",
            "angry customers": "clientes irritados"
          }
        }
      ],
      "questions": [
        {
          "id": "JOB03-E01",
          "part": 0,
          "type": "choice",
          "before": "Recruiters from abroad search in ",
          "after": ".",
          "options": [
            "English",
            "Portuguese",
            "Spanish"
          ],
          "correctAnswer": "English",
          "hint": "Por que o perfil precisa estar em inglês?",
          "explanation": "Isso! Eles buscam em **English**.",
          "correction": "Na história: Recruiters from abroad search in **English**."
        },
        {
          "id": "JOB03-E02",
          "part": 0,
          "type": "listen",
          "say": "Say what you do and what you offer.",
          "options": [
            "Say what you do and what you often.",
            "Say what you did and what you offer.",
            "Say what you do and what you offer."
          ],
          "correctAnswer": "Say what you do and what you offer.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job03L1.mp3"),
          "hint": "A regra do headline.",
          "explanation": "Isso! O que você faz e o que oferece.",
          "correction": "Você ouviu: **Say what you do and what you offer.**"
        },
        {
          "id": "JOB03-E03",
          "part": 1,
          "type": "choice",
          "before": "Write the About section in the first ",
          "after": ".",
          "options": [
            "page",
            "person",
            "line"
          ],
          "correctAnswer": "person",
          "hint": "I, my, me...",
          "explanation": "Certo! **First person** = primeira pessoa.",
          "correction": "É **person**."
        },
        {
          "id": "JOB03-E04",
          "part": 1,
          "type": "build",
          "prompt": "Mostre isso com fatos.",
          "answer": [
            "Show",
            "it",
            "with",
            "facts"
          ],
          "bank": [
            "facts",
            "shows",
            "with",
            "Show",
            "fact",
            "it"
          ],
          "hint": "O conselho do Leo em vez de dizer hard worker.",
          "explanation": "Muito bem! **Show it with facts.**",
          "correction": "A frase certa é **Show it with facts.**"
        },
        {
          "id": "JOB03-E05",
          "part": 2,
          "type": "choice",
          "before": "Júlia shows Open to Work to recruiters ",
          "after": ".",
          "options": [
            "first",
            "only",
            "too"
          ],
          "correctAnswer": "only",
          "hint": "O chefe dela não pode ver.",
          "explanation": "Isso! **Recruiters only**.",
          "correction": "Na história: recruiters **only**."
        },
        {
          "id": "JOB03-E06",
          "part": 2,
          "type": "type",
          "before": "Then add the job ",
          "after": " you want.",
          "answer": "titles",
          "hint": "Cargos = job ___.",
          "explanation": "Certo! **Job titles**.",
          "correction": "A resposta é **titles**."
        },
        {
          "id": "JOB03-E07",
          "part": 3,
          "type": "listen",
          "say": "Never send an empty invitation to a recruiter.",
          "options": [
            "Never send an angry invitation to a recruiter.",
            "Never send an empty information to a recruiter.",
            "Never send an empty invitation to a recruiter."
          ],
          "correctAnswer": "Never send an empty invitation to a recruiter.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job03L2.mp3"),
          "hint": "A regra do Leo sobre convites.",
          "explanation": "Isso! Nunca mande convite vazio.",
          "correction": "Você ouviu: **Never send an empty invitation to a recruiter.**"
        },
        {
          "id": "JOB03-E08",
          "part": 3,
          "type": "choice",
          "before": "Don't ask for a ",
          "after": " in the first message.",
          "options": [
            "note",
            "job",
            "name"
          ],
          "correctAnswer": "job",
          "hint": "Na primeira mensagem, só conecte.",
          "explanation": "Certo! Não peça **job**.",
          "correction": "Na história: Don't ask for a **job** in the first message."
        },
        {
          "id": "JOB03-E09",
          "part": 4,
          "type": "build",
          "prompt": "Sim, tenho muito interesse.",
          "answer": [
            "Yes",
            "I'm",
            "very",
            "interested"
          ],
          "bank": [
            "interesting",
            "Yes",
            "I'm",
            "very",
            "interested",
            "much"
          ],
          "hint": "Interessada = **interested**.",
          "explanation": "Muito bem! **Yes, I'm very interested.**",
          "correction": "A frase certa é **Yes, I'm very interested.**"
        },
        {
          "id": "JOB03-E10",
          "part": 4,
          "type": "choice",
          "before": "Leo says: answer today, short and ",
          "after": ".",
          "options": [
            "positive",
            "long",
            "formal"
          ],
          "correctAnswer": "positive",
          "hint": "Como responder à recrutadora.",
          "explanation": "Isso! Curto e **positive**.",
          "correction": "É **positive**."
        },
        {
          "id": "JOB03-E11",
          "part": 5,
          "type": "type",
          "before": "Ask your old manager for a ",
          "after": ".",
          "answer": "recommendation",
          "hint": "Recomendação = ___.",
          "explanation": "Certo! **A recommendation**.",
          "correction": "A resposta é **recommendation**."
        },
        {
          "id": "JOB03-E12",
          "part": 5,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "headline",
              "título do perfil"
            ],
            [
              "invitation",
              "convite"
            ],
            [
              "recruiter",
              "recrutador"
            ],
            [
              "post",
              "publicar"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão da aula.",
          "explanation": "Perfeito! Seu LinkedIn está pronto.",
          "correction": "headline = **título do perfil** · invitation = **convite** · recruiter = **recrutador** · post = **publicar**"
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
  // Volta para as aulas do Modulo 1 de Get Hired.
  nextRouteName: "GetHiredClasses",
  nextRouteParams: { topicNum: "01" },
  screenName: "BusinessA0A1LessonScreen",
});
