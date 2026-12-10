import createLessonScreen from "../../LessonScreen";
import { BUSINESS_STORAGE_KEY } from "../storage";
import { BZA1 } from "../../../../util/images";

// At Your Service (Business, Set 4, Módulo 1 Welcome) · Aula 1 — "Greeting Guests" (A1).
// Roteiro do chefe (Aulas business_ Hospitality and TourismA2-B1_set04a04.txt). Exercise33, molde Fl01:
// cada parte traz o proprio glossary e dictionary.
// Resumo: Lara, 23, recepcionista do Hotel Maré Alta, em Florianópolis, cheio de turistas estrangeiros. Ela entende o básico, mas trava quando o hóspede fala rápido. Nesta aula: cumprimentar com a hora certa ("Good morning / afternoon / evening"), dar boas-vindas ("Welcome to...", "How can I help you?"), usar Sir e Ma'am, sorriso e contato visual, e as primeiras perguntas ("Did you have a good trip?").
// Audios em mp3/BZ/A0-A1 (Hsp01P1-6 das partes, Hsp01L1-2 dos listens).
// Imagens em assets/BZ/A0-A1 (mapa BZA1 em util/images.js).

const LESSON_SLIDES = [
  {
    "component": "Exercise33",
    "activity": {
      "title": "Greeting Guests",
      "glossary": {},
      "dictionary": {},
      "parts": [
        {
          "title": "Meet Lara",
          "imageDescription": "Lara, 23, atrás do balcão da recepção de um hotel de praia em Florianópolis, com uniforme e crachá; pela porta de vidro, o mar e coqueiros; ela segura um papel com frases em inglês",
          "image": BZA1.Hsp01P1,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Hsp01P1.mp3"),
          "audioDurationMs": 32800,
          "blocks": [
            {
              "kind": "p",
              "text": "Lara is 23 and she works at the_front_desk of the Maré Alta Hotel, a_beach_hotel in Florianópolis. In_summer, more_than_half of the guests are foreigners: Americans, Europeans, Argentinians who speak English."
            },
            {
              "kind": "p",
              "text": "Lara studied English at school, but when a guest speaks fast, she_panics and calls_a_colleague."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Helen",
                  "text": "Lara, you're_great_with_guests. You just need more_confidence in English."
                },
                {
                  "who": "Lara",
                  "text": "I_get_so_nervous, Helen. I forget everything!"
                },
                {
                  "who": "Helen",
                  "text": "We'll practice every day. Starting with the_first_ten_seconds: the welcome."
                }
              ]
            }
          ],
          "glossary": {
            "the front desk": "a recepção",
            "a beach hotel": "um hotel de praia",
            "in summer": "no verão",
            "more than half": "mais da metade",
            "she panics": "ela entra em pânico",
            "calls a colleague": "chama um colega",
            "you're great with guests": "você é ótima com os hóspedes",
            "more confidence": "mais confiança",
            "i get so nervous": "fico muito nervosa",
            "the first ten seconds": "os primeiros dez segundos"
          },
          "dictionary": {
            "lara": "Lara",
            "is": "é / está",
            "23": "23",
            "and": "e",
            "she": "ela",
            "works": "funciona",
            "at": "em / no / na / às",
            "the": "o / a / os / as",
            "front": "frente (in front of = em frente a)",
            "desk": "balcão (front desk = recepção)",
            "of": "de",
            "maré": "Maré (Maré Alta, nome do hotel)",
            "alta": "Alta (Maré Alta, nome do hotel)",
            "hotel": "hotel",
            "a": "um / uma",
            "beach": "praia",
            "in": "em / no / na",
            "florianópolis": "Florianópolis",
            "summer": "verão",
            "more": "mais",
            "than": "do que",
            "half": "metade",
            "guests": "hóspedes",
            "are": "são / estão",
            "foreigners": "estrangeiros",
            "americans": "americanos",
            "europeans": "europeus",
            "argentinians": "argentinos",
            "who": "que / quem",
            "speak": "falam / falar",
            "english": "inglês",
            "studied": "estudou",
            "school": "escola",
            "but": "mas",
            "when": "quando",
            "guest": "hóspede / cliente",
            "speaks": "fala",
            "fast": "rápido",
            "panics": "entra em pânico",
            "calls": "liga para",
            "colleague": "colega",
            "you're": "você é / você está",
            "great": "ótimo / grande",
            "with": "com",
            "you": "você / vocês",
            "just": "só / apenas",
            "need": "precisam / precisar",
            "confidence": "confiança",
            "i": "eu",
            "get": "pegar / conseguir / chegar",
            "so": "então / tão",
            "nervous": "nervosos",
            "helen": "Helen",
            "forget": "esquecer",
            "everything": "tudo",
            "we'll": "nós vamos",
            "practice": "praticar",
            "every": "todo(a) / cada",
            "day": "dia",
            "starting": "começando",
            "first": "primeiro(a)",
            "ten": "dez",
            "seconds": "segundos",
            "welcome": "bem-vindo(s)",
            "the front desk": "a recepção",
            "a beach hotel": "um hotel de praia",
            "in summer": "no verão",
            "more than half": "mais da metade",
            "she panics": "ela entra em pânico",
            "calls a colleague": "chama um colega",
            "you're great with guests": "você é ótima com os hóspedes",
            "more confidence": "mais confiança",
            "i get so nervous": "fico muito nervosa",
            "the first ten seconds": "os primeiros dez segundos"
          }
        },
        {
          "title": "Good morning!",
          "imageDescription": "Um relógio de parede com três faixas coloridas: manhã (até 12h) 'Good morning', tarde (12h–18h) 'Good afternoon', noite (depois das 18h) 'Good evening'",
          "image": BZA1.Hsp01P2,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Hsp01P2.mp3"),
          "audioDurationMs": 31440,
          "blocks": [
            {
              "kind": "ad",
              "badge": "GREETINGS",
              "title": "WHAT TIME IS IT?",
              "text": "Before 12:00: Good morning!\n12:00 to 18:00: Good afternoon!\nAfter 18:00: Good evening!\nGood night is only_for_goodbye, before_sleeping.\nHi and Hello are fine, but Good morning sounds more_professional."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lara",
                  "text": "So at night, when a guest arrives_at_ten, I say good night?"
                },
                {
                  "who": "Helen",
                  "text": "No! Good evening. Good night means bye, sleep_well. When they go to their room, you can say: Good night, have_a_nice_rest."
                }
              ]
            }
          ],
          "glossary": {
            "only for goodbye": "só para despedida",
            "before sleeping": "antes de dormir",
            "more professional": "mais profissional",
            "arrives at ten": "chega às dez",
            "sleep well": "durma bem",
            "have a nice rest": "bom descanso"
          },
          "dictionary": {
            "what": "o que / qual",
            "time": "vez / tempo / hora",
            "is": "é / está",
            "IT": "isso / ele / ela",
            "before": "antes (de)",
            "12:00": "12:00",
            "good": "bom / boa",
            "morning": "manhã",
            "to": "para / a",
            "18:00": "18:00",
            "afternoon": "tarde",
            "after": "depois de",
            "evening": "noite (começo da noite)",
            "night": "noite",
            "only": "só / apenas",
            "for": "para / por",
            "goodbye": "despedida / tchau",
            "sleeping": "dormir",
            "hi": "oi",
            "and": "e",
            "hello": "alô / olá",
            "are": "são / estão",
            "fine": "ok / tudo bem · multa",
            "but": "mas",
            "sounds": "soa / parece",
            "more": "mais",
            "professional": "profissional",
            "so": "então / tão",
            "at": "em / no / na / às",
            "when": "quando",
            "a": "um / uma",
            "guest": "hóspede / cliente",
            "arrives": "chega",
            "ten": "dez",
            "i": "eu",
            "say": "dizer / diga",
            "no": "não / nenhum",
            "means": "significa",
            "bye": "tchau",
            "sleep": "dormem",
            "well": "bem / bom...",
            "they": "eles / elas",
            "go": "ir / vão",
            "their": "deles / delas",
            "room": "espaço / quarto",
            "you": "você / vocês",
            "can": "pode / podemos / consegue",
            "have": "têm / ter",
            "nice": "legal / bom",
            "rest": "resto · descansar",
            "only for goodbye": "só para despedida",
            "before sleeping": "antes de dormir",
            "more professional": "mais profissional",
            "arrives at ten": "chega às dez",
            "sleep well": "durma bem",
            "have a nice rest": "bom descanso"
          }
        },
        {
          "title": "Welcome!",
          "imageDescription": "Um casal americano de meia-idade entrando no saguão com malas de rodinha; Lara sorrindo e olhando nos olhos deles, com a mão aberta",
          "image": BZA1.Hsp01P3,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Hsp01P3.mp3"),
          "audioDurationMs": 26800,
          "blocks": [
            {
              "kind": "p",
              "text": "A couple from the US walks_in with their_suitcases."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lara",
                  "text": "Good afternoon, and welcome to the Maré Alta Hotel! How_can_I_help_you?"
                },
                {
                  "who": "Mr. Miller",
                  "text": "Hi! We_have_a_reservation. Miller."
                },
                {
                  "who": "Lara",
                  "text": "Of course, Mr. Miller. Did_you_have_a_good_trip?"
                },
                {
                  "who": "Mrs. Miller",
                  "text": "Long, but beautiful. What_a_view!"
                },
                {
                  "who": "Lara",
                  "text": "Thank you! I'll_get_you_checked_in right_away."
                }
              ]
            },
            {
              "kind": "p",
              "text": "Smile, make_eye_contact, and speak_first. The welcome is the most important moment for the guest."
            }
          ],
          "glossary": {
            "walks in": "entra",
            "their suitcases": "as malas deles",
            "how can i help you": "como posso ajudar",
            "we have a reservation": "temos uma reserva",
            "did you have a good trip": "fizeram boa viagem",
            "what a view": "que vista",
            "i'll get you checked in": "vou fazer o check-in de vocês",
            "right away": "agora mesmo",
            "make eye contact": "olhe nos olhos",
            "speak first": "fale primeiro"
          },
          "dictionary": {
            "a": "um / uma",
            "couple": "casal",
            "from": "de / desde",
            "the": "o / a / os / as",
            "US": "EUA (Estados Unidos)",
            "walks": "anda / caminha",
            "in": "em / no / na",
            "with": "com",
            "their": "deles / delas",
            "suitcases": "malas",
            "good": "bom / boa",
            "afternoon": "tarde",
            "and": "e",
            "welcome": "bem-vindo(s)",
            "to": "para / a",
            "maré": "Maré (Maré Alta, nome do hotel)",
            "alta": "Alta (Maré Alta, nome do hotel)",
            "hotel": "hotel",
            "how": "como",
            "can": "pode / podemos / consegue",
            "i": "eu",
            "help": "ajuda",
            "you": "você / vocês",
            "hi": "oi",
            "we": "nós / a gente",
            "have": "têm / ter",
            "reservation": "reserva",
            "miller": "Miller (sobrenome)",
            "of": "de",
            "course": "curso (of course = claro)",
            "mr": "Sr. (senhor)",
            "did": "(auxiliar do passado, sem tradução)",
            "trip": "viagem",
            "long": "longo(a) / comprida",
            "but": "mas",
            "beautiful": "lindo(a)",
            "what": "o que / qual",
            "view": "vista",
            "thank": "agradecer (thank you = obrigado)",
            "i'll": "eu vou",
            "get": "pegar / conseguir / chegar",
            "checked": "revistadas / verificadas",
            "right": "direita / certo",
            "away": "de distância (an hour away = a uma hora)",
            "smile": "sorrir / sorriem",
            "make": "fazer",
            "eye": "olho (London Eye = roda-gigante)",
            "contact": "contate / entre em contato",
            "speak": "falam / falar",
            "first": "primeiro(a)",
            "is": "é / está",
            "most": "a maioria (de)",
            "important": "importante",
            "moment": "momento",
            "for": "para / por",
            "guest": "hóspede / cliente",
            "walks in": "entra",
            "their suitcases": "as malas deles",
            "how can i help you": "como posso ajudar",
            "we have a reservation": "temos uma reserva",
            "did you have a good trip": "fizeram boa viagem",
            "what a view": "que vista",
            "i'll get you checked in": "vou fazer o check-in de vocês",
            "right away": "agora mesmo",
            "make eye contact": "olhe nos olhos",
            "speak first": "fale primeiro"
          }
        },
        {
          "title": "Sir and Ma'am",
          "imageDescription": "Um quadro com formas de tratamento: 'Sir' (homem), 'Ma'am' (mulher), 'Mr. + sobrenome', 'Mrs. / Ms. + sobrenome'; Lara anotando",
          "image": BZA1.Hsp01P4,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Hsp01P4.mp3"),
          "audioDurationMs": 36400,
          "blocks": [
            {
              "kind": "ad",
              "badge": "FORMS OF ADDRESS",
              "title": "BE POLITE",
              "text": "Sir: for_a_man. Yes, sir. Thank you, sir.\nMa'am: for a woman, very_common_in_the_US. Yes, ma'am.\nMr. Miller: Mr. + last name\nMrs. Miller: a_married_woman\nMs. Miller: any_woman, when_you're_not_sure\nUse the guest's name. People_love_to_hear_it."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lara",
                  "text": "In Portuguese, I say senhor and senhora. So in English it's sir and ma'am?"
                },
                {
                  "who": "Helen",
                  "text": "Yes. And when you know the name, use it: Welcome, Mr. Miller. It makes the guest feel_special."
                }
              ]
            }
          ],
          "glossary": {
            "for a man": "para um homem",
            "very common in the us": "muito comum nos EUA",
            "a married woman": "uma mulher casada",
            "any woman": "qualquer mulher",
            "when you're not sure": "quando você não tem certeza",
            "people love to hear it": "as pessoas adoram ouvir",
            "feel special": "se sentir especial"
          },
          "dictionary": {
            "be": "ser / estar (be careful = tome cuidado)",
            "polite": "educado(a)",
            "sir": "senhor",
            "for": "para / por",
            "a": "um / uma",
            "man": "homem / moço",
            "yes": "sim",
            "thank": "agradecer (thank you = obrigado)",
            "you": "você / vocês",
            "ma'am": "senhora",
            "woman": "mulher / moça",
            "very": "muito",
            "common": "comuns",
            "in": "em / no / na",
            "the": "o / a / os / as",
            "US": "EUA (Estados Unidos)",
            "mr": "Sr. (senhor)",
            "miller": "Miller (sobrenome)",
            "last": "último(a)",
            "name": "nome",
            "mrs": "Sra. (senhora casada)",
            "married": "casada",
            "ms": "ms (milissegundos)",
            "any": "qualquer",
            "when": "quando",
            "you're": "você é / você está",
            "not": "não",
            "sure": "claro",
            "use": "usar",
            "guest's": "do hóspede",
            "people": "pessoas",
            "love": "amar · na Inglaterra, também: querido(a) (jeito de chamar alguém)",
            "to": "para / a",
            "hear": "ouvem / ouvir",
            "it": "isso / ele / ela",
            "portuguese": "português",
            "i": "eu",
            "say": "dizer / diga",
            "senhor": "\"senhor\" (em português)",
            "and": "e",
            "senhora": "\"senhora\" (em português)",
            "so": "então / tão",
            "english": "inglês",
            "it's": "é / está",
            "know": "saber / sabe",
            "welcome": "bem-vindo(s)",
            "makes": "deixa / torna",
            "guest": "hóspede / cliente",
            "feel": "sentir",
            "special": "especial",
            "for a man": "para um homem",
            "very common in the us": "muito comum nos EUA",
            "a married woman": "uma mulher casada",
            "any woman": "qualquer mulher",
            "when you're not sure": "quando você não tem certeza",
            "people love to hear it": "as pessoas adoram ouvir",
            "feel special": "se sentir especial"
          }
        },
        {
          "title": "One moment, please",
          "imageDescription": "Recepção lotada: Lara ao telefone e uma fila de três hóspedes esperando; ela faz um sinal gentil de 'um minuto' com a mão",
          "image": BZA1.Hsp01P5,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Hsp01P5.mp3"),
          "audioDurationMs": 21920,
          "blocks": [
            {
              "kind": "p",
              "text": "The front desk is_busy. Lara is on_the_phone, and a_new_guest arrives."
            },
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Lara",
                  "text": "Good evening! I'll_be_with_you in_just_a_moment."
                },
                {
                  "who": "Guest",
                  "text": "No problem."
                },
                {
                  "who": "Lara",
                  "text": "Thank_you_for_waiting, sir. How can I help you?"
                }
              ]
            },
            {
              "kind": "ad",
              "badge": "WHEN YOU'RE BUSY",
              "title": "USEFUL PHRASES",
              "text": "I'll_be_with_you in_just_a_moment.\nOne moment, please.\nThank_you_for_waiting.\nSorry_to_keep_you_waiting.\nI'll_be_right_with_you."
            }
          ],
          "glossary": {
            "is busy": "está movimentada",
            "on the phone": "ao telefone",
            "a new guest": "um novo hóspede",
            "i'll be with you": "já vou te atender",
            "in just a moment": "em só um momento",
            "thank you for waiting": "obrigada por esperar",
            "sorry to keep you waiting": "desculpe a demora",
            "i'll be right with you": "já te atendo"
          },
          "dictionary": {
            "the": "o / a / os / as",
            "front": "frente (in front of = em frente a)",
            "desk": "balcão (front desk = recepção)",
            "is": "é / está",
            "busy": "movimentado(a)",
            "lara": "Lara",
            "on": "em / no / na",
            "phone": "celular / telefone",
            "and": "e",
            "a": "um / uma",
            "new": "novo(a)",
            "guest": "hóspede / cliente",
            "arrives": "chega",
            "good": "bom / boa",
            "evening": "noite (começo da noite)",
            "i'll": "eu vou",
            "be": "ser / estar (be careful = tome cuidado)",
            "with": "com",
            "you": "você / vocês",
            "in": "em / no / na",
            "just": "só / apenas",
            "moment": "momento",
            "no": "não / nenhum",
            "problem": "problema",
            "thank": "agradecer (thank you = obrigado)",
            "for": "para / por",
            "waiting": "esperando",
            "sir": "senhor",
            "how": "como",
            "can": "pode / podemos / consegue",
            "i": "eu",
            "help": "ajuda",
            "useful": "útil",
            "phrases": "frases",
            "one": "um / uma",
            "please": "por favor",
            "sorry": "desculpe / foi mal",
            "to": "para / a",
            "keep": "continue / manter",
            "right": "direita / certo",
            "is busy": "está movimentada",
            "on the phone": "ao telefone",
            "a new guest": "um novo hóspede",
            "i'll be with you": "já vou te atender",
            "in just a moment": "em só um momento",
            "thank you for waiting": "obrigada por esperar",
            "sorry to keep you waiting": "desculpe a demora",
            "i'll be right with you": "já te atendo"
          }
        },
        {
          "title": "First day of practice",
          "imageDescription": "Fim do expediente; Lara e Helen sorrindo no saguão vazio; um papel colado no computador da Lara com 'Good evening! Welcome to the Maré Alta!'",
          "image": BZA1.Hsp01P6,
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Hsp01P6.mp3"),
          "audioDurationMs": 20960,
          "blocks": [
            {
              "kind": "dialogue",
              "lines": [
                {
                  "who": "Helen",
                  "text": "How_did_it_go_today?"
                },
                {
                  "who": "Lara",
                  "text": "Better! I_welcomed_twelve_guests in English. One_lady said my English was_lovely!"
                },
                {
                  "who": "Helen",
                  "text": "See? Guests don't need perfect_grammar. They need a smile and a_clear_welcome."
                }
              ]
            },
            {
              "kind": "p",
              "text": "That night, Lara writes her welcome on a card: Good evening, and welcome to the Maré Alta Hotel! How can I help you?"
            }
          ],
          "glossary": {
            "how did it go today": "como foi hoje",
            "i welcomed twelve guests": "recebi doze hóspedes",
            "one lady": "uma senhora",
            "was lovely": "era encantador",
            "perfect grammar": "gramática perfeita",
            "a clear welcome": "uma recepção clara"
          },
          "dictionary": {
            "how": "como",
            "did": "(auxiliar do passado, sem tradução)",
            "it": "isso / ele / ela",
            "go": "ir / vão",
            "today": "hoje",
            "better": "melhor",
            "i": "eu",
            "welcomed": "recebi",
            "twelve": "doze",
            "guests": "hóspedes",
            "in": "em / no / na",
            "english": "inglês",
            "one": "um / uma",
            "lady": "senhora",
            "said": "falei / disse",
            "my": "meu / minha",
            "was": "era / foi",
            "lovely": "ótimo / que bom / lindo",
            "see": "ver",
            "don't": "não",
            "need": "precisam / precisar",
            "perfect": "perfeito",
            "grammar": "gramática",
            "they": "eles / elas",
            "a": "um / uma",
            "smile": "sorrir / sorriem",
            "and": "e",
            "clear": "livre / afastado (stand clear = afaste-se)",
            "welcome": "bem-vindo(s)",
            "that": "isso / aquilo / que",
            "night": "noite",
            "lara": "Lara",
            "writes": "escreve",
            "her": "dela / ela",
            "on": "em / no / na",
            "card": "cartão",
            "good": "bom / boa",
            "evening": "noite (começo da noite)",
            "to": "para / a",
            "the": "o / a / os / as",
            "maré": "Maré (Maré Alta, nome do hotel)",
            "alta": "Alta (Maré Alta, nome do hotel)",
            "hotel": "hotel",
            "can": "pode / podemos / consegue",
            "help": "ajuda",
            "you": "você / vocês",
            "how did it go today": "como foi hoje",
            "i welcomed twelve guests": "recebi doze hóspedes",
            "one lady": "uma senhora",
            "was lovely": "era encantador",
            "perfect grammar": "gramática perfeita",
            "a clear welcome": "uma recepção clara"
          }
        }
      ],
      "questions": [
        {
          "id": "HSP01-E01",
          "part": 0,
          "type": "choice",
          "before": "Lara works at the front ",
          "after": " of the Maré Alta Hotel.",
          "options": [
            "door",
            "desk",
            "deck"
          ],
          "correctAnswer": "desk",
          "hint": "A recepção.",
          "explanation": "Isso! **Front desk**.",
          "correction": "É **desk**."
        },
        {
          "id": "HSP01-E02",
          "part": 0,
          "type": "listen",
          "say": "I get so nervous, Helen. I forget everything!",
          "options": [
            "I get so nervous, Helen. I forget everything!",
            "I get so nervous, Helen. I forgot everything!",
            "I get so nervous, Helen. I forget anything!"
          ],
          "correctAnswer": "I get so nervous, Helen. I forget everything!",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Hsp01L1.mp3"),
          "hint": "O desabafo da Lara.",
          "explanation": "Isso! Fico muito nervosa.",
          "correction": "Você ouviu: **I get so nervous, Helen. I forget everything!**"
        },
        {
          "id": "HSP01-E03",
          "part": 1,
          "type": "choice",
          "before": "A guest arrives at 10 p.m. Lara says: Good ",
          "after": "!",
          "options": [
            "night",
            "evening",
            "afternoon"
          ],
          "correctAnswer": "evening",
          "hint": "Chegada à noite.",
          "explanation": "Certo! **Good evening**. Good night é só para despedida.",
          "correction": "É **evening**: good night só para se despedir."
        },
        {
          "id": "HSP01-E04",
          "part": 1,
          "type": "type",
          "before": "Good night, have a nice ",
          "after": ".",
          "answer": "rest",
          "hint": "Bom descanso = have a nice ___.",
          "explanation": "Isso! **Have a nice rest**.",
          "correction": "A resposta é **rest**."
        },
        {
          "id": "HSP01-E05",
          "part": 2,
          "type": "build",
          "prompt": "Boa tarde, e bem-vindos ao Hotel Maré Alta!",
          "answer": [
            "Good",
            "afternoon",
            "and",
            "welcome",
            "to",
            "the",
            "Maré",
            "Alta",
            "Hotel"
          ],
          "bank": [
            "welcomes",
            "afternoon",
            "Maré",
            "welcome",
            "in",
            "the",
            "Hotel",
            "Alta",
            "and",
            "to",
            "Good"
          ],
          "hint": "A recepção perfeita.",
          "explanation": "Muito bem! **Good afternoon, and welcome to the Maré Alta Hotel!**",
          "correction": "A frase certa é **Good afternoon, and welcome to the Maré Alta Hotel!**"
        },
        {
          "id": "HSP01-E06",
          "part": 2,
          "type": "listen",
          "say": "Did you have a good trip?",
          "options": [
            "Did you have a good time?",
            "Did you have a good trip?",
            "Do you have a good trip?"
          ],
          "correctAnswer": "Did you have a good trip?",
          "kicker": "LISTEN AND CHOOSE",
          "title": "What do you hear?",
          "subtitle": "Tap the speaker, then choose the sentence.",
          "audioSource": require("../../../../../mp3/BZ/A0-A1/Hsp01L2.mp3"),
          "hint": "A pergunta simpática da Lara.",
          "explanation": "Isso! Fizeram boa viagem?",
          "correction": "Você ouviu: **Did you have a good trip?**"
        },
        {
          "id": "HSP01-E07",
          "part": 3,
          "type": "choice",
          "before": "Ma'am is for a ",
          "after": ".",
          "options": [
            "man",
            "child",
            "woman"
          ],
          "correctAnswer": "woman",
          "hint": "Senhora.",
          "explanation": "Isso! **Ma'am** = senhora.",
          "correction": "É **woman**."
        },
        {
          "id": "HSP01-E08",
          "part": 3,
          "type": "choice",
          "before": "Use the guest's name. People love to ",
          "after": " it.",
          "options": [
            "hear",
            "here",
            "have"
          ],
          "correctAnswer": "hear",
          "hint": "Ouvir.",
          "explanation": "Certo! **Love to hear it**.",
          "correction": "É **hear**."
        },
        {
          "id": "HSP01-E09",
          "part": 4,
          "type": "build",
          "prompt": "Já vou te atender em só um momento.",
          "answer": [
            "I'll",
            "be",
            "with",
            "you",
            "in",
            "just",
            "a",
            "moment"
          ],
          "bank": [
            "I'll",
            "you",
            "in",
            "a",
            "be",
            "moment",
            "with",
            "with",
            "just",
            "just"
          ],
          "hint": "Quando você está ocupada.",
          "explanation": "Muito bem! **I'll be with you in just a moment.**",
          "correction": "A frase certa é **I'll be with you in just a moment.**"
        },
        {
          "id": "HSP01-E10",
          "part": 4,
          "type": "choice",
          "before": "Thank you for ",
          "after": ", sir.",
          "options": [
            "wait",
            "waiting",
            "waited"
          ],
          "correctAnswer": "waiting",
          "hint": "Obrigada por esperar.",
          "explanation": "Isso! **Thank you for waiting**.",
          "correction": "É **waiting**."
        },
        {
          "id": "HSP01-E11",
          "part": 5,
          "type": "type",
          "before": "Guests don't need perfect ",
          "after": ".",
          "answer": "grammar",
          "hint": "Gramática = ___.",
          "explanation": "Certo! **Perfect grammar**.",
          "correction": "A resposta é **grammar**."
        },
        {
          "id": "HSP01-E12",
          "part": 5,
          "review": true,
          "type": "match",
          "pairs": [
            [
              "front desk",
              "recepção"
            ],
            [
              "guest",
              "hóspede"
            ],
            [
              "right away",
              "agora mesmo"
            ],
            [
              "sorry to keep you waiting",
              "desculpe a demora"
            ]
          ],
          "rightOrder": [
            2,
            0,
            3,
            1
          ],
          "hint": "Revisão da aula.",
          "explanation": "Perfeito! Você já recebe hóspedes em inglês.",
          "correction": "front desk = **recepção** · guest = **hóspede** · right away = **agora mesmo** · sorry to keep you waiting = **desculpe a demora**"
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
  // Volta para as aulas do Modulo 1 de At Your Service.
  nextRouteName: "AtYourServiceClasses",
  nextRouteParams: { topicNum: "01" },
  screenName: "BusinessA0A1LessonScreen",
});
