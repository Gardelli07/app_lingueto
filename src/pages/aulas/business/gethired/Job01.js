import createLessonScreen from "../../LessonScreen";
import { BUSINESS_STORAGE_KEY } from "../storage";
import { BZA1 } from "../../../../util/images";

// Get Hired (Business, Set 1, Módulo 1 Getting Ready) · Aula 1 — "Job Ads" (A1).
// Roteiro do chefe (aulas_business_interviewA2-B1_set01a01.txt). Exercise33, molde Fl01:
// cada parte traz o proprio glossary e dictionary.
// Resumo: Júlia, 26, trabalha com atendimento ao cliente numa loja online em Curitiba e quer um emprego remoto numa empresa internacional. Com a ajuda do amigo Leo, ela aprende a procurar vagas em inglês (job sites, filtros, palavras-chave), a ler um anúncio (job title, responsibilities, requirements, nice to have, benefits), os tipos de contrato (full-time, part-time, contract) e de trabalho (remote, hybrid, on-site), e a reconhecer vagas falsas.
// Audios em mp3/BZ/A0-A1 (Job01P1-6 das partes, Job01L1-2 dos listens).
// Imagens em assets/BZ/A0-A1 (mapa BZA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Job Ads",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "A new plan",
          "imageDescription": "Júlia, 26, sentada à mesa da cozinha à noite com o notebook aberto e uma xícara de café; no celular, uma chamada de vídeo com o amigo Leo, sorridente, num home office",
          "image": BZA1.Job01P1,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job01P1.mp3"),
          "audioDurationMs": 30400,
          "blocks": [
            {
              "kind": "p",
              "text": "Júlia is 26 and lives in Curitiba. She works in customer_service at an online_store. The job is OK, but she wants more: a remote_job at an international company."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "Leo, I'm_tired_of my job. I want to work for a company abroad, but I don't even know where_to_start."
                },
                {
                  "who": "Leo",
                  "text": "I felt the same way three years ago. Don't worry, I'll help you. We'll do it step_by_step."
                },
                {
                  "who": "Júlia",
                  "text": "Really? Thank you! So, what's the first step?"
                },
                {
                  "who": "Leo",
                  "text": "Finding the right job_ads. Let's start tonight."
                }
              ]
            }
          ],
          "glossary": {
            "customer service": "atendimento ao cliente",
            "online store": "loja online",
            "remote job": "trabalho remoto",
            "i'm tired of": "estou cansada de",
            "where to start": "por onde começar",
            "step by step": "passo a passo",
            "job ads": "anúncios de vaga"
          },
          "dictionary": {
            "júlia": "Júlia",
            "is": "é / está",
            "26": "26",
            "and": "e",
            "lives": "mora",
            "in": "em / no / na",
            "curitiba": "Curitiba",
            "she": "ela",
            "works": "funciona",
            "customer": "cliente",
            "service": "culto / serviço",
            "at": "em / no / na / às",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "online": "online / pela internet",
            "store": "loja",
            "the": "o / a / os / as",
            "job": "trabalho / emprego",
            "ok": "ok",
            "but": "mas",
            "wants": "quer",
            "more": "mais",
            "a": "um / uma",
            "remote": "remoto",
            "international": "internacional",
            "company": "empresa",
            "leo": "Leo",
            "i'm": "eu estou / eu sou",
            "tired": "cansado(s)",
            "of": "de",
            "my": "meu / minha",
            "i": "eu",
            "want": "querem / quer",
            "to": "para / a",
            "work": "funciona / trabalho",
            "for": "para / por",
            "abroad": "no exterior",
            "don't": "não",
            "even": "nem / até",
            "know": "saber / sabe",
            "where": "onde",
            "start": "comece / começar",
            "felt": "senti / sentiu",
            "same": "mesmo(a)",
            "way": "jeito / caminho (no way = de jeito nenhum)",
            "three": "três",
            "years": "anos",
            "ago": "atrás (years ago = anos atrás)",
            "worry": "se preocupar",
            "i'll": "eu vou",
            "help": "ajuda",
            "you": "você / vocês",
            "we'll": "nós vamos",
            "do": "(auxiliar de pergunta, sem tradução)",
            "it": "isso / ele / ela",
            "step": "dê um passo (step back = afaste-se)",
            "by": "de (by bike = de bicicleta)",
            "really": "muito / de verdade",
            "thank": "agradecer (thank you = obrigado)",
            "so": "então / tão",
            "what's": "o que é",
            "first": "primeiro(a)",
            "finding": "encontrar",
            "right": "direita / certo",
            "ads": "anúncios",
            "let's": "vamos",
            "tonight": "hoje à noite",
            "customer service": "atendimento ao cliente",
            "online store": "loja online",
            "remote job": "trabalho remoto",
            "i'm tired of": "estou cansada de",
            "where to start": "por onde começar",
            "step by step": "passo a passo",
            "job ads": "anúncios de vaga"
          }
        },
        {
          "title": "Where to look",
          "imageDescription": "Tela do notebook da Júlia com um site de vagas; a barra de busca com 'customer support' e filtros marcados: 'Remote', 'Full-time', 'Entry level'; Júlia anotando num caderno",
          "image": BZA1.Job01P2,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job01P2.mp3"),
          "audioDurationMs": 27040,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "Most international jobs are on LinkedIn, on job_sites and on the career_pages of the companies."
                },
                {
                  "who": "Júlia",
                  "text": "What do I type in the search_bar?"
                },
                {
                  "who": "Leo",
                  "text": "Use keywords in English, like customer support or customer success. Then use the filters: remote, full-time and your level_of_experience."
                },
                {
                  "who": "Júlia",
                  "text": "Wow, there are hundreds of jobs!"
                },
                {
                  "who": "Leo",
                  "text": "Exactly. You don't need to read all of them. Read the title and the first lines, and save_the_good_ones."
                }
              ]
            }
          ],
          "glossary": {
            "job sites": "sites de vagas",
            "career pages": "páginas de carreira",
            "search bar": "barra de busca",
            "level of experience": "nível de experiência",
            "save the good ones": "salve as boas"
          },
          "dictionary": {
            "most": "a maioria (de)",
            "international": "internacional",
            "jobs": "empregos / vagas",
            "are": "são / estão",
            "on": "em / no / na",
            "linkedin": "LinkedIn",
            "job": "trabalho / emprego",
            "sites": "sites",
            "and": "e",
            "the": "o / a / os / as",
            "career": "carreira",
            "pages": "páginas",
            "of": "de",
            "companies": "empresas",
            "what": "o que / qual",
            "do": "(auxiliar de pergunta, sem tradução)",
            "i": "eu",
            "type": "tipo",
            "in": "em / no / na",
            "search": "busca / buscar",
            "bar": "balcão / bar",
            "use": "usar",
            "keywords": "palavras-chave",
            "english": "inglês",
            "like": "como / gostar",
            "customer": "cliente",
            "support": "suporte",
            "or": "ou",
            "success": "sucesso",
            "then": "depois / então",
            "filters": "filtros",
            "remote": "remoto",
            "full-time": "período integral",
            "your": "seu / sua / de vocês",
            "level": "nível",
            "experience": "experiência",
            "wow": "uau",
            "there": "lá / ali",
            "hundreds": "centenas",
            "exactly": "exatamente",
            "you": "você / vocês",
            "don't": "não",
            "need": "precisam / precisar",
            "to": "para / a",
            "read": "leia / ler",
            "all": "todo(a) / tudo",
            "them": "eles / elas",
            "title": "título",
            "first": "primeiro(a)",
            "lines": "linhas",
            "save": "guarde / guardar",
            "good": "bom / boa",
            "ones": "(os) que / uns",
            "job sites": "sites de vagas",
            "career pages": "páginas de carreira",
            "search bar": "barra de busca",
            "level of experience": "nível de experiência",
            "save the good ones": "salve as boas"
          }
        },
        {
          "title": "The ad",
          "imageDescription": "Um anúncio de emprego na tela, com o logo de uma empresa fictícia de tecnologia, 'Brightlane', e o título 'Customer Support Specialist – Remote (Latin America)'",
          "image": BZA1.Job01P3,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job01P3.mp3"),
          "audioDurationMs": 32320,
          "blocks": [
            {
              "kind": "p",
              "text": "Júlia finds an ad that she likes."
            },
            {
              "kind": "ad",
              "badge": "BRIGHTLANE",
              "title": "CUSTOMER SUPPORT SPECIALIST",
              "text": "Remote – Latin America\nFull-time\nAbout_the_role: help our customers by_chat, email and phone.\nResponsibilities: answer_customer_questions, solve problems with our app, work with the product_team."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "Brightlane is a software company. And look: remote, Latin America. That's_me!"
                },
                {
                  "who": "Leo",
                  "text": "Nice. The responsibilities are what you will do every_day. Do you do these things now?"
                },
                {
                  "who": "Júlia",
                  "text": "Yes, almost_all_of_them. But in Portuguese."
                }
              ]
            }
          ],
          "glossary": {
            "about the role": "sobre a vaga",
            "by chat": "por chat",
            "answer customer questions": "responder às perguntas dos clientes",
            "product team": "equipe de produto",
            "that's me": "sou eu",
            "every day": "todos os dias",
            "almost all of them": "quase todas"
          },
          "dictionary": {
            "júlia": "Júlia",
            "finds": "encontra",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "ad": "anúncio",
            "that": "isso / aquilo / que",
            "she": "ela",
            "likes": "gosta de",
            "customer": "cliente",
            "support": "suporte",
            "specialist": "especialista",
            "remote": "remoto",
            "latin": "Latina (Latin America = América Latina)",
            "america": "América",
            "full-time": "período integral",
            "about": "cerca de / sobre",
            "the": "o / a / os / as",
            "role": "vaga / cargo / função",
            "help": "ajuda",
            "our": "nosso(a)",
            "customers": "clientes",
            "by": "de (by bike = de bicicleta)",
            "chat": "chat / bate-papo",
            "email": "e-mail",
            "and": "e",
            "phone": "celular / telefone",
            "responsibilities": "responsabilidades",
            "answer": "respondem / resposta",
            "questions": "perguntas",
            "solve": "resolver",
            "problems": "problemas",
            "with": "com",
            "app": "aplicativo",
            "work": "funciona / trabalho",
            "product": "produto",
            "team": "equipe",
            "brightlane": "Brightlane (nome da empresa)",
            "is": "é / está",
            "a": "um / uma",
            "software": "software",
            "company": "empresa",
            "look": "olhe / olhar",
            "that's": "isso é",
            "me": "me / mim",
            "nice": "legal / bom",
            "are": "são / estão",
            "what": "o que / qual",
            "you": "você / vocês",
            "will": "vai / vão",
            "do": "(auxiliar de pergunta, sem tradução)",
            "every": "todo(a) / cada",
            "day": "dia",
            "these": "estes / estas",
            "things": "coisas",
            "now": "agora",
            "yes": "sim",
            "almost": "quase",
            "all": "todo(a) / tudo",
            "of": "de",
            "them": "eles / elas",
            "but": "mas",
            "in": "em / no / na",
            "portuguese": "português",
            "about the role": "sobre a vaga",
            "by chat": "por chat",
            "answer customer questions": "responder às perguntas dos clientes",
            "product team": "equipe de produto",
            "that's me": "sou eu",
            "every day": "todos os dias",
            "almost all of them": "quase todas"
          }
        },
        {
          "title": "Requirements",
          "imageDescription": "Continuação do anúncio na tela com duas listas: 'Requirements' e 'Nice to have'; Júlia marcando com um check as linhas que ela cumpre",
          "image": BZA1.Job01P4,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job01P4.mp3"),
          "audioDurationMs": 39040,
          "blocks": [
            {
              "kind": "ad",
              "badge": "BRIGHTLANE",
              "title": "WHAT WE ARE LOOKING FOR",
              "text": "Requirements:\nAt_least 2 years of experience in customer service\nAdvanced English, written_and_spoken\nGood problem-solving_skills\nNice_to_have:\nSpanish\nExperience with software products"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "Advanced English... My English is good, but is it advanced? And I don't speak Spanish."
                },
                {
                  "who": "Leo",
                  "text": "Spanish is nice_to_have. It's a_plus, not_a_must. And you have more than two years of experience, right?"
                },
                {
                  "who": "Júlia",
                  "text": "Three years."
                },
                {
                  "who": "Leo",
                  "text": "Then apply. Many people only apply when they match 100 percent. Don't do that. If you match_most_of_the_requirements, apply."
                }
              ]
            }
          ],
          "glossary": {
            "at least": "pelo menos",
            "written and spoken": "escrito e falado",
            "problem-solving skills": "habilidade de resolver problemas",
            "nice to have": "desejável",
            "a plus": "um diferencial",
            "not a must": "não uma obrigação",
            "match most of the requirements": "atende à maioria dos requisitos"
          },
          "dictionary": {
            "what": "o que / qual",
            "we": "nós / a gente",
            "are": "são / estão",
            "looking": "olhando",
            "for": "para / por",
            "requirements": "requisitos",
            "at": "em / no / na / às",
            "least": "(at least = pelo menos)",
            "2": "2",
            "years": "anos",
            "of": "de",
            "experience": "experiência",
            "in": "em / no / na",
            "customer": "cliente",
            "service": "culto / serviço",
            "advanced": "avançado",
            "english": "inglês",
            "written": "escrito(s)",
            "and": "e",
            "spoken": "falado",
            "good": "bom / boa",
            "problem-solving": "resolução de problemas",
            "skills": "habilidades",
            "nice": "legal / bom",
            "to": "para / a",
            "have": "têm / ter",
            "spanish": "espanhol",
            "with": "com",
            "software": "software",
            "products": "produtos",
            "my": "meu / minha",
            "is": "é / está",
            "but": "mas",
            "it": "isso / ele / ela",
            "i": "eu",
            "don't": "não",
            "speak": "falam / falar",
            "it's": "é / está",
            "a": "um / uma",
            "plus": "mais",
            "not": "não",
            "must": "deve / precisa",
            "you": "você / vocês",
            "more": "mais",
            "than": "do que",
            "two": "dois / duas",
            "right": "direita / certo",
            "three": "três",
            "then": "depois / então",
            "apply": "pedir / solicitar",
            "many": "muitos(as)",
            "people": "pessoas",
            "only": "só / apenas",
            "when": "quando",
            "they": "eles / elas",
            "match": "atende a / combina com",
            "100": "100",
            "percent": "por cento",
            "do": "(auxiliar de pergunta, sem tradução)",
            "that": "isso / aquilo / que",
            "if": "se",
            "most": "a maioria (de)",
            "the": "o / a / os / as",
            "at least": "pelo menos",
            "written and spoken": "escrito e falado",
            "problem-solving skills": "habilidade de resolver problemas",
            "nice to have": "desejável",
            "a plus": "um diferencial",
            "not a must": "não uma obrigação",
            "match most of the requirements": "atende à maioria dos requisitos"
          }
        },
        {
          "title": "Job words",
          "imageDescription": "Um quadro de anotações com palavras em post-its coloridos: 'full-time', 'part-time', 'contract', 'remote', 'hybrid', 'on-site', 'salary range', 'benefits'",
          "image": BZA1.Job01P5,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job01P5.mp3"),
          "audioDurationMs": 43040,
          "blocks": [
            {
              "kind": "p",
              "text": "Leo sends Júlia a list of words she will see in many ads."
            },
            {
              "kind": "ad",
              "badge": "JOB ADS",
              "title": "WORDS TO KNOW",
              "text": "Full-time: about 40 hours a week\nPart-time: fewer hours\nContract: a job for a_fixed_time, or work as a contractor\nRemote: you work_from_home\nHybrid: some days at home, some days at_the_office\nOn-site: you work at_the_office every day\nSalary_range: the lowest and the highest salary for the job"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "And benefits? This ad says: paid_time_off, health_insurance and a home_office_budget."
                },
                {
                  "who": "Leo",
                  "text": "Benefits are the extras. Paid_time_off means vacation_days. And the budget is money for your desk, chair and computer."
                }
              ]
            }
          ],
          "glossary": {
            "a fixed time": "um tempo determinado",
            "work from home": "trabalha de casa",
            "at the office": "no escritório",
            "salary range": "faixa salarial",
            "paid time off": "folga remunerada / férias",
            "health insurance": "plano de saúde",
            "home office budget": "verba para o home office",
            "vacation days": "dias de férias"
          },
          "dictionary": {
            "leo": "Leo",
            "sends": "manda",
            "júlia": "Júlia",
            "a": "um / uma",
            "list": "lista",
            "of": "de",
            "words": "palavras",
            "she": "ela",
            "will": "vai / vão",
            "see": "ver",
            "in": "em / no / na",
            "many": "muitos(as)",
            "ads": "anúncios",
            "to": "para / a",
            "know": "saber / sabe",
            "full-time": "período integral",
            "about": "cerca de / sobre",
            "40": "40",
            "hours": "horas",
            "week": "semana",
            "part-time": "meio período",
            "fewer": "menos",
            "contract": "contrato",
            "job": "trabalho / emprego",
            "for": "para / por",
            "fixed": "fixo",
            "time": "vez / tempo / hora",
            "or": "ou",
            "work": "funciona / trabalho",
            "as": "como (same as = o mesmo que)",
            "contractor": "prestador de serviço (PJ)",
            "remote": "remoto",
            "you": "você / vocês",
            "from": "de / desde",
            "home": "casa / lar",
            "hybrid": "híbrido",
            "some": "alguns / algumas",
            "days": "dias",
            "at": "em / no / na / às",
            "the": "o / a / os / as",
            "office": "escritório (ticket office = bilheteria)",
            "on-site": "presencial",
            "every": "todo(a) / cada",
            "day": "dia",
            "salary": "salário",
            "range": "faixa",
            "lowest": "mais baixo",
            "and": "e",
            "highest": "mais alto",
            "benefits": "benefícios",
            "this": "isto / este / esta",
            "ad": "anúncio",
            "says": "diz",
            "paid": "pagava / pagou",
            "off": "fora (get off = descer)",
            "health": "saúde",
            "insurance": "seguro",
            "budget": "verba / orçamento",
            "are": "são / estão",
            "extras": "extras",
            "means": "significa",
            "vacation": "férias (americano)",
            "is": "é / está",
            "money": "dinheiro",
            "your": "seu / sua / de vocês",
            "desk": "balcão (front desk = recepção)",
            "chair": "cadeira",
            "computer": "computador",
            "a fixed time": "um tempo determinado",
            "work from home": "trabalha de casa",
            "at the office": "no escritório",
            "salary range": "faixa salarial",
            "paid time off": "folga remunerada / férias",
            "health insurance": "plano de saúde",
            "home office budget": "verba para o home office",
            "vacation days": "dias de férias"
          }
        },
        {
          "title": "Too good to be true",
          "imageDescription": "Um segundo anúncio suspeito no celular da Júlia, com letras grandes: 'EARN $5,000 A WEEK! NO EXPERIENCE! PAY A SMALL FEE TO START'; Leo na videochamada fazendo cara de reprovação",
          "image": BZA1.Job01P6,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job01P6.mp3"),
          "audioDurationMs": 28400,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "Look at this one! Five thousand dollars a week, no_experience_needed. I just pay a_small_fee to start."
                },
                {
                  "who": "Leo",
                  "text": "No, no, no. That's a_scam. A real company never asks you to pay to get a job."
                },
                {
                  "who": "Júlia",
                  "text": "It's too_good_to_be_true, right?"
                },
                {
                  "who": "Leo",
                  "text": "Exactly. Check the company website and LinkedIn page. If you can't find them, stay_away."
                }
              ]
            },
            {
              "kind": "p",
              "text": "That night, Júlia saves the Brightlane ad. The_deadline_to_apply is in two weeks. She has a lot of work to do!"
            }
          ],
          "glossary": {
            "no experience needed": "não precisa de experiência",
            "a small fee": "uma pequena taxa",
            "a scam": "um golpe",
            "too good to be true": "bom demais para ser verdade",
            "stay away": "fique longe",
            "the deadline to apply": "o prazo para se candidatar"
          },
          "dictionary": {
            "look": "olhe / olhar",
            "at": "em / no / na / às",
            "this": "isto / este / esta",
            "one": "um / uma",
            "five": "cinco",
            "thousand": "mil",
            "dollars": "dólares",
            "a": "um / uma",
            "week": "semana",
            "no": "não / nenhum",
            "experience": "experiência",
            "needed": "necessário",
            "i": "eu",
            "just": "só / apenas",
            "pay": "pagar",
            "small": "pequeno(a)",
            "fee": "taxa",
            "to": "para / a",
            "start": "comece / começar",
            "that's": "isso é",
            "scam": "golpe",
            "real": "de verdade",
            "company": "empresa",
            "never": "nunca",
            "asks": "pede / pergunta",
            "you": "você / vocês",
            "get": "pegar / conseguir / chegar",
            "job": "trabalho / emprego",
            "it's": "é / está",
            "too": "também",
            "good": "bom / boa",
            "be": "ser / estar (be careful = tome cuidado)",
            "true": "verdade",
            "right": "direita / certo",
            "exactly": "exatamente",
            "check": "verificar / conferir · conta (no restaurante)",
            "the": "o / a / os / as",
            "website": "site",
            "and": "e",
            "linkedin": "LinkedIn",
            "page": "página",
            "if": "se",
            "can't": "não pode / não consigo",
            "find": "achar",
            "them": "eles / elas",
            "stay": "fique / ficar",
            "away": "de distância (an hour away = a uma hora)",
            "that": "isso / aquilo / que",
            "night": "noite",
            "júlia": "Júlia",
            "saves": "salva",
            "brightlane": "Brightlane (nome da empresa)",
            "ad": "anúncio",
            "deadline": "prazo",
            "apply": "pedir / solicitar",
            "is": "é / está",
            "in": "em / no / na",
            "two": "dois / duas",
            "weeks": "semanas",
            "she": "ela",
            "has": "tem",
            "lot": "monte (a lot of = muito)",
            "of": "de",
            "work": "funciona / trabalho",
            "do": "(auxiliar de pergunta, sem tradução)",
            "no experience needed": "não precisa de experiência",
            "a small fee": "uma pequena taxa",
            "a scam": "um golpe",
            "too good to be true": "bom demais para ser verdade",
            "stay away": "fique longe",
            "the deadline to apply": "o prazo para se candidatar"
          }
        }
      ],
      "questions": [
        {
          "id": "JOB01-E01",
          "part": 0,
          "type": "choice",
          "before": "Júlia works in customer ",
          "after": " at an online store.",
          "options": [
            "service",
            "success",
            "support"
          ],
          "correctAnswer": "service",
          "hint": "Volte à parte 1: ela trabalha com atendimento.",
          "explanation": "Isso! **Customer service** = atendimento ao cliente.",
          "correction": "Na história: She works in customer **service**."
        },
        {
          "id": "JOB01-E02",
          "part": 0,
          "type": "listen",
          "say": "We'll do it step by step.",
          "options": [
            "We'll do it stop by stop.",
            "We'll do it step by step.",
            "We do it step by step."
          ],
          "correctAnswer": "We'll do it step by step.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job01L1.mp3"),
          "hint": "O Leo promete ajudar com calma.",
          "explanation": "Isso! **Step by step** = passo a passo.",
          "correction": "Você ouviu: **We'll do it step by step.**"
        },
        {
          "id": "JOB01-E03",
          "part": 1,
          "type": "choice",
          "before": "Leo says: use ",
          "after": " in English, like customer support.",
          "options": [
            "keywords",
            "passwords",
            "key cards"
          ],
          "correctAnswer": "keywords",
          "hint": "Palavras para a barra de busca.",
          "explanation": "Certo! **Keywords** = palavras-chave.",
          "correction": "É **keywords** (palavras-chave)."
        },
        {
          "id": "JOB01-E04",
          "part": 1,
          "type": "build",
          "prompt": "Leia o título e as primeiras linhas.",
          "answer": [
            "Read",
            "the",
            "title",
            "and",
            "the",
            "first",
            "lines"
          ],
          "bank": [
            "the",
            "and",
            "line",
            "the",
            "lines",
            "title",
            "firsts",
            "Read",
            "first"
          ],
          "hint": "O conselho do Leo para não ler tudo.",
          "explanation": "Muito bem! **Read the title and the first lines.**",
          "correction": "A frase certa é **Read the title and the first lines.**"
        },
        {
          "id": "JOB01-E05",
          "part": 2,
          "type": "choice",
          "before": "The responsibilities are what you will do every ",
          "after": ".",
          "options": [
            "week",
            "day",
            "year"
          ],
          "correctAnswer": "day",
          "hint": "O que o Leo explica sobre responsibilities.",
          "explanation": "Isso! **Every day** = todos os dias.",
          "correction": "Na história: what you will do every **day**."
        },
        {
          "id": "JOB01-E06",
          "part": 2,
          "type": "type",
          "before": "Help our customers by chat, email and ",
          "after": ".",
          "answer": "phone",
          "hint": "O terceiro canal de atendimento do anúncio.",
          "explanation": "Certo! Chat, email and **phone**.",
          "correction": "A resposta é **phone**."
        },
        {
          "id": "JOB01-E07",
          "part": 3,
          "type": "listen",
          "say": "It's a plus, not a must.",
          "options": [
            "It's a plus, not a must.",
            "It's a bus, not a must.",
            "It's a plus, not a mess."
          ],
          "correctAnswer": "It's a plus, not a must.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job01L2.mp3"),
          "hint": "O que o Leo diz sobre o espanhol.",
          "explanation": "Isso! Um diferencial, não uma obrigação.",
          "correction": "Você ouviu: **It's a plus, not a must.**"
        },
        {
          "id": "JOB01-E08",
          "part": 3,
          "type": "choice",
          "before": "If you match most of the requirements, ",
          "after": ".",
          "options": [
            "wait",
            "stop",
            "apply"
          ],
          "correctAnswer": "apply",
          "hint": "O conselho mais importante da parte 4.",
          "explanation": "Isso! **Apply** = candidate-se.",
          "correction": "Na história: If you match most of the requirements, **apply**."
        },
        {
          "id": "JOB01-E09",
          "part": 4,
          "type": "choice",
          "before": "In a hybrid job, you work some days at home and some days at the ",
          "after": ".",
          "options": [
            "store",
            "office",
            "airport"
          ],
          "correctAnswer": "office",
          "hint": "Híbrido = casa + ...",
          "explanation": "Certo! **At the office**.",
          "correction": "É **office**."
        },
        {
          "id": "JOB01-E10",
          "part": 4,
          "type": "type",
          "before": "Paid time off means vacation ",
          "after": ".",
          "answer": "days",
          "hint": "Dias de férias = vacation ___.",
          "explanation": "Isso! **Vacation days**.",
          "correction": "A resposta é **days**."
        },
        {
          "id": "JOB01-E11",
          "part": 5,
          "type": "build",
          "prompt": "Uma empresa de verdade nunca pede para você pagar.",
          "answer": [
            "A",
            "real",
            "company",
            "never",
            "asks",
            "you",
            "to",
            "pay"
          ],
          "bank": [
            "ask",
            "to",
            "A",
            "company",
            "never",
            "real",
            "always",
            "you",
            "asks",
            "pay"
          ],
          "hint": "Never = nunca.",
          "explanation": "Muito bem! **A real company never asks you to pay.**",
          "correction": "A frase certa é **A real company never asks you to pay.**"
        },
        {
          "id": "JOB01-E12",
          "part": 5,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "requirements",
              "requisitos"
            ],
            [
              "nice to have",
              "desejável"
            ],
            [
              "salary range",
              "faixa salarial"
            ],
            [
              "scam",
              "golpe"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão da aula.",
          "explanation": "Perfeito! Você já lê um anúncio de vaga em inglês.",
          "correction": "requirements = **requisitos** · nice to have = **desejável** · salary range = **faixa salarial** · scam = **golpe**"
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
