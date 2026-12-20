window.EPISODE = {
  "title": "Tent",
  "season": "winter",
  "time": "dusk",
  "weather": "snow",
  "base": "empty",
  "captionStyle": "word",
  "cast": {  },
  "world": [
    {
      "type": "ground",
      "at": [0, 0],
      "size": [300, 300],
      "kind": "grass",
      "color": "#f4f8ff"
    },
    {
      "type": "tree",
      "at": [-30, -14],
      "h": 26
    },
    {
      "type": "tree",
      "at": [34, -10],
      "h": 24
    },
    {
      "type": "tree",
      "at": [-48, -30],
      "h": 28
    },
    {
      "type": "house",
      "at": [0, -34],
      "w": 30,
      "d": 16,
      "h": 14
    },
    {
      "type": "shack",
      "at": [-6, -4],
      "w": 18,
      "d": 14,
      "h": 9,
      "color": "#d9381e"
    }
  ],
  "scenes": [
    {
      "text": "My dog took the whole tent!",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-14, 10],
          "rot": 0,
          "anim": "shiver",
          "face": "sad"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [-4, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "y": 0.4
        }
      ],
      "transition": "whip"
    },
    {
      "text": "I squeezed inside.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-14, 10],
          "rot": 0,
          "anim": "walk",
          "face": "nervous",
          "to": [-6, 6]
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [-4, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "y": 0.4
        }
      ]
    },
    {
      "text": "The tent stretched and popped back.",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-6, 6],
          "rot": 0,
          "anim": "fallDown",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [-4, 2],
          "scale": 2.86,
          "anim": "idle",
          "color": "#b06a3b",
          "y": 0.4
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "So I built my own tent from a sheet.",
      "cam": { "target": "hero", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [12, 8],
          "rot": 0,
          "anim": "idle",
          "face": "determined",
          "hold": "note"
        }
      ],
      "props": [
        {
          "type": "note",
          "at": [14, 8],
          "y": 3
        }
      ]
    },
    {
      "text": "Tank stole the sheet.",
      "cam": { "target": "prop:0", "shot": "low", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [12, 8],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [-2, 8],
          "scale": 2.45,
          "anim": "walk",
          "color": "#b06a3b",
          "to": [8, 8]
        }
      ]
    },
    {
      "text": "Then a gust of wind blew everything away.",
      "cam": { "target": "hero", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [10, 8],
          "rot": 0,
          "anim": "panic",
          "face": "scared"
        }
      ],
      "props": [
        {
          "type": "note",
          "at": [12, 8],
          "to": [-30, 14],
          "y": 3,
          "anim": "arc"
        }
      ],
      "fx": [
        "rumble"
      ]
    },
    {
      "text": "I sat in the snow, shivering.",
      "cam": { "target": "hero", "shot": "close", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [8, 8],
          "rot": 0,
          "anim": "shiver",
          "face": "sad",
          "y": 0.2
        }
      ],
      "props": []
    },
    {
      "text": "Tank lifted the tent flap.",
      "cam": { "target": "prop:0", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [8, 8],
          "rot": 0,
          "anim": "shiver",
          "face": "sad"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [0, 6],
          "scale": 2.58,
          "anim": "hop",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "He pulled me inside.",
      "cam": { "target": "prop:0", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [4, 6],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [0, 6],
          "scale": 2.58,
          "anim": "hop",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "And zipped it shut.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [],
      "props": [
        {
          "type": "dog",
          "at": [0, 4],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "We shared one blanket.",
      "cam": { "target": "prop:0", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 4],
          "rot": 0,
          "anim": "lie",
          "face": "happy"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [2, 4],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ],
      "hold": 1.5
    }
  ],
  "audioOffset": 0,
  "audio": "voice.mp3",
  "words": [
    {"w": "My", "s": 0.04, "e": 0.221},
    {"w": "dog", "s": 0.221, "e": 0.402},
    {"w": "took", "s": 0.402, "e": 0.583},
    {"w": "the", "s": 0.583, "e": 0.764},
    {"w": "whole", "s": 0.764, "e": 1.079},
    {"w": "tent!", "s": 1.079, "e": 1.26},
    {"w": "I", "s": 2.45, "e": 2.682},
    {"w": "squeezed", "s": 2.682, "e": 3.086},
    {"w": "inside.", "s": 3.086, "e": 3.49},
    {"w": "The", "s": 3.87, "e": 4.085},
    {"w": "tent", "s": 4.085, "e": 4.3},
    {"w": "stretched", "s": 4.3, "e": 4.675},
    {"w": "and", "s": 4.675, "e": 4.89},
    {"w": "popped", "s": 4.89, "e": 5.265},
    {"w": "back.", "s": 5.265, "e": 5.48},
    {"w": "So", "s": 6.06, "e": 6.28},
    {"w": "I", "s": 6.28, "e": 6.5},
    {"w": "built", "s": 6.5, "e": 6.72},
    {"w": "my", "s": 6.72, "e": 6.94},
    {"w": "own", "s": 6.94, "e": 7.16},
    {"w": "tent", "s": 7.16, "e": 7.38},
    {"w": "from", "s": 7.38, "e": 7.6},
    {"w": "a", "s": 7.6, "e": 7.82},
    {"w": "sheet.", "s": 7.82, "e": 8.04},
    {"w": "Tank", "s": 8.83, "e": 9.056},
    {"w": "stole", "s": 9.056, "e": 9.449},
    {"w": "the", "s": 9.449, "e": 9.674},
    {"w": "sheet.", "s": 9.674, "e": 9.9},
    {"w": "Then", "s": 10.53, "e": 10.722},
    {"w": "a", "s": 10.722, "e": 10.913},
    {"w": "gust", "s": 10.913, "e": 11.105},
    {"w": "of", "s": 11.105, "e": 11.296},
    {"w": "wind", "s": 11.296, "e": 11.488},
    {"w": "blew", "s": 11.488, "e": 11.679},
    {"w": "everything", "s": 11.679, "e": 12.297},
    {"w": "away.", "s": 12.297, "e": 12.63},
    {"w": "I", "s": 13.35, "e": 13.559},
    {"w": "sat", "s": 13.559, "e": 13.767},
    {"w": "in", "s": 13.767, "e": 13.976},
    {"w": "the", "s": 13.976, "e": 14.184},
    {"w": "snow,", "s": 14.184, "e": 14.393},
    {"w": "shivering.", "s": 14.393, "e": 14.91},
    {"w": "Tank", "s": 16.11, "e": 16.34},
    {"w": "lifted", "s": 16.34, "e": 16.74},
    {"w": "the", "s": 16.74, "e": 16.97},
    {"w": "tent", "s": 16.97, "e": 17.2},
    {"w": "flap.", "s": 17.2, "e": 17.43},
    {"w": "He", "s": 17.87, "e": 18.049},
    {"w": "pulled", "s": 18.049, "e": 18.36},
    {"w": "me", "s": 18.36, "e": 18.539},
    {"w": "inside.", "s": 18.539, "e": 18.85},
    {"w": "And", "s": 19.26, "e": 19.441},
    {"w": "zipped", "s": 19.441, "e": 19.757},
    {"w": "it", "s": 19.757, "e": 19.939},
    {"w": "shut.", "s": 19.939, "e": 20.12},
    {"w": "We", "s": 21.16, "e": 21.381},
    {"w": "shared", "s": 21.381, "e": 21.765},
    {"w": "one", "s": 21.765, "e": 21.986},
    {"w": "blanket.", "s": 21.986, "e": 22.37}
  ]
};
