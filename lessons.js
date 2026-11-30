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
      "intro": "",
      "items": [
        {
          "id": "p1",
          "fr": "Bonjour !",
          "en": "Hello! / Good morning!",
          "say": ""
        },
        {
          "id": "p2",
          "fr": "Je m'appelle Eliza.",
          "en": "My name is Eliza.",
          "say": "",
          "note": ""
        },
        {
          "id": "p3",
          "fr": "Comment tu t'appelles ?",
          "en": "What's your name?",
          "say": "",
          "note": "Informal (tu), for friends."
        },
        {
          "id": "p5",
          "fr": "J'ai vingt-cinq ans.",
          "en": "I am 25 years old.",
          "say": "",
          "note": ""
        },
        {
          "id": "p11",
          "fr": "Comment ça va ?",
          "en": "How are you?",
          "say": ""
        },
        {
          "id": "p12",
          "fr": "Ça va, et toi ?",
          "en": "I'm fine, and you?",
          "say": ""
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
          "say": "",
          "note": "Becomes une before a feminine word: une pomme."
        },
        {
          "id": "n2",
          "fr": "deux",
          "en": "2 · two",
          "say": ""
        },
        {
          "id": "n3",
          "fr": "trois",
          "en": "3 · three",
          "say": ""
        },
        {
          "id": "n4",
          "fr": "quatre",
          "en": "4 · four",
          "say": ""
        },
        {
          "id": "n5",
          "fr": "cinq",
          "en": "5 · five",
          "say": ""
        },
        {
          "id": "n6",
          "fr": "six",
          "en": "6 · six",
          "say": ""
        },
        {
          "id": "n7",
          "fr": "sept",
          "en": "7 · seven",
          "say": "",
          "note": "The p is silent."
        },
        {
          "id": "n8",
          "fr": "huit",
          "en": "8 · eight",
          "say": ""
        },
        {
          "id": "n9",
          "fr": "neuf",
          "en": "9 · nine",
          "say": ""
        },
        {
          "id": "n10",
          "fr": "dix",
          "en": "10 · ten",
          "say": ""
        }
      ]
    },
    {
      "id": "politesse",
      "title": "La politesse",
      "en": "Being polite",
      "intro": "\"Tu\" is for friends, \"vous\" is for strangers and older people.",
      "items": [
        {
          "id": "o1",
          "fr": "Coucou !",
          "en": "Hi! (informal)",
          "say": "",
          "note": "Only with friends."
        },
        {
          "id": "o3",
          "fr": "Merci.",
          "en": "Thank you.",
          "say": ""
        },
        {
          "id": "o6",
          "fr": "S'il te plaît.",
          "en": "Please (to a friend).",
          "say": "",
          "note": "Informal (tu)."
        },
        {
          "id": "o7",
          "fr": "S'il vous plaît.",
          "en": "Please (polite).",
          "say": "",
          "note": "Polite (vous): in shops, with strangers."
        },
        {
          "id": "o11",
          "fr": "Au revoir !",
          "en": "Goodbye!",
          "say": ""
        }
      ]
    }
  ]
};
