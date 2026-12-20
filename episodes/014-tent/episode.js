window.EPISODE = {
  "title": "Tent",
  "season": "winter",
  "time": "dusk",
  "weather": "snow",
  "base": "empty",
  "captionStyle": "word",
  "cast": {
    "baker": {
      "name": "Baker",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#f4f1ea", "pattern": "plain", "style": "tee", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#8d6e63", "shoe": "#222222" },
      "hair": { "style": "buzz", "color": "#6d4c41" },
      "hat": { "style": "none" },
      "face": { "eyes": "dots" }
    },
    "kid": {
      "name": "Kid",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#29b6f6", "pattern": "plain", "style": "tee", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#455a64", "shoe": "#222222" },
      "hair": { "style": "messy", "color": "#3e2723" },
      "hat": { "style": "none" },
      "face": { "eyes": "dots" }
    },
    "grandma": {
      "name": "Grandma",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#ab47bc", "pattern": "plain", "style": "tee", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#5d4037", "shoe": "#222222" },
      "hair": { "style": "bun", "color": "#e0e0e0" },
      "hat": { "style": "none" },
      "face": { "eyes": "glasses" }
    },
    "mailman": {
      "name": "Mailman",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#3f51b5", "pattern": "plain", "style": "jacket", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#263238", "shoe": "#222222" },
      "hair": { "style": "buzz", "color": "#212121" },
      "hat": { "style": "none" },
      "face": { "eyes": "dots" }
    }
  },
  "world": [
    {
      "type": "ground",
      "at": [0, 0],
      "size": [400, 400],
      "kind": "grass",
      "color": "#f4f8ff"
    },
    {
      "type": "ground",
      "at": [0, -20],
      "size": [220, 10],
      "kind": "asphalt",
      "layer": 2
    },
    {
      "type": "ground",
      "at": [0, -28],
      "size": [220, 6],
      "kind": "concrete",
      "layer": 2
    },
    {
      "type": "ground",
      "at": [0, 16],
      "size": [60, 6],
      "kind": "concrete",
      "layer": 2
    },
    {
      "type": "shop",
      "at": [-40, -40],
      "w": 16,
      "d": 10,
      "h": 13,
      "brick": true,
      "sign": "BAKERY",
      "signColor": "#7a2e2e",
      "awning": "#d94b4b"
    },
    {
      "type": "shop",
      "at": [-20, -40],
      "w": 14,
      "d": 10,
      "h": 12,
      "color": "#f3d9a8",
      "sign": "TOYS",
      "signColor": "#2b5fae",
      "awning": "#3f8fea"
    },
    {
      "type": "clocktower",
      "at": [2, -46],
      "w": 11,
      "h": 32,
      "time": "4:20"
    },
    {
      "type": "shop",
      "at": [22, -40],
      "w": 14,
      "d": 10,
      "h": 12,
      "color": "#cfe6d6",
      "sign": "BOOKS",
      "signColor": "#2f6b45",
      "awning": "#4fae4a"
    },
    {
      "type": "shop",
      "at": [42, -40],
      "w": 16,
      "d": 10,
      "h": 13,
      "brick": true,
      "sign": "CAFE",
      "signColor": "#3a2a20",
      "awning": "#e8a33a"
    },
    {
      "type": "house",
      "at": [-62, -36],
      "w": 14,
      "d": 10,
      "h": 7
    },
    {
      "type": "house",
      "at": [64, -36],
      "w": 14,
      "d": 10,
      "h": 7
    },
    {
      "type": "building",
      "at": [-30, -80],
      "w": 26,
      "d": 16,
      "h": 26
    },
    {
      "type": "building",
      "at": [34, -84],
      "w": 24,
      "d": 16,
      "h": 30
    },
    {
      "type": "streetlight",
      "at": [-30, -26]
    },
    {
      "type": "streetlight",
      "at": [-10, -26]
    },
    {
      "type": "streetlight",
      "at": [12, -26]
    },
    {
      "type": "streetlight",
      "at": [32, -26]
    },
    {
      "type": "tree",
      "at": [-34, -6],
      "scale": 3.2,
      "color": "#e9f1fb"
    },
    {
      "type": "tree",
      "at": [36, -4],
      "scale": 3.0,
      "color": "#e9f1fb"
    },
    {
      "type": "tree",
      "at": [-52, 8],
      "scale": 3.4,
      "color": "#e9f1fb"
    },
    {
      "type": "tree",
      "at": [54, 10],
      "scale": 3.2,
      "color": "#e9f1fb"
    },
    {
      "type": "bush",
      "at": [-22, 12],
      "scale": 1.5
    },
    {
      "type": "bush",
      "at": [24, 12],
      "scale": 1.5
    },
    {
      "type": "bush",
      "at": [-40, 18],
      "scale": 1.7
    },
    {
      "type": "fence",
      "at": [-30, 20],
      "length": 24
    },
    {
      "type": "fence",
      "at": [30, 20],
      "length": 24
    },
    {
      "type": "cloud",
      "at": [-40, -120],
      "y": 46,
      "scale": 7
    },
    {
      "type": "cloud",
      "at": [30, -130],
      "y": 54,
      "scale": 9
    },
    {
      "type": "cloud",
      "at": [80, -110],
      "y": 40,
      "scale": 6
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
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "point",
          "face": "shock"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "lookUp",
          "face": "shock"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "point",
          "face": "shock"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "lookUp",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [-4, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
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
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "talk",
          "face": "happy"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "crossArms",
          "face": "nervous"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "idle",
          "face": "smug"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "lookAround",
          "face": "smile"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [-4, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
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
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "panic",
          "face": "shock"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "scared",
          "face": "shock"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "panic",
          "face": "shock"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "scared",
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
          "tank": true,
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
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "lookAround",
          "face": "smug"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "wave",
          "face": "smile"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "point",
          "face": "happy"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "nod",
          "face": "nervous"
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
      "cam": { "target": "prop:0", "shot": "medium", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [12, 8],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "crossArms",
          "face": "smile"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "idle",
          "face": "happy"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "lookAround",
          "face": "nervous"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "wave",
          "face": "smug"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [-2, 8],
          "scale": 2.45,
          "anim": "walk",
          "color": "#b06a3b",
          "tank": true,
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
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "nod",
          "face": "happy"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "talk",
          "face": "nervous"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "crossArms",
          "face": "smug"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "idle",
          "face": "smile"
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
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "wave",
          "face": "nervous"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "point",
          "face": "smug"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "nod",
          "face": "smile"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "talk",
          "face": "happy"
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
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "idle",
          "face": "smug"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "lookAround",
          "face": "smile"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "wave",
          "face": "happy"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "point",
          "face": "nervous"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [0, 6],
          "scale": 2.58,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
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
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "talk",
          "face": "smile"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "crossArms",
          "face": "happy"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "idle",
          "face": "nervous"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "lookAround",
          "face": "smug"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [0, 6],
          "scale": 2.58,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "And zipped it shut.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "point",
          "face": "happy"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "nod",
          "face": "nervous"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "talk",
          "face": "smug"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "crossArms",
          "face": "smile"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [0, 4],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "We shared one blanket.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 4],
          "rot": 0,
          "anim": "lie",
          "face": "happy"
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "cheer",
          "face": "laugh"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "cheer",
          "face": "laugh"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "cheer",
          "face": "laugh"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "cheer",
          "face": "laugh"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [2, 4],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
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
