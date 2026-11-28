/*
  ============================================================
  TES LEÇONS — c'est le seul fichier à modifier chaque semaine.
  ============================================================
  Pour chaque phrase :
    id    : un identifiant unique (ne jamais en mettre deux pareils)
    fr    : la phrase en français
    en    : la traduction en anglais
    say   : (optionnel) la prononciation pour une anglophone
    note  : (optionnel) une petite astuce
    audio : (optionnel) le chemin vers ton vocal, ex. "audio/bonjour.m4a"
            -> sans audio, c'est la voix de l'ordinateur qui lit la phrase.

  Pour ajouter une leçon : copie un bloc { id: ..., title: ..., items: [...] },
  colle-le à la fin de la liste et change le contenu. N'oublie pas les virgules !
*/
window.LESSONS = {
  "lessons": [
    {
      "id": "presenter",
      "title": "Se présenter",
      "en": "Introducing yourself",
      "intro": "Say hello, your name, your age and where you come from.",
      "items": [
        {
          "id": "p1",
          "fr": "Bonjour !",
          "en": "Hello! / Good morning!",
          "say": "bon-ZHOOR"
        },
        {
          "id": "p2",
          "fr": "Je m'appelle Amina.",
          "en": "My name is Amina.",
          "say": "zhuh ma-PELL a-mee-NA",
          "note": "Replace Amina with your own name."
        },
        {
          "id": "p3",
          "fr": "Comment tu t'appelles ?",
          "en": "What's your name?",
          "say": "ko-MAHN tew ta-PELL",
          "note": "Informal (tu), for friends."
        },
        {
          "id": "p4",
          "fr": "Enchantée !",
          "en": "Nice to meet you!",
          "say": "ahn-shahn-TAY",
          "note": "A woman writes enchantée, a man writes enchanté. Same sound."
        },
        {
          "id": "p5",
          "fr": "J'ai vingt-cinq ans.",
          "en": "I am 25 years old.",
          "say": "zhay vant-SANK ahn",
          "note": "In French you \"have\" an age: j'ai = I have."
        },
        {
          "id": "p6",
          "fr": "Je viens de Tanzanie.",
          "en": "I come from Tanzania.",
          "say": "zhuh vyan duh tahn-za-NEE"
        },
        {
          "id": "p7",
          "fr": "Je suis tanzanienne.",
          "en": "I am Tanzanian.",
          "say": "zhuh swee tahn-za-NYEN",
          "note": "Woman: tanzanienne. Man: tanzanien."
        },
        {
          "id": "p8",
          "fr": "J'habite à Dar es Salaam.",
          "en": "I live in Dar es Salaam.",
          "say": "zha-BEET a dar-es-sa-LAM"
        },
        {
          "id": "p9",
          "fr": "Je parle anglais et swahili.",
          "en": "I speak English and Swahili.",
          "say": "zhuh parl ahn-GLAY ay swa-ee-LEE"
        },
        {
          "id": "p10",
          "fr": "J'apprends le français.",
          "en": "I am learning French.",
          "say": "zha-PRAHN luh frahn-SAY"
        },
        {
          "id": "p11",
          "fr": "Comment ça va ?",
          "en": "How are you?",
          "say": "ko-MAHN sa VA"
        },
        {
          "id": "p12",
          "fr": "Ça va bien, et toi ?",
          "en": "I'm fine, and you?",
          "say": "sa va BYAN, ay TWA"
        }
      ]
    },
    {
      "id": "nombres",
      "title": "Les nombres de 1 à 10",
      "en": "Numbers 1 to 10",
      "intro": "Count from one to ten. Useful for ages, prices and phone numbers.",
      "items": [
        {
          "id": "n1",
          "fr": "un",
          "en": "1 · one",
          "say": "uhn",
          "note": "Becomes une before a feminine word: une pomme."
        },
        {
          "id": "n2",
          "fr": "deux",
          "en": "2 · two",
          "say": "duh"
        },
        {
          "id": "n3",
          "fr": "trois",
          "en": "3 · three",
          "say": "trwa"
        },
        {
          "id": "n4",
          "fr": "quatre",
          "en": "4 · four",
          "say": "KA-truh"
        },
        {
          "id": "n5",
          "fr": "cinq",
          "en": "5 · five",
          "say": "sank"
        },
        {
          "id": "n6",
          "fr": "six",
          "en": "6 · six",
          "say": "seess"
        },
        {
          "id": "n7",
          "fr": "sept",
          "en": "7 · seven",
          "say": "set",
          "note": "The p is silent."
        },
        {
          "id": "n8",
          "fr": "huit",
          "en": "8 · eight",
          "say": "weet"
        },
        {
          "id": "n9",
          "fr": "neuf",
          "en": "9 · nine",
          "say": "nuhf"
        },
        {
          "id": "n10",
          "fr": "dix",
          "en": "10 · ten",
          "say": "deess"
        }
      ]
    },
    {
      "id": "politesse",
      "title": "La politesse",
      "en": "Being polite",
      "intro": "Greetings, thank you, please and goodbye. Tu is for friends, vous is for strangers and older people.",
      "items": [
        {
          "id": "o1",
          "fr": "Salut !",
          "en": "Hi! / Bye! (informal)",
          "say": "sa-LEW",
          "note": "Only with friends."
        },
        {
          "id": "o2",
          "fr": "Bonsoir !",
          "en": "Good evening!",
          "say": "bon-SWAR"
        },
        {
          "id": "o3",
          "fr": "Merci.",
          "en": "Thank you.",
          "say": "mair-SEE"
        },
        {
          "id": "o4",
          "fr": "Merci beaucoup !",
          "en": "Thank you very much!",
          "say": "mair-SEE bo-KOO"
        },
        {
          "id": "o5",
          "fr": "De rien.",
          "en": "You're welcome.",
          "say": "duh RYAN"
        },
        {
          "id": "o6",
          "fr": "S'il te plaît.",
          "en": "Please (to a friend).",
          "say": "seel tuh PLAY",
          "note": "Informal (tu)."
        },
        {
          "id": "o7",
          "fr": "S'il vous plaît.",
          "en": "Please (polite).",
          "say": "seel voo PLAY",
          "note": "Polite (vous): in shops, with strangers."
        },
        {
          "id": "o8",
          "fr": "Excusez-moi.",
          "en": "Excuse me.",
          "say": "ex-kew-zay MWA"
        },
        {
          "id": "o9",
          "fr": "Pardon !",
          "en": "Sorry! / Pardon!",
          "say": "par-DON"
        },
        {
          "id": "o10",
          "fr": "Oui / Non",
          "en": "Yes / No",
          "say": "wee / non"
        },
        {
          "id": "o11",
          "fr": "Au revoir !",
          "en": "Goodbye!",
          "say": "o ruh-VWAR"
        },
        {
          "id": "o12",
          "fr": "À bientôt !",
          "en": "See you soon!",
          "say": "a byan-TOH"
        },
        {
          "id": "o13",
          "fr": "Bonne journée !",
          "en": "Have a nice day!",
          "say": "bon zhoor-NAY"
        },
        {
          "id": "o14",
          "fr": "Bonne nuit !",
          "en": "Good night!",
          "say": "bon NWEE"
        }
      ]
    }
  ]
};
