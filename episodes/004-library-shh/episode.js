window.EPISODE = {
  "title": "Library Shh",
  "season": "summer",
  "time": "day",
  "weather": "clear",
  "base": "empty",
  "captionStyle": "word",
  "cast": {
    "librarian": {
      "name": "Librarian",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#7a4fa3", "pattern": "plain", "style": "tee", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#4a4a4a", "shoe": "#222222" },
      "hair": { "style": "bun", "color": "#bbbbbb" },
      "hat": { "style": "none" },
      "face": { "eyes": "glasses" }
    },
    "girl": {
      "name": "Girl",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#ffca28", "pattern": "plain", "style": "tee", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#6a1b9a", "shoe": "#222222" },
      "hair": { "style": "bun", "color": "#5d4037" },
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
    }
  },
  "world": [
    {
      "type": "room",
      "at": [0, 0],
      "w": 56,
      "d": 40,
      "h": 15,
      "floor": "wood",
      "floorColor": "#9a7a54",
      "wall": "#e8dcc6",
      "windows": [
        { "wall": "back", "x": -16, "y": 8, "w": 9, "h": 6 },
        { "wall": "back", "x": 16, "y": 8, "w": 9, "h": 6 },
        { "wall": "left", "x": 0, "y": 8, "w": 10, "h": 6 }
      ],
      "door": { "wall": "right", "x": -6 }
    },
    {
      "type": "ground",
      "at": [0, 0],
      "size": [400, 400],
      "kind": "grass",
      "layer": 0
    },
    {
      "type": "wallclock",
      "at": [0, -19.6],
      "y": 11,
      "r": 1.6,
      "time": "4:20"
    },
    {
      "type": "bush",
      "at": [-25, -16],
      "scale": 1.6,
      "color": "#4f9e46"
    },
    {
      "type": "bush",
      "at": [25, -16],
      "scale": 1.6,
      "color": "#4f9e46"
    },
    {
      "type": "flowers",
      "at": [-16, -18],
      "size": [6, 1.4]
    },
    {
      "type": "flowers",
      "at": [16, -18],
      "size": [6, 1.4]
    },
    {
      "type": "bench",
      "at": [-22, 6],
      "rot": 90
    },
    {
      "type": "shelf",
      "at": [-22, -16]
    },
    {
      "type": "shelf",
      "at": [-8, -16]
    },
    {
      "type": "shelf",
      "at": [8, -16]
    },
    {
      "type": "shelf",
      "at": [22, -16]
    },
    {
      "type": "table",
      "at": [0, 4]
    }
  ],
  "scenes": [
    {
      "text": "In this library, every shh makes it louder!",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "point",
          "face": "shock"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "point",
          "face": "shock"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "lookUp",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 1],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "transition": "whip",
      "fx": [
        "rumble"
      ]
    },
    {
      "text": "I tried to whisper.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "nervous",
          "hold": "book"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "talk",
          "face": "happy"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "crossArms",
          "face": "nervous"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 1],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "Shh!",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "point",
          "face": "scared"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "panic",
          "face": "shock"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "scared",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 1],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "A bookshelf fell with a boom!",
      "cam": {
        "pos": [-6, 5, 18],
        "pos2": [-10, 6, 15],
        "look": [-8, 6, -16],
        "look2": [-8, 4, -16]
      },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "cower",
          "face": "scared"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "panic",
          "face": "shock"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "scared",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 1],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "The librarian said shh back.",
      "cam": { "target": "hero", "shot": "low", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "cower",
          "face": "scared"
        },
        {
          "id": "librarian",
          "at": [8, 3],
          "rot": 0,
          "anim": "point",
          "face": "angry",
          "talk": true
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "crossArms",
          "face": "smile"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "idle",
          "face": "happy"
        }
      ],
      "props": []
    },
    {
      "text": "A window shattered!",
      "cam": { "target": "hero", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "panic",
          "face": "shock"
        },
        {
          "id": "librarian",
          "at": [8, 3],
          "rot": 0,
          "anim": "point",
          "face": "angry"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "panic",
          "face": "shock"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "scared",
          "face": "shock"
        }
      ],
      "props": [],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "The kids said shh.",
      "cam": { "target": "hero", "shot": "close", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "cower",
          "face": "scared"
        },
        {
          "id": "kid1",
          "at": [4, 6],
          "rot": 0,
          "anim": "point",
          "face": "angry"
        },
        {
          "id": "kid2",
          "at": [10, 6],
          "rot": 0,
          "anim": "point",
          "face": "angry"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "wave",
          "face": "nervous"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "point",
          "face": "smug"
        }
      ],
      "props": []
    },
    {
      "text": "The floor cracked!",
      "cam": { "target": "hero", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "cower",
          "face": "scared"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "panic",
          "face": "shock"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "scared",
          "face": "shock"
        }
      ],
      "props": [],
      "fx": [
        "shake",
        "rumble"
      ]
    },
    {
      "text": "Books flew like birds!",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "lookUp",
          "face": "shock"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "point",
          "face": "shock"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "lookUp",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "note",
          "at": [-4, 0],
          "y": 3,
          "toY": 12,
          "anim": "rise"
        },
        {
          "type": "note",
          "at": [3, 2],
          "y": 2,
          "toY": 14,
          "anim": "rise"
        },
        {
          "type": "note",
          "at": [8, 0],
          "y": 3,
          "toY": 11,
          "anim": "rise"
        }
      ]
    },
    {
      "text": "Then Tank sneezed into the silence.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "cower",
          "face": "scared"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "panic",
          "face": "shock"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "scared",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 3],
          "scale": 2.58,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "Everyone froze.",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "scared",
          "frozen": true
        },
        {
          "id": "librarian",
          "at": [8, 3],
          "rot": 0,
          "anim": "idle",
          "face": "shock",
          "frozen": true
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "lookAround",
          "face": "nervous"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "wave",
          "face": "smug"
        }
      ],
      "props": []
    },
    {
      "text": "Nobody breathed.",
      "cam": { "target": "hero", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "scared",
          "frozen": true
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "crossArms",
          "face": "smug"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "idle",
          "face": "smile"
        }
      ],
      "props": []
    },
    {
      "text": "Tank put one paw to his lips.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "nervous"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "nod",
          "face": "smile"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "talk",
          "face": "happy"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 3],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "And the whole library stayed quiet.",
      "cam": {
        "pos": [0, 8, 28],
        "pos2": [0, 6, 22],
        "look": [0, 4, 0],
        "look2": [0, 4, 0]
      },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "smile"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "wave",
          "face": "happy"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "point",
          "face": "nervous"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "Then he handed me a bone.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "give",
          "face": "happy"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "idle",
          "face": "nervous"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "lookAround",
          "face": "smug"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "I took it very quietly.",
      "cam": { "target": "hero", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "smile",
          "hold": "note"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "cheer",
          "face": "laugh"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "cheer",
          "face": "laugh"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "hold": 1.2
    }
  ],
  "audioOffset": 0,
  "audio": "voice.mp3",
  "words": [
    {"w": "In", "s": 0.03, "e": 0.212},
    {"w": "this", "s": 0.212, "e": 0.393},
    {"w": "library,", "s": 0.393, "e": 0.844},
    {"w": "every", "s": 0.844, "e": 1.295},
    {"w": "shh", "s": 1.295, "e": 1.476},
    {"w": "makes", "s": 1.476, "e": 1.792},
    {"w": "it", "s": 1.792, "e": 1.974},
    {"w": "louder!", "s": 1.974, "e": 2.29},
    {"w": "I", "s": 2.58, "e": 2.764},
    {"w": "tried", "s": 2.764, "e": 2.947},
    {"w": "to", "s": 2.947, "e": 3.131},
    {"w": "whisper.", "s": 3.131, "e": 3.45},
    {"w": "Shh!", "s": 3.6, "e": 3.97},
    {"w": "A", "s": 4.48, "e": 4.667},
    {"w": "bookshelf", "s": 4.667, "e": 4.992},
    {"w": "fell", "s": 4.992, "e": 5.179},
    {"w": "with", "s": 5.179, "e": 5.366},
    {"w": "a", "s": 5.366, "e": 5.553},
    {"w": "boom!", "s": 5.553, "e": 5.74},
    {"w": "The", "s": 6.35, "e": 6.652},
    {"w": "librarian", "s": 6.652, "e": 7.403},
    {"w": "said", "s": 7.403, "e": 7.705},
    {"w": "shh", "s": 7.705, "e": 8.008},
    {"w": "back.", "s": 8.008, "e": 8.31},
    {"w": "A", "s": 8.77, "e": 8.954},
    {"w": "window", "s": 8.954, "e": 9.274},
    {"w": "shattered!", "s": 9.274, "e": 9.73},
    {"w": "The", "s": 10.67, "e": 10.985},
    {"w": "kids", "s": 10.985, "e": 11.3},
    {"w": "said", "s": 11.3, "e": 11.615},
    {"w": "shh.", "s": 11.615, "e": 11.93},
    {"w": "The", "s": 12.42, "e": 12.631},
    {"w": "floor", "s": 12.631, "e": 12.842},
    {"w": "cracked!", "s": 12.842, "e": 13.21},
    {"w": "Books", "s": 13.48, "e": 13.77},
    {"w": "flew", "s": 13.77, "e": 14.06},
    {"w": "like", "s": 14.06, "e": 14.35},
    {"w": "birds!", "s": 14.35, "e": 14.64},
    {"w": "Then", "s": 15.61, "e": 15.84},
    {"w": "Tank", "s": 15.84, "e": 16.07},
    {"w": "sneezed", "s": 16.07, "e": 16.47},
    {"w": "into", "s": 16.47, "e": 16.87},
    {"w": "the", "s": 16.87, "e": 17.1},
    {"w": "silence.", "s": 17.1, "e": 17.5},
    {"w": "Everyone", "s": 18.69, "e": 19.417},
    {"w": "froze.", "s": 19.417, "e": 19.71},
    {"w": "Nobody", "s": 20.57, "e": 21.075},
    {"w": "breathed.", "s": 21.075, "e": 21.43},
    {"w": "Tank", "s": 22.85, "e": 23.114},
    {"w": "put", "s": 23.114, "e": 23.379},
    {"w": "one", "s": 23.379, "e": 23.643},
    {"w": "paw", "s": 23.643, "e": 23.907},
    {"w": "to", "s": 23.907, "e": 24.171},
    {"w": "his", "s": 24.171, "e": 24.436},
    {"w": "lips.", "s": 24.436, "e": 24.7},
    {"w": "And", "s": 25.38, "e": 25.595},
    {"w": "the", "s": 25.595, "e": 25.811},
    {"w": "whole", "s": 25.811, "e": 26.185},
    {"w": "library", "s": 26.185, "e": 26.719},
    {"w": "stayed", "s": 26.719, "e": 26.935},
    {"w": "quiet.", "s": 26.935, "e": 27.15},
    {"w": "Then", "s": 28.04, "e": 28.273},
    {"w": "he", "s": 28.273, "e": 28.506},
    {"w": "handed", "s": 28.506, "e": 28.911},
    {"w": "me", "s": 28.911, "e": 29.144},
    {"w": "a", "s": 29.144, "e": 29.377},
    {"w": "bone.", "s": 29.377, "e": 29.61},
    {"w": "I", "s": 30.35, "e": 30.588},
    {"w": "took", "s": 30.588, "e": 30.825},
    {"w": "it", "s": 30.825, "e": 31.063},
    {"w": "very", "s": 31.063, "e": 31.476},
    {"w": "quietly.", "s": 31.476, "e": 31.89}
  ]
};
