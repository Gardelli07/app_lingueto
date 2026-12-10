import createLessonScreen from "../../LessonScreen";
import { BUSINESS_STORAGE_KEY } from "../storage";
import { BZA1 } from "../../../../util/images";

// Get Hired (Business, Set 1, Módulo 1 Getting Ready) · Aula 4 — "Applying" (A1).
// Roteiro do chefe (aulas_business_interviewA2-B1_set01a01.txt). Exercise33, molde Fl01:
// cada parte traz o proprio glossary e dictionary.
// Resumo: Antes de se candidatar: pesquisar a empresa (site, About us, valores, notícias, avaliações de funcionários), preencher o formulário em inglês ("Are you authorized to work...?", "How did you hear about us?", "Expected salary"), escrever uma cover letter curta, mandar um email para a recrutadora com um bom assunto e entender a resposta automática de confirmação.
// Audios em mp3/BZ/A0-A1 (Job04P1-6 das partes, Job04L1-2 dos listens).
// Imagens em assets/BZ/A0-A1 (mapa BZA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Applying",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "Know the company",
          "imageDescription": "O site da Brightlane aberto no notebook, na página 'About us', com a missão da empresa e fotos da equipe; Júlia anotando os valores num caderno: 'Customers first', 'Keep it simple', 'Learn every day'",
          "image": BZA1.Job04P1,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job04P1.mp3"),
          "audioDurationMs": 27120,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "Before you apply, research_the_company. Read the About_Us_page, their values and some recent_news."
                },
                {
                  "who": "Júlia",
                  "text": "Their values are: customers_first, keep_it_simple, and learn every day."
                },
                {
                  "who": "Leo",
                  "text": "Great. Write_them_down. You can use them in your cover letter and in the interview."
                },
                {
                  "who": "Júlia",
                  "text": "And where can I see what employees think?"
                },
                {
                  "who": "Leo",
                  "text": "On sites with company_reviews. Read a few, but remember: angry people write more reviews than happy people."
                }
              ]
            }
          ],
          "glossary": {
            "research the company": "pesquise a empresa",
            "about us page": "página Sobre nós",
            "recent news": "notícias recentes",
            "customers first": "clientes em primeiro lugar",
            "keep it simple": "mantenha simples",
            "write them down": "anote",
            "company reviews": "avaliações da empresa"
          },
          "dictionary": {
            "before": "antes (de)",
            "you": "você / vocês",
            "apply": "pedir / solicitar",
            "research": "pesquisar",
            "the": "o / a / os / as",
            "company": "empresa",
            "read": "leia / ler",
            "about": "cerca de / sobre",
            "us": "nós / nos / a gente",
            "page": "página",
            "their": "deles / delas",
            "values": "valores",
            "and": "e",
            "some": "alguns / algumas",
            "recent": "recentes",
            "news": "notícia",
            "are": "são / estão",
            "customers": "clientes",
            "first": "primeiro(a)",
            "keep": "continue / manter",
            "it": "isso / ele / ela",
            "simple": "simples",
            "learn": "aprender",
            "every": "todo(a) / cada",
            "day": "dia",
            "great": "ótimo / grande",
            "write": "escrever",
            "them": "eles / elas",
            "down": "para baixo (para o sul)",
            "can": "pode / podemos / consegue",
            "use": "usar",
            "in": "em / no / na",
            "your": "seu / sua / de vocês",
            "cover": "cobrir",
            "letter": "carta",
            "interview": "entrevista",
            "where": "onde",
            "i": "eu",
            "see": "ver",
            "what": "o que / qual",
            "employees": "funcionários",
            "think": "acho / pensar",
            "on": "em / no / na",
            "sites": "sites",
            "with": "com",
            "reviews": "avaliações",
            "a": "um / uma",
            "few": "poucos",
            "but": "mas",
            "remember": "lembre-se",
            "angry": "bravo / irritado",
            "people": "pessoas",
            "more": "mais",
            "than": "do que",
            "happy": "feliz / felizes",
            "research the company": "pesquise a empresa",
            "about us page": "página Sobre nós",
            "recent news": "notícias recentes",
            "customers first": "clientes em primeiro lugar",
            "keep it simple": "mantenha simples",
            "write them down": "anote",
            "company reviews": "avaliações da empresa"
          }
        },
        {
          "title": "The application form",
          "imageDescription": "Formulário online de candidatura com campos em inglês: 'Full name', 'Upload résumé', 'Are you legally authorized to work in your country of residence?', 'Expected salary (USD/month)', 'How did you hear about us?'",
          "image": BZA1.Job04P2,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job04P2.mp3"),
          "audioDurationMs": 34880,
          "blocks": [
            {
              "kind": "p",
              "text": "Júlia opens the application_form on the careers page. Some questions are new_to_her."
            },
            {
              "kind": "ad",
              "badge": "APPLICATION FORM",
              "title": "BRIGHTLANE – CUSTOMER SUPPORT SPECIALIST",
              "text": "Upload_your_résumé\nAre you legally_authorized_to_work in your country_of_residence?\nWhen can you start?\nHow_did_you_hear_about_us?\nExpected_salary (optional)"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "Legally authorized? I'm Brazilian and I live in Brazil, so yes!"
                },
                {
                  "who": "Leo",
                  "text": "Right. For remote jobs, they want to know if you can work legally where you live. And how_did_you_hear_about_us? Write: LinkedIn, through Sarah Mills."
                }
              ]
            }
          ],
          "glossary": {
            "application form": "formulário de candidatura",
            "new to her": "novas para ela",
            "upload your résumé": "envie seu currículo",
            "legally authorized to work": "autorizado legalmente a trabalhar",
            "country of residence": "país onde mora",
            "how did you hear about us": "como soube de nós",
            "expected salary": "pretensão salarial"
          },
          "dictionary": {
            "júlia": "Júlia",
            "opens": "abre",
            "the": "o / a / os / as",
            "application": "candidatura",
            "form": "formulário",
            "on": "em / no / na",
            "careers": "carreiras / vagas",
            "page": "página",
            "some": "alguns / algumas",
            "questions": "perguntas",
            "are": "são / estão",
            "new": "novo(a)",
            "to": "para / a",
            "her": "dela / ela",
            "brightlane": "Brightlane (nome da empresa)",
            "customer": "cliente",
            "support": "suporte",
            "specialist": "especialista",
            "upload": "enviar (arquivo)",
            "your": "seu / sua / de vocês",
            "résumé": "currículo",
            "you": "você / vocês",
            "legally": "legalmente",
            "authorized": "autorizado",
            "work": "funciona / trabalho",
            "in": "em / no / na",
            "country": "país",
            "of": "de",
            "residence": "residência",
            "when": "quando",
            "can": "pode / podemos / consegue",
            "start": "comece / começar",
            "how": "como",
            "did": "(auxiliar do passado, sem tradução)",
            "hear": "ouvem / ouvir",
            "about": "cerca de / sobre",
            "us": "nós / nos / a gente",
            "expected": "esperado",
            "salary": "salário",
            "optional": "opcional",
            "i'm": "eu estou / eu sou",
            "brazilian": "brasileiro(a)",
            "and": "e",
            "i": "eu",
            "live": "moram / morar",
            "brazil": "Brasil",
            "so": "então / tão",
            "yes": "sim",
            "right": "direita / certo",
            "for": "para / por",
            "remote": "remoto",
            "jobs": "empregos / vagas",
            "they": "eles / elas",
            "want": "querem / quer",
            "know": "saber / sabe",
            "if": "se",
            "where": "onde",
            "write": "escrever",
            "linkedin": "LinkedIn",
            "through": "através (coming through = com licença, vou passar)",
            "sarah": "Sarah",
            "mills": "Mills",
            "application form": "formulário de candidatura",
            "new to her": "novas para ela",
            "upload your résumé": "envie seu currículo",
            "legally authorized to work": "autorizado legalmente a trabalhar",
            "country of residence": "país onde mora",
            "how did you hear about us": "como soube de nós",
            "expected salary": "pretensão salarial"
          }
        },
        {
          "title": "Expected salary",
          "imageDescription": "Júlia olhando o campo 'Expected salary' com cara de dúvida; ao lado, no celular, um site de pesquisa salarial com uma faixa em dólares",
          "image": BZA1.Job04P3,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job04P3.mp3"),
          "audioDurationMs": 25600,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "Expected salary... I_have_no_idea what to write!"
                },
                {
                  "who": "Leo",
                  "text": "Is the_field optional?"
                },
                {
                  "who": "Júlia",
                  "text": "Yes, it says optional."
                },
                {
                  "who": "Leo",
                  "text": "Then you can leave_it_blank for_now. But before the interviews, research the salary range for this role. We'll practice salary_talk later in the course."
                },
                {
                  "who": "Júlia",
                  "text": "OK. When can I start? I need to give my company thirty_days'_notice."
                },
                {
                  "who": "Leo",
                  "text": "Then write: in thirty days. Thirty_days'_notice is normal in many countries."
                }
              ]
            }
          ],
          "glossary": {
            "i have no idea": "não faço ideia",
            "the field": "o campo",
            "leave it blank": "deixar em branco",
            "for now": "por enquanto",
            "salary talk": "conversa sobre salário",
            "thirty days' notice": "aviso prévio de trinta dias"
          },
          "dictionary": {
            "expected": "esperado",
            "salary": "salário",
            "i": "eu",
            "have": "têm / ter",
            "no": "não / nenhum",
            "idea": "ideia",
            "what": "o que / qual",
            "to": "para / a",
            "write": "escrever",
            "is": "é / está",
            "the": "o / a / os / as",
            "field": "campo",
            "optional": "opcional",
            "yes": "sim",
            "it": "isso / ele / ela",
            "says": "diz",
            "then": "depois / então",
            "you": "você / vocês",
            "can": "pode / podemos / consegue",
            "leave": "sair / deixar",
            "blank": "em branco",
            "for": "para / por",
            "now": "agora",
            "but": "mas",
            "before": "antes (de)",
            "interviews": "entrevistas",
            "research": "pesquisar",
            "range": "faixa",
            "this": "isto / este / esta",
            "role": "vaga / cargo / função",
            "we'll": "nós vamos",
            "practice": "praticar",
            "talk": "conversar / falar",
            "later": "depois / mais tarde",
            "in": "em / no / na",
            "course": "curso (of course = claro)",
            "ok": "ok",
            "when": "quando",
            "start": "comece / começar",
            "need": "precisam / precisar",
            "give": "dar (give back = devolver · give up = desistir)",
            "my": "meu / minha",
            "company": "empresa",
            "thirty": "trinta",
            "days": "dias",
            "notice": "aviso (prévio)",
            "normal": "normal",
            "many": "muitos(as)",
            "countries": "países",
            "i have no idea": "não faço ideia",
            "the field": "o campo",
            "leave it blank": "deixar em branco",
            "for now": "por enquanto",
            "salary talk": "conversa sobre salário",
            "thirty days' notice": "aviso prévio de trinta dias"
          }
        },
        {
          "title": "The cover letter",
          "imageDescription": "Uma carta de apresentação curta na tela, com três parágrafos destacados em cores diferentes; Leo apontando para o primeiro parágrafo",
          "image": BZA1.Job04P4,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job04P4.mp3"),
          "audioDurationMs": 40720,
          "blocks": [
            {
              "kind": "p",
              "text": "The form also has a box for a cover_letter. Leo explains the simple structure."
            },
            {
              "kind": "ad",
              "badge": "COVER LETTER",
              "title": "THREE SHORT PARAGRAPHS",
              "text": "1. Why_this_job: Brightlane's value customers first is how I work every day.\n2. Why_you: three years in customer service, 60 customers a day, 95% satisfaction, a guide that reduced response time by 30%.\n3. Thank you: I_would_love_to talk about how I can help your customers."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "Only three paragraphs? I thought it was a long letter."
                },
                {
                  "who": "Leo",
                  "text": "Shorter_is_better. Nobody reads a long letter. And use the company's name. Never send the_same_letter to every company."
                }
              ]
            }
          ],
          "glossary": {
            "cover letter": "carta de apresentação",
            "why this job": "por que esta vaga",
            "why you": "por que você",
            "i would love to": "eu adoraria",
            "shorter is better": "quanto mais curto, melhor",
            "the same letter": "a mesma carta"
          },
          "dictionary": {
            "the": "o / a / os / as",
            "form": "formulário",
            "also": "também",
            "has": "tem",
            "a": "um / uma",
            "box": "caixa (box office = bilheteria)",
            "for": "para / por",
            "cover": "cobrir",
            "letter": "carta",
            "leo": "Leo",
            "explains": "explica",
            "simple": "simples",
            "structure": "estrutura",
            "three": "três",
            "short": "curto(a)",
            "paragraphs": "parágrafos",
            "1": "1",
            "why": "por que",
            "this": "isto / este / esta",
            "job": "trabalho / emprego",
            "brightlane's": "da Brightlane",
            "value": "valor",
            "customers": "clientes",
            "first": "primeiro(a)",
            "is": "é / está",
            "how": "como",
            "i": "eu",
            "work": "funciona / trabalho",
            "every": "todo(a) / cada",
            "day": "dia",
            "2": "2",
            "you": "você / vocês",
            "years": "anos",
            "in": "em / no / na",
            "customer": "cliente",
            "service": "culto / serviço",
            "60": "60",
            "95%": "95%",
            "satisfaction": "satisfação",
            "guide": "guia",
            "that": "isso / aquilo / que",
            "reduced": "reduziu",
            "response": "resposta",
            "time": "vez / tempo / hora",
            "by": "de (by bike = de bicicleta)",
            "30%": "30%",
            "3": "3",
            "thank": "agradecer (thank you = obrigado)",
            "would": "(would you...? = você aceitaria...?)",
            "love": "amar · na Inglaterra, também: querido(a) (jeito de chamar alguém)",
            "to": "para / a",
            "talk": "conversar / falar",
            "about": "cerca de / sobre",
            "can": "pode / podemos / consegue",
            "help": "ajuda",
            "your": "seu / sua / de vocês",
            "only": "só / apenas",
            "thought": "pensou",
            "it": "isso / ele / ela",
            "was": "era / foi",
            "long": "longo(a) / comprida",
            "shorter": "mais curto",
            "better": "melhor",
            "nobody": "ninguém",
            "reads": "lê",
            "and": "e",
            "use": "usar",
            "company's": "da empresa",
            "name": "nome",
            "never": "nunca",
            "send": "mande / enviar",
            "same": "mesmo(a)",
            "company": "empresa",
            "cover letter": "carta de apresentação",
            "why this job": "por que esta vaga",
            "why you": "por que você",
            "i would love to": "eu adoraria",
            "shorter is better": "quanto mais curto, melhor",
            "the same letter": "a mesma carta"
          }
        },
        {
          "title": "An email to Sarah",
          "imageDescription": "A caixa de email da Júlia com um email novo para Sarah Mills; o assunto em destaque: 'Application – Customer Support Specialist – Júlia Souza'",
          "image": BZA1.Job04P5,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job04P5.mp3"),
          "audioDurationMs": 33200,
          "blocks": [
            {
              "kind": "p",
              "text": "After she submits_the_form, Júlia writes to Sarah, like_she_promised."
            },
            {
              "kind": "ad",
              "badge": "EMAIL",
              "title": "SUBJECT: APPLICATION – CUSTOMER SUPPORT SPECIALIST",
              "text": "Hi Sarah,\nI_just_applied for the Customer Support Specialist role through the careers page.\nThank you again for your message. I'm excited about the_chance_to_join Brightlane.\nBest_regards,\nJúlia Souza"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "Good subject_line: the recruiter knows what it is before she opens it."
                },
                {
                  "who": "Júlia",
                  "text": "Best_regards. That's a good way to finish?"
                },
                {
                  "who": "Leo",
                  "text": "Yes. Best_regards, Kind_regards or just Best. All professional."
                }
              ]
            }
          ],
          "glossary": {
            "submits the form": "envia o formulário",
            "like she promised": "como prometeu",
            "i just applied": "acabei de me candidatar",
            "the chance to join": "a chance de entrar na",
            "best regards": "atenciosamente",
            "subject line": "linha de assunto",
            "kind regards": "cordialmente"
          },
          "dictionary": {
            "after": "depois de",
            "she": "ela",
            "submits": "envia",
            "the": "o / a / os / as",
            "form": "formulário",
            "júlia": "Júlia",
            "writes": "escreve",
            "to": "para / a",
            "sarah": "Sarah",
            "like": "como / gostar",
            "promised": "prometeu",
            "subject": "assunto",
            "application": "candidatura",
            "customer": "cliente",
            "support": "suporte",
            "specialist": "especialista",
            "hi": "oi",
            "i": "eu",
            "just": "só / apenas",
            "applied": "me candidatei / se candidatou",
            "for": "para / por",
            "role": "vaga / cargo / função",
            "through": "através (coming through = com licença, vou passar)",
            "careers": "carreiras / vagas",
            "page": "página",
            "thank": "agradecer (thank you = obrigado)",
            "you": "você / vocês",
            "again": "de novo",
            "your": "seu / sua / de vocês",
            "message": "mensagem",
            "i'm": "eu estou / eu sou",
            "excited": "empolgado",
            "about": "cerca de / sobre",
            "chance": "chance",
            "join": "participar / entrar",
            "brightlane": "Brightlane (nome da empresa)",
            "best": "melhor",
            "regards": "cumprimentos (best regards = atenciosamente)",
            "souza": "Souza",
            "good": "bom / boa",
            "line": "fila / linha",
            "recruiter": "recrutador(a)",
            "knows": "sabe / conhece",
            "what": "o que / qual",
            "it": "isso / ele / ela",
            "is": "é / está",
            "before": "antes (de)",
            "opens": "abre",
            "that's": "isso é",
            "a": "um / uma",
            "way": "jeito / caminho (no way = de jeito nenhum)",
            "finish": "terminar",
            "yes": "sim",
            "kind": "tipo · gentil",
            "or": "ou",
            "all": "todo(a) / tudo",
            "professional": "profissional",
            "submits the form": "envia o formulário",
            "like she promised": "como prometeu",
            "i just applied": "acabei de me candidatar",
            "the chance to join": "a chance de entrar na",
            "best regards": "atenciosamente",
            "subject line": "linha de assunto",
            "kind regards": "cordialmente"
          }
        },
        {
          "title": "Now we wait",
          "imageDescription": "A tela do email com uma resposta automática da Brightlane: 'We've received your application'; Júlia comemorando com os braços para cima no sofá",
          "image": BZA1.Job04P6,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job04P6.mp3"),
          "audioDurationMs": 33440,
          "blocks": [
            {
              "kind": "p",
              "text": "Five minutes later, an email arrives."
            },
            {
              "kind": "ad",
              "badge": "BRIGHTLANE CAREERS",
              "title": "WE'VE RECEIVED YOUR APPLICATION",
              "text": "Thank you for applying. Our team will_review your application.\nIf your profile matches the role, we will contact you within_two_weeks.\nThis is an automatic_message. Please do_not_reply."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "They answered already!"
                },
                {
                  "who": "Leo",
                  "text": "That's an automatic_message. Everybody gets it. It just means your application arrived."
                },
                {
                  "who": "Júlia",
                  "text": "Oh. So now I just wait?"
                },
                {
                  "who": "Leo",
                  "text": "Now you apply for more jobs. Never_wait_for_only_one_company. Five, ten applications. That's_the_game."
                }
              ]
            }
          ],
          "glossary": {
            "will review": "vai analisar",
            "within two weeks": "dentro de duas semanas",
            "automatic message": "mensagem automática",
            "do not reply": "não responda",
            "never wait for only one company": "nunca espere por uma empresa só",
            "that's the game": "o jogo é esse"
          },
          "dictionary": {
            "five": "cinco",
            "minutes": "minutos",
            "later": "depois / mais tarde",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "email": "e-mail",
            "arrives": "chega",
            "we've": "nós (já) / temos",
            "received": "recebida (Received Pronunciation = pronúncia padrão)",
            "your": "seu / sua / de vocês",
            "application": "candidatura",
            "thank": "agradecer (thank you = obrigado)",
            "you": "você / vocês",
            "for": "para / por",
            "applying": "se candidatar",
            "our": "nosso(a)",
            "team": "equipe",
            "will": "vai / vão",
            "review": "avaliação",
            "if": "se",
            "profile": "perfil",
            "matches": "combina com / atende a",
            "the": "o / a / os / as",
            "role": "vaga / cargo / função",
            "we": "nós / a gente",
            "contact": "contate / entre em contato",
            "within": "dentro de",
            "two": "dois / duas",
            "weeks": "semanas",
            "this": "isto / este / esta",
            "is": "é / está",
            "automatic": "automático(s)",
            "message": "mensagem",
            "please": "por favor",
            "do": "(auxiliar de pergunta, sem tradução)",
            "not": "não",
            "reply": "responder",
            "they": "eles / elas",
            "answered": "responderam",
            "already": "já",
            "that's": "isso é",
            "everybody": "todo mundo",
            "gets": "pega / pede",
            "it": "isso / ele / ela",
            "just": "só / apenas",
            "means": "significa",
            "arrived": "chegou",
            "oh": "ah / oh",
            "so": "então / tão",
            "now": "agora",
            "i": "eu",
            "wait": "esperam / esperar",
            "apply": "pedir / solicitar",
            "more": "mais",
            "jobs": "empregos / vagas",
            "never": "nunca",
            "only": "só / apenas",
            "one": "um / uma",
            "company": "empresa",
            "ten": "dez",
            "applications": "candidaturas",
            "game": "jogo",
            "will review": "vai analisar",
            "within two weeks": "dentro de duas semanas",
            "automatic message": "mensagem automática",
            "do not reply": "não responda",
            "never wait for only one company": "nunca espere por uma empresa só",
            "that's the game": "o jogo é esse"
          }
        }
      ],
      "questions": [
        {
          "id": "JOB04-E01",
          "part": 0,
          "type": "choice",
          "before": "Before you apply, ",
          "after": " the company.",
          "options": [
            "call",
            "research",
            "visit"
          ],
          "correctAnswer": "research",
          "hint": "O primeiro conselho da aula.",
          "explanation": "Isso! **Research** = pesquisar.",
          "correction": "Na história: research the company."
        },
        {
          "id": "JOB04-E02",
          "part": 0,
          "type": "listen",
          "say": "Angry people write more reviews than happy people.",
          "options": [
            "Angry people write more reviews than happy people.",
            "Angry people write more reviews than hungry people.",
            "Happy people write more reviews than angry people."
          ],
          "correctAnswer": "Angry people write more reviews than happy people.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job04L1.mp3"),
          "hint": "O alerta do Leo sobre avaliações.",
          "explanation": "Isso! Pessoas bravas escrevem mais.",
          "correction": "Você ouviu: **Angry people write more reviews than happy people.**"
        },
        {
          "id": "JOB04-E03",
          "part": 1,
          "type": "choice",
          "before": "\"How did you ",
          "after": " about us?\" Júlia writes: LinkedIn.",
          "options": [
            "here",
            "know",
            "hear"
          ],
          "correctAnswer": "hear",
          "hint": "Como você soube de nós?",
          "explanation": "Certo! **How did you hear about us?**",
          "correction": "É **hear** (ouvir/saber de)."
        },
        {
          "id": "JOB04-E04",
          "part": 1,
          "type": "build",
          "prompt": "Você tem autorização legal para trabalhar?",
          "answer": [
            "Are",
            "you",
            "legally",
            "authorized",
            "to",
            "work"
          ],
          "bank": [
            "authorized",
            "to",
            "legal",
            "authorize",
            "legally",
            "work",
            "Are",
            "you"
          ],
          "hint": "Legalmente = **legally**.",
          "explanation": "Muito bem! **Are you legally authorized to work?**",
          "correction": "A frase certa é **Are you legally authorized to work?**"
        },
        {
          "id": "JOB04-E05",
          "part": 2,
          "type": "choice",
          "before": "The salary field is optional, so Júlia can leave it ",
          "after": ".",
          "options": [
            "black",
            "open",
            "blank"
          ],
          "correctAnswer": "blank",
          "hint": "Em branco.",
          "explanation": "Isso! **Leave it blank**.",
          "correction": "É **blank**."
        },
        {
          "id": "JOB04-E06",
          "part": 2,
          "type": "type",
          "before": "I need to give my company thirty days' ",
          "after": ".",
          "answer": "notice",
          "hint": "Aviso prévio = ___.",
          "explanation": "Certo! **Thirty days' notice**.",
          "correction": "A resposta é **notice**."
        },
        {
          "id": "JOB04-E07",
          "part": 3,
          "type": "listen",
          "say": "Shorter is better. Nobody reads a long letter.",
          "options": [
            "Shorter is better. Nobody writes a long letter.",
            "Short is better. Nobody reads a long letter.",
            "Shorter is better. Nobody reads a long letter."
          ],
          "correctAnswer": "Shorter is better. Nobody reads a long letter.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job04L2.mp3"),
          "hint": "O que o Leo diz sobre o tamanho.",
          "explanation": "Isso! Quanto mais curto, melhor.",
          "correction": "Você ouviu: **Shorter is better. Nobody reads a long letter.**"
        },
        {
          "id": "JOB04-E08",
          "part": 3,
          "type": "choice",
          "before": "Never send the same letter to every ",
          "after": ".",
          "options": [
            "recruiter",
            "company",
            "friend"
          ],
          "correctAnswer": "company",
          "hint": "Personalize a carta.",
          "explanation": "Certo! Para cada **company**, uma carta.",
          "correction": "Na história: Never send the same letter to every **company**."
        },
        {
          "id": "JOB04-E09",
          "part": 4,
          "type": "build",
          "prompt": "Acabei de me candidatar para a vaga.",
          "answer": [
            "I",
            "just",
            "applied",
            "for",
            "the",
            "role"
          ],
          "bank": [
            "just",
            "the",
            "for",
            "to",
            "applied",
            "apply",
            "I",
            "role"
          ],
          "hint": "Acabei de = **I just** + passado.",
          "explanation": "Muito bem! **I just applied for the role.**",
          "correction": "A frase certa é **I just applied for the role.**"
        },
        {
          "id": "JOB04-E10",
          "part": 4,
          "type": "choice",
          "before": "A good way to finish a professional email: Best ",
          "after": ".",
          "options": [
            "wishes",
            "regards",
            "friends"
          ],
          "correctAnswer": "regards",
          "hint": "Atenciosamente.",
          "explanation": "Isso! **Best regards**.",
          "correction": "É **regards**."
        },
        {
          "id": "JOB04-E11",
          "part": 5,
          "type": "type",
          "before": "Never wait for only one ",
          "after": ".",
          "answer": "company",
          "hint": "O conselho final do Leo.",
          "explanation": "Certo! Candidate-se a várias.",
          "correction": "A resposta é **company**."
        },
        {
          "id": "JOB04-E12",
          "part": 5,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "cover letter",
              "carta de apresentação"
            ],
            [
              "expected salary",
              "pretensão salarial"
            ],
            [
              "notice",
              "aviso prévio"
            ],
            [
              "subject line",
              "linha de assunto"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão da aula.",
          "explanation": "Perfeito! Candidatura enviada.",
          "correction": "cover letter = **carta de apresentação** · expected salary = **pretensão salarial** · notice = **aviso prévio** · subject line = **linha de assunto**"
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
