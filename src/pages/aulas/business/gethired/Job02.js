import createLessonScreen from "../../LessonScreen";
import { BUSINESS_STORAGE_KEY } from "../storage";
import { BZA1 } from "../../../../util/images";

// Get Hired (Business, Set 1, Módulo 1 Getting Ready) · Aula 2 — "Your Résumé" (A1).
// Roteiro do chefe (aulas_business_interviewA2-B1_set01a01.txt). Exercise33, molde Fl01:
// cada parte traz o proprio glossary e dictionary.
// Resumo: Leo ajuda a Júlia a transformar o currículo brasileiro em um résumé internacional: o que tirar (foto, idade, estado civil, documentos), as seções (summary, work experience, education, skills, languages), verbos de ação no passado (managed, solved, trained, improved), resultados com números, as palavras-chave do anúncio (ATS) e como escrever o nível de inglês com honestidade.
// Audios em mp3/BZ/A0-A1 (Job02P1-6 das partes, Job02L1-2 dos listens).
// Imagens em assets/BZ/A0-A1 (mapa BZA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Your Résumé",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "The old CV",
          "imageDescription": "Tela do notebook com o currículo antigo da Júlia em português: uma foto 3x4 no canto, data de nascimento, estado civil e número de documento; Leo na videochamada apontando",
          "image": BZA1.Job02P1,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job02P1.mp3"),
          "audioDurationMs": 27440,
          "blocks": [
            {
              "kind": "p",
              "text": "Júlia sends Leo her CV. It's in Portuguese, with a photo, her date_of_birth, her marital_status and her ID_number."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "OK, first_thing: in an international résumé, we usually don't put a photo, age or marital_status."
                },
                {
                  "who": "Júlia",
                  "text": "Really? In Brazil everybody does that!"
                },
                {
                  "who": "Leo",
                  "text": "I know. But many companies abroad don't want that information. They want to see your skills and your experience. Nothing_else."
                },
                {
                  "who": "Júlia",
                  "text": "So I'm going to delete half_of_my_CV!"
                }
              ]
            }
          ],
          "glossary": {
            "date of birth": "data de nascimento",
            "marital status": "estado civil",
            "id number": "número de documento",
            "first thing": "primeira coisa",
            "nothing else": "nada mais",
            "half of my cv": "metade do meu currículo"
          },
          "dictionary": {
            "júlia": "Júlia",
            "sends": "manda",
            "leo": "Leo",
            "her": "dela / ela",
            "cv": "currículo",
            "it's": "é / está",
            "in": "em / no / na",
            "portuguese": "português",
            "with": "com",
            "a": "um / uma",
            "photo": "foto",
            "date": "data",
            "of": "de",
            "birth": "nascimento",
            "marital": "civil (marital status = estado civil)",
            "status": "situação",
            "and": "e",
            "ID": "documento (ID)",
            "number": "número",
            "ok": "ok",
            "first": "primeiro(a)",
            "thing": "coisa",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "international": "internacional",
            "résumé": "currículo",
            "we": "nós / a gente",
            "usually": "normalmente",
            "don't": "não",
            "put": "colocam",
            "age": "idade",
            "or": "ou",
            "really": "muito / de verdade",
            "brazil": "Brasil",
            "everybody": "todo mundo",
            "does": "(auxiliar de pergunta, sem tradução)",
            "that": "isso / aquilo / que",
            "i": "eu",
            "know": "saber / sabe",
            "but": "mas",
            "many": "muitos(as)",
            "companies": "empresas",
            "abroad": "no exterior",
            "want": "querem / quer",
            "information": "informação / informações",
            "they": "eles / elas",
            "to": "para / a",
            "see": "ver",
            "your": "seu / sua / de vocês",
            "skills": "habilidades",
            "experience": "experiência",
            "nothing": "nada",
            "else": "mais (anything else = mais alguma coisa)",
            "so": "então / tão",
            "i'm": "eu estou / eu sou",
            "going": "indo",
            "delete": "apagar",
            "half": "metade",
            "my": "meu / minha",
            "date of birth": "data de nascimento",
            "marital status": "estado civil",
            "id number": "número de documento",
            "first thing": "primeira coisa",
            "nothing else": "nada mais",
            "half of my cv": "metade do meu currículo"
          }
        },
        {
          "title": "The sections",
          "imageDescription": "Um modelo de résumé limpo, de uma página, com as seções destacadas em azul: 'Summary', 'Work Experience', 'Education', 'Skills', 'Languages'",
          "image": BZA1.Job02P2,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job02P2.mp3"),
          "audioDurationMs": 34560,
          "blocks": [
            {
              "kind": "p",
              "text": "Leo shares a simple template with her."
            },
            {
              "kind": "ad",
              "badge": "RÉSUMÉ",
              "title": "THE SECTIONS",
              "text": "Contact: name, city, email, phone, LinkedIn\nSummary: two or three lines about you\nWork experience: your jobs, from the newest_to_the_oldest\nEducation: your_degree and courses\nSkills: tools and abilities\nLanguages: and your level in each one"
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "From the newest_to_the_oldest? So my current_job comes_first."
                },
                {
                  "who": "Leo",
                  "text": "Exactly. Recruiters spend_only_a_few_seconds on each résumé. The important things must be at_the_top."
                }
              ]
            }
          ],
          "glossary": {
            "newest to the oldest": "mais recente para o mais antigo",
            "your degree": "sua formação (diploma)",
            "current job": "emprego atual",
            "comes first": "vem primeiro",
            "spend only a few seconds": "gastam só alguns segundos",
            "at the top": "no topo"
          },
          "dictionary": {
            "leo": "Leo",
            "shares": "divide",
            "a": "um / uma",
            "simple": "simples",
            "template": "modelo",
            "with": "com",
            "her": "dela / ela",
            "the": "o / a / os / as",
            "sections": "seções",
            "contact": "contate / entre em contato",
            "name": "nome",
            "city": "cidade",
            "email": "e-mail",
            "phone": "celular / telefone",
            "linkedin": "LinkedIn",
            "summary": "resumo",
            "two": "dois / duas",
            "or": "ou",
            "three": "três",
            "lines": "linhas",
            "about": "cerca de / sobre",
            "you": "você / vocês",
            "work": "funciona / trabalho",
            "experience": "experiência",
            "your": "seu / sua / de vocês",
            "jobs": "empregos / vagas",
            "from": "de / desde",
            "newest": "mais recente",
            "to": "para / a",
            "oldest": "mais antigos",
            "education": "formação / educação",
            "degree": "diploma / formação",
            "and": "e",
            "courses": "cursos",
            "skills": "habilidades",
            "tools": "ferramentas",
            "abilities": "habilidades",
            "languages": "idiomas",
            "level": "nível",
            "in": "em / no / na",
            "each": "cada (um)",
            "one": "um / uma",
            "so": "então / tão",
            "my": "meu / minha",
            "current": "corrente",
            "job": "trabalho / emprego",
            "comes": "vem / chega",
            "first": "primeiro(a)",
            "exactly": "exatamente",
            "recruiters": "recrutadores",
            "spend": "gastam / passam",
            "only": "só / apenas",
            "few": "poucos",
            "seconds": "segundos",
            "on": "em / no / na",
            "résumé": "currículo",
            "important": "importante",
            "things": "coisas",
            "must": "deve / precisa",
            "be": "ser / estar (be careful = tome cuidado)",
            "at": "em / no / na / às",
            "top": "topo",
            "newest to the oldest": "mais recente para o mais antigo",
            "your degree": "sua formação (diploma)",
            "current job": "emprego atual",
            "comes first": "vem primeiro",
            "spend only a few seconds": "gastam só alguns segundos",
            "at the top": "no topo"
          }
        },
        {
          "title": "Action verbs",
          "imageDescription": "Close de duas versões de uma mesma linha do currículo: a de cima riscada 'I was responsible for customer service', a de baixo em verde 'Solved customer problems by chat, email and phone'",
          "image": BZA1.Job02P3,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job02P3.mp3"),
          "audioDurationMs": 32080,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "Now your experience. What did you write here?"
                },
                {
                  "who": "Júlia",
                  "text": "I was responsible_for customer service."
                },
                {
                  "who": "Leo",
                  "text": "That's_weak. Start each line with an action_verb, in the past: solved, managed, trained, created, improved."
                },
                {
                  "who": "Júlia",
                  "text": "Hmm. Solved customer problems by chat, email and phone. Trained four new team_members."
                },
                {
                  "who": "Leo",
                  "text": "Much_better! Now the reader can see what you really did."
                }
              ]
            },
            {
              "kind": "p",
              "text": "In your current job, many people use the present: solve, manage, train. Just be_consistent."
            }
          ],
          "glossary": {
            "responsible for": "responsável por",
            "that's weak": "isso está fraco",
            "action verb": "verbo de ação",
            "team members": "membros da equipe",
            "much better": "muito melhor",
            "be consistent": "seja coerente"
          },
          "dictionary": {
            "now": "agora",
            "your": "seu / sua / de vocês",
            "experience": "experiência",
            "what": "o que / qual",
            "did": "(auxiliar do passado, sem tradução)",
            "you": "você / vocês",
            "write": "escrever",
            "here": "aqui",
            "i": "eu",
            "was": "era / foi",
            "responsible": "responsável",
            "for": "para / por",
            "customer": "cliente",
            "service": "culto / serviço",
            "that's": "isso é",
            "weak": "fraco",
            "start": "comece / começar",
            "each": "cada (um)",
            "line": "fila / linha",
            "with": "com",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "action": "ação",
            "verb": "verbo",
            "in": "em / no / na",
            "the": "o / a / os / as",
            "past": "passado (go past = passar direto)",
            "solved": "resolvi / resolveu",
            "managed": "gerenciei / gerenciou",
            "trained": "treinei / treinou",
            "created": "criado",
            "improved": "melhorei / melhorou",
            "hmm": "hum",
            "problems": "problemas",
            "by": "de (by bike = de bicicleta)",
            "chat": "chat / bate-papo",
            "email": "e-mail",
            "and": "e",
            "phone": "celular / telefone",
            "four": "quatro",
            "new": "novo(a)",
            "team": "equipe",
            "members": "membros",
            "much": "muito (how much = quanto)",
            "better": "melhor",
            "reader": "leitor (de cartão)",
            "can": "pode / podemos / consegue",
            "see": "ver",
            "really": "muito / de verdade",
            "current": "corrente",
            "job": "trabalho / emprego",
            "many": "muitos(as)",
            "people": "pessoas",
            "use": "usar",
            "present": "presente",
            "solve": "resolver",
            "manage": "gerencio / gerenciar",
            "train": "trem",
            "just": "só / apenas",
            "be": "ser / estar (be careful = tome cuidado)",
            "consistent": "coerente / consistente",
            "responsible for": "responsável por",
            "that's weak": "isso está fraco",
            "action verb": "verbo de ação",
            "team members": "membros da equipe",
            "much better": "muito melhor",
            "be consistent": "seja coerente"
          }
        },
        {
          "title": "Numbers",
          "imageDescription": "Uma linha do currículo com números destacados em amarelo: '60 tickets a day', '95% customer satisfaction', 'reduced response time by 30%'",
          "image": BZA1.Job02P4,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job02P4.mp3"),
          "audioDurationMs": 30880,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "Now, numbers. How many customers do you help every day?"
                },
                {
                  "who": "Júlia",
                  "text": "About sixty. And our customer_satisfaction_score is 95 percent."
                },
                {
                  "who": "Leo",
                  "text": "Put_that_in! Numbers make_your_résumé_stronger."
                },
                {
                  "who": "Júlia",
                  "text": "I also created a guide with answers to common_questions. After that, our response_time went_down 30 percent."
                },
                {
                  "who": "Leo",
                  "text": "Perfect. Write: Created a guide that reduced_response_time_by_30_percent."
                }
              ]
            },
            {
              "kind": "p",
              "text": "Numbers show results. Think: how many, how much, how fast, how often?"
            }
          ],
          "glossary": {
            "customer satisfaction score": "índice de satisfação do cliente",
            "put that in": "coloque isso",
            "make your résumé stronger": "deixam seu currículo mais forte",
            "common questions": "perguntas frequentes",
            "response time": "tempo de resposta",
            "went down": "caiu",
            "reduced response time by 30 percent": "reduziu o tempo de resposta em 30 por cento"
          },
          "dictionary": {
            "now": "agora",
            "numbers": "números",
            "how": "como",
            "many": "muitos(as)",
            "customers": "clientes",
            "do": "(auxiliar de pergunta, sem tradução)",
            "you": "você / vocês",
            "help": "ajuda",
            "every": "todo(a) / cada",
            "day": "dia",
            "about": "cerca de / sobre",
            "sixty": "sessenta",
            "and": "e",
            "our": "nosso(a)",
            "customer": "cliente",
            "satisfaction": "satisfação",
            "score": "índice / pontuação",
            "is": "é / está",
            "95": "95",
            "percent": "por cento",
            "put": "colocam",
            "that": "isso / aquilo / que",
            "in": "em / no / na",
            "make": "fazer",
            "your": "seu / sua / de vocês",
            "résumé": "currículo",
            "stronger": "mais fortes",
            "i": "eu",
            "also": "também",
            "created": "criado",
            "a": "um / uma",
            "guide": "guia",
            "with": "com",
            "answers": "respostas",
            "to": "para / a",
            "common": "comuns",
            "questions": "perguntas",
            "after": "depois de",
            "response": "resposta",
            "time": "vez / tempo / hora",
            "went": "foi / caiu (went down)",
            "down": "para baixo (para o sul)",
            "30": "30",
            "perfect": "perfeito",
            "write": "escrever",
            "reduced": "reduziu",
            "by": "de (by bike = de bicicleta)",
            "show": "mostrar · espetáculo / show",
            "results": "resultados",
            "think": "acho / pensar",
            "much": "muito (how much = quanto)",
            "fast": "rápido",
            "often": "muitas vezes",
            "customer satisfaction score": "índice de satisfação do cliente",
            "put that in": "coloque isso",
            "make your résumé stronger": "deixam seu currículo mais forte",
            "common questions": "perguntas frequentes",
            "response time": "tempo de resposta",
            "went down": "caiu",
            "reduced response time by 30 percent": "reduziu o tempo de resposta em 30 por cento"
          }
        },
        {
          "title": "Keywords and length",
          "imageDescription": "O anúncio da Brightlane ao lado do résumé da Júlia na tela dividida; setas ligando as palavras iguais: 'customer support', 'problem-solving', 'chat', 'software'",
          "image": BZA1.Job02P5,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job02P5.mp3"),
          "audioDurationMs": 25200,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Leo",
                  "text": "Many companies use software to read résumés first. It's called an ATS, an applicant_tracking_system."
                },
                {
                  "who": "Júlia",
                  "text": "A robot reads my résumé?"
                },
                {
                  "who": "Leo",
                  "text": "Kind_of. So use the_same_keywords as the ad: customer support, problem-solving, software. Don't copy the ad. Just use the same words for your real skills."
                },
                {
                  "who": "Júlia",
                  "text": "And how_long_should_it_be?"
                },
                {
                  "who": "Leo",
                  "text": "One_page is great. Two pages is the maximum."
                }
              ]
            }
          ],
          "glossary": {
            "applicant tracking system": "sistema de triagem de candidatos",
            "kind of": "mais ou menos",
            "the same keywords": "as mesmas palavras-chave",
            "how long should it be": "de que tamanho deve ser",
            "one page": "uma página"
          },
          "dictionary": {
            "many": "muitos(as)",
            "companies": "empresas",
            "use": "usar",
            "software": "software",
            "to": "para / a",
            "read": "leia / ler",
            "résumés": "currículos",
            "first": "primeiro(a)",
            "it's": "é / está",
            "called": "chamado(a)",
            "an": "um / uma · em irlandês: o / a (An Lár)",
            "ats": "ATS (sistema de triagem de currículos)",
            "applicant": "candidato",
            "tracking": "rastreamento / acompanhamento",
            "system": "sistema",
            "a": "um / uma",
            "robot": "robô",
            "reads": "lê",
            "my": "meu / minha",
            "résumé": "currículo",
            "kind": "tipo · gentil",
            "of": "de",
            "so": "então / tão",
            "the": "o / a / os / as",
            "same": "mesmo(a)",
            "keywords": "palavras-chave",
            "as": "como (same as = o mesmo que)",
            "ad": "anúncio",
            "customer": "cliente",
            "support": "suporte",
            "problem-solving": "resolução de problemas",
            "don't": "não",
            "copy": "cópia",
            "just": "só / apenas",
            "words": "palavras",
            "for": "para / por",
            "your": "seu / sua / de vocês",
            "real": "de verdade",
            "skills": "habilidades",
            "and": "e",
            "how": "como",
            "long": "longo(a) / comprida",
            "should": "devo / deveria",
            "it": "isso / ele / ela",
            "be": "ser / estar (be careful = tome cuidado)",
            "one": "um / uma",
            "page": "página",
            "is": "é / está",
            "great": "ótimo / grande",
            "two": "dois / duas",
            "pages": "páginas",
            "maximum": "máxima",
            "applicant tracking system": "sistema de triagem de candidatos",
            "kind of": "mais ou menos",
            "the same keywords": "as mesmas palavras-chave",
            "how long should it be": "de que tamanho deve ser",
            "one page": "uma página"
          }
        },
        {
          "title": "Your English level",
          "imageDescription": "O résumé finalizado da Júlia, limpo e de uma página, com a seção 'Languages: Portuguese – Native; English – Upper-intermediate (B2)'; Júlia sorrindo orgulhosa",
          "image": BZA1.Job02P6,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job02P6.mp3"),
          "audioDurationMs": 30720,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Júlia",
                  "text": "And my English? Should I write fluent?"
                },
                {
                  "who": "Leo",
                  "text": "Only_if_it's_true. In the interview, they_will_check. Use a_clear_level: native, fluent, advanced, upper-intermediate, intermediate."
                },
                {
                  "who": "Júlia",
                  "text": "Then I'll write: Portuguese, native. English, upper-intermediate, B2."
                },
                {
                  "who": "Leo",
                  "text": "Honest_and_clear. Recruiters like that."
                }
              ]
            },
            {
              "kind": "p",
              "text": "At midnight, Júlia's new résumé is_ready: one page, in English, with action verbs and real numbers. She saves it as a PDF with her full name."
            }
          ],
          "glossary": {
            "only if it's true": "só se for verdade",
            "they will check": "eles vão conferir",
            "a clear level": "um nível claro",
            "honest and clear": "honesto e claro",
            "is ready": "está pronto"
          },
          "dictionary": {
            "and": "e",
            "my": "meu / minha",
            "english": "inglês",
            "should": "devo / deveria",
            "i": "eu",
            "write": "escrever",
            "fluent": "fluente",
            "only": "só / apenas",
            "if": "se",
            "it's": "é / está",
            "true": "verdade",
            "in": "em / no / na",
            "the": "o / a / os / as",
            "interview": "entrevista",
            "they": "eles / elas",
            "will": "vai / vão",
            "check": "verificar / conferir · conta (no restaurante)",
            "use": "usar",
            "a": "um / uma",
            "clear": "livre / afastado (stand clear = afaste-se)",
            "level": "nível",
            "native": "nativo",
            "advanced": "avançado",
            "upper-intermediate": "intermediário superior",
            "intermediate": "intermediário",
            "then": "depois / então",
            "i'll": "eu vou",
            "portuguese": "português",
            "b2": "B2 (nível intermediário superior)",
            "honest": "honesto(a)",
            "recruiters": "recrutadores",
            "like": "como / gostar",
            "that": "isso / aquilo / que",
            "at": "em / no / na / às",
            "midnight": "meia-noite",
            "júlia's": "da Júlia",
            "new": "novo(a)",
            "résumé": "currículo",
            "is": "é / está",
            "ready": "pronto(s) / em mãos",
            "one": "um / uma",
            "page": "página",
            "with": "com",
            "action": "ação",
            "verbs": "verbos",
            "real": "de verdade",
            "numbers": "números",
            "she": "ela",
            "saves": "salva",
            "it": "isso / ele / ela",
            "as": "como (same as = o mesmo que)",
            "pdf": "PDF",
            "her": "dela / ela",
            "full": "completo",
            "name": "nome",
            "only if it's true": "só se for verdade",
            "they will check": "eles vão conferir",
            "a clear level": "um nível claro",
            "honest and clear": "honesto e claro",
            "is ready": "está pronto"
          }
        }
      ],
      "questions": [
        {
          "id": "JOB02-E01",
          "part": 0,
          "type": "choice",
          "before": "In an international résumé, we usually don't put a ",
          "after": ".",
          "options": [
            "job",
            "photo",
            "skill"
          ],
          "correctAnswer": "photo",
          "hint": "A primeira coisa que o Leo manda tirar.",
          "explanation": "Isso! Sem **photo**, idade ou estado civil.",
          "correction": "Na história: we usually don't put a **photo**."
        },
        {
          "id": "JOB02-E02",
          "part": 0,
          "type": "listen",
          "say": "They want to see your skills and your experience. Nothing else.",
          "options": [
            "They want to see your skills and your experience. Nothing less.",
            "They want to see your style and your experience. Nothing else.",
            "They want to see your skills and your experience. Nothing else."
          ],
          "correctAnswer": "They want to see your skills and your experience. Nothing else.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job02L1.mp3"),
          "hint": "O que as empresas querem ver.",
          "explanation": "Isso! **Nothing else** = nada mais.",
          "correction": "Você ouviu: **They want to see your skills and your experience. Nothing else.**"
        },
        {
          "id": "JOB02-E03",
          "part": 1,
          "type": "choice",
          "before": "Work experience goes from the newest to the ",
          "after": ".",
          "options": [
            "oldest",
            "longest",
            "best"
          ],
          "correctAnswer": "oldest",
          "hint": "Ordem das experiências.",
          "explanation": "Certo! Do mais recente para o mais **antigo** (oldest).",
          "correction": "É **oldest**."
        },
        {
          "id": "JOB02-E04",
          "part": 1,
          "type": "type",
          "before": "Recruiters spend only a few ",
          "after": " on each résumé.",
          "answer": "seconds",
          "hint": "Quanto tempo o recrutador olha?",
          "explanation": "Isso! Só alguns **seconds**.",
          "correction": "A resposta é **seconds**."
        },
        {
          "id": "JOB02-E05",
          "part": 2,
          "type": "choice",
          "before": "Leo says: start each line with an action ",
          "after": ".",
          "options": [
            "word",
            "verb",
            "number"
          ],
          "correctAnswer": "verb",
          "hint": "Verbos como solved, managed, trained.",
          "explanation": "Isso! **Action verb** = verbo de ação.",
          "correction": "É **verb**."
        },
        {
          "id": "JOB02-E06",
          "part": 2,
          "type": "build",
          "prompt": "Treinei quatro novos membros da equipe.",
          "answer": [
            "Trained",
            "four",
            "new",
            "team",
            "members"
          ],
          "bank": [
            "team's",
            "train",
            "members",
            "Trained",
            "team",
            "new",
            "four"
          ],
          "hint": "Verbo de ação no passado, sem I.",
          "explanation": "Muito bem! **Trained four new team members.**",
          "correction": "A frase certa é **Trained four new team members.**"
        },
        {
          "id": "JOB02-E07",
          "part": 3,
          "type": "listen",
          "say": "Numbers make your résumé stronger.",
          "options": [
            "Numbers make your résumé longer.",
            "Numbers make your résumé stronger.",
            "Numbers made your résumé stronger."
          ],
          "correctAnswer": "Numbers make your résumé stronger.",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Job02L2.mp3"),
          "hint": "O conselho do Leo sobre números.",
          "explanation": "Isso! Números deixam o currículo mais forte.",
          "correction": "Você ouviu: **Numbers make your résumé stronger.**"
        },
        {
          "id": "JOB02-E08",
          "part": 3,
          "type": "choice",
          "before": "Created a guide that reduced response time ",
          "after": " 30 percent.",
          "options": [
            "by",
            "in",
            "on"
          ],
          "correctAnswer": "by",
          "hint": "Reduzir EM 30% = reduce ___ 30%.",
          "explanation": "Certo! **Reduced by 30 percent**.",
          "correction": "É **by**: reduced response time **by** 30 percent."
        },
        {
          "id": "JOB02-E09",
          "part": 4,
          "type": "choice",
          "before": "Use the same ",
          "after": " as the ad.",
          "options": [
            "photos",
            "colors",
            "keywords"
          ],
          "correctAnswer": "keywords",
          "hint": "Para o ATS encontrar você.",
          "explanation": "Isso! As mesmas **keywords**.",
          "correction": "Na história: use the same **keywords** as the ad."
        },
        {
          "id": "JOB02-E10",
          "part": 4,
          "type": "type",
          "before": "One page is great. Two pages is the ",
          "after": ".",
          "answer": "maximum",
          "hint": "Máximo = ___.",
          "explanation": "Certo! **The maximum**.",
          "correction": "A resposta é **maximum**."
        },
        {
          "id": "JOB02-E11",
          "part": 5,
          "type": "build",
          "prompt": "Só se for verdade.",
          "answer": [
            "Only",
            "if",
            "it's",
            "true"
          ],
          "bank": [
            "it's",
            "is",
            "truth",
            "true",
            "Only",
            "if"
          ],
          "hint": "O que o Leo diz sobre escrever fluent.",
          "explanation": "Muito bem! **Only if it's true.**",
          "correction": "A frase certa é **Only if it's true.**"
        },
        {
          "id": "JOB02-E12",
          "part": 5,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "résumé",
              "currículo"
            ],
            [
              "marital status",
              "estado civil"
            ],
            [
              "action verb",
              "verbo de ação"
            ],
            [
              "response time",
              "tempo de resposta"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão da aula.",
          "explanation": "Perfeito! Seu résumé está pronto.",
          "correction": "résumé = **currículo** · marital status = **estado civil** · action verb = **verbo de ação** · response time = **tempo de resposta**"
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
