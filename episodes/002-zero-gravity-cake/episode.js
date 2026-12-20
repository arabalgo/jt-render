window.EPISODE = {
  "title": "Zero Gravity Cake",
  "season": "summer",
  "time": "day",
  "weather": "clear",
  "base": "empty",
  "captionStyle": "word",
  "cast": {
    "mom": {
      "name": "Mom",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#ec407a", "pattern": "plain", "style": "tee", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#5d4037", "shoe": "#222222" },
      "hair": { "style": "bun", "color": "#6d4c41" },
      "hat": { "style": "none" },
      "face": { "eyes": "dots" }
    },
    "neighbor": {
      "name": "Neighbor",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#e0a030", "pattern": "plain", "style": "jacket", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#3b4a5a", "shoe": "#222222" },
      "hair": { "style": "buzz", "color": "#9a9a9a" },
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
      "floorColor": "#c9a272",
      "wall": "#f3e6d0",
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
      "type": "table",
      "at": [0, -8]
    },
    {
      "type": "counter",
      "at": [-18, -16],
      "w": 14,
      "d": 5,
      "h": 4
    }
  ],
  "scenes": [
    {
      "text": "I baked one cake… and gravity quit!",
      "cam": { "target": "prop:0", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "panic",
          "face": "shock",
          "y": 2,
          "toY": 7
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
          "anim": "float",
          "color": "#b06a3b",
          "tank": true,
          "y": 3,
          "toY": 9
        },
        {
          "type": "gift",
          "at": [0, -2],
          "y": 6,
          "anim": "float"
        }
      ],
      "transition": "whip"
    },
    {
      "text": "The bowls floated.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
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
        },
        {
          "type": "ball",
          "at": [-8, 0],
          "y": 3,
          "toY": 10,
          "anim": "rise"
        }
      ]
    },
    {
      "text": "The eggs floated.",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "scared",
          "face": "shock"
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "point",
          "face": "nervous"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "nod",
          "face": "smug"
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
        },
        {
          "type": "ball",
          "at": [-2, 2],
          "y": 2,
          "toY": 11,
          "anim": "rise"
        },
        {
          "type": "ball",
          "at": [3, 0],
          "y": 2,
          "toY": 9,
          "anim": "rise"
        }
      ]
    },
    {
      "text": "I floated too!",
      "cam": { "target": "hero", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "float",
          "face": "laugh",
          "y": 0,
          "toY": 8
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
      ]
    },
    {
      "text": "Tank wasn't scared.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "float",
          "face": "shock",
          "y": 6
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
      "props": [
        {
          "type": "dog",
          "at": [5, 1],
          "scale": 2.45,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "Tank was hungry.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "float",
          "face": "nervous",
          "y": 6
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "nod",
          "face": "happy"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "talk",
          "face": "nervous"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 1],
          "scale": 2.45,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "He swam through the air and bit the cake!",
      "cam": { "target": "prop:0", "shot": "medium", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "float",
          "face": "shock",
          "y": 7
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
          "at": [-1, 3],
          "scale": 2.31,
          "anim": "float",
          "color": "#b06a3b",
          "tank": true,
          "y": 2,
          "toY": 8
        },
        {
          "type": "gift",
          "at": [-2, 3],
          "y": 8,
          "anim": "float"
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "Mom floated up with the plates.",
      "cam": { "target": "hero", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "point",
          "face": "shock",
          "y": 6
        },
        {
          "id": "mom",
          "at": [6, 3],
          "rot": 0,
          "anim": "float",
          "face": "shock",
          "y": 0,
          "toY": 9
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "idle",
          "face": "smug"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "lookAround",
          "face": "smile"
        }
      ],
      "props": []
    },
    {
      "text": "The neighbor floated past the window.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "float",
          "face": "laugh",
          "y": 5
        },
        {
          "id": "neighbor",
          "at": [14, 12],
          "to": [-14, 12],
          "rot": 0,
          "anim": "float",
          "face": "smile",
          "y": 8
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "talk",
          "face": "smile"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "crossArms",
          "face": "happy"
        }
      ],
      "props": []
    },
    {
      "text": "Then the whole house lifted into the clouds.",
      "cam": {
        "pos": [0, 4, 30],
        "pos2": [0, 14, 34],
        "look": [0, 6, 0],
        "look2": [0, 12, 0]
      },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "panic",
          "face": "scared",
          "y": 8
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "point",
          "face": "happy"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "nod",
          "face": "nervous"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 1],
          "scale": 2.31,
          "anim": "float",
          "color": "#b06a3b",
          "tank": true,
          "y": 8
        }
      ]
    },
    {
      "text": "Tank kept chasing the last slice.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "float",
          "face": "laugh",
          "y": 9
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
      "props": [
        {
          "type": "dog",
          "at": [8, 3],
          "scale": 2.31,
          "anim": "walk",
          "color": "#b06a3b",
          "tank": true,
          "to": [-4, 3],
          "y": 9
        },
        {
          "type": "gift",
          "at": [-6, 3],
          "y": 10,
          "anim": "float"
        }
      ]
    },
    {
      "text": "Then gravity came back.",
      "cam": { "target": "hero", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "fallDown",
          "face": "shock",
          "y": 6,
          "toY": 0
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
          "anim": "fall",
          "color": "#b06a3b",
          "tank": true,
          "y": 8
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "We all landed on his belly.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-1, 3],
          "rot": 0,
          "anim": "lie",
          "face": "laugh"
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
          "at": [3, 3],
          "scale": 2.45,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "I asked: where is the cake?",
      "cam": { "target": "hero", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "shrug",
          "face": "sad",
          "talk": true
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
          "at": [6, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "He gave me one crumb.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "hold",
          "face": "shock",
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
          "at": [3, 3],
          "scale": 2.18,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "hold": 1.4
    }
  ],
  "audioOffset": 0,
  "audio": "voice.mp3",
  "words": [
    {"w": "I", "s": 0.04, "e": 0.242},
    {"w": "baked", "s": 0.242, "e": 0.595},
    {"w": "one", "s": 0.595, "e": 0.797},
    {"w": "cake…", "s": 0.797, "e": 1.0},
    {"w": "and", "s": 2.06, "e": 2.27},
    {"w": "gravity", "s": 2.27, "e": 2.79},
    {"w": "quit!", "s": 2.79, "e": 3.0},
    {"w": "The", "s": 4.21, "e": 4.483},
    {"w": "bowls", "s": 4.483, "e": 4.755},
    {"w": "floated.", "s": 4.755, "e": 5.23},
    {"w": "The", "s": 5.99, "e": 6.265},
    {"w": "eggs", "s": 6.265, "e": 6.541},
    {"w": "floated.", "s": 6.541, "e": 7.02},
    {"w": "I", "s": 7.71, "e": 7.94},
    {"w": "floated", "s": 7.94, "e": 8.34},
    {"w": "too!", "s": 8.34, "e": 8.57},
    {"w": "Tank", "s": 9.27, "e": 9.553},
    {"w": "wasn't", "s": 9.553, "e": 9.837},
    {"w": "scared.", "s": 9.837, "e": 10.33},
    {"w": "Tank", "s": 10.7, "e": 10.922},
    {"w": "was", "s": 10.922, "e": 11.144},
    {"w": "hungry.", "s": 11.144, "e": 11.53},
    {"w": "He", "s": 11.9, "e": 12.087},
    {"w": "swam", "s": 12.087, "e": 12.273},
    {"w": "through", "s": 12.273, "e": 12.46},
    {"w": "the", "s": 12.46, "e": 12.647},
    {"w": "air", "s": 12.647, "e": 12.833},
    {"w": "and", "s": 12.833, "e": 13.02},
    {"w": "bit", "s": 13.02, "e": 13.207},
    {"w": "the", "s": 13.207, "e": 13.393},
    {"w": "cake!", "s": 13.393, "e": 13.58},
    {"w": "Mom", "s": 14.76, "e": 14.963},
    {"w": "floated", "s": 14.963, "e": 15.317},
    {"w": "up", "s": 15.317, "e": 15.52},
    {"w": "with", "s": 15.52, "e": 15.723},
    {"w": "the", "s": 15.723, "e": 15.926},
    {"w": "plates.", "s": 15.926, "e": 16.28},
    {"w": "The", "s": 16.8, "e": 16.998},
    {"w": "neighbor", "s": 16.998, "e": 17.343},
    {"w": "floated", "s": 17.343, "e": 17.688},
    {"w": "past", "s": 17.688, "e": 17.887},
    {"w": "the", "s": 17.887, "e": 18.085},
    {"w": "window.", "s": 18.085, "e": 18.43},
    {"w": "Then", "s": 19.23, "e": 19.439},
    {"w": "the", "s": 19.439, "e": 19.649},
    {"w": "whole", "s": 19.649, "e": 20.013},
    {"w": "house", "s": 20.013, "e": 20.222},
    {"w": "lifted", "s": 20.222, "e": 20.587},
    {"w": "into", "s": 20.587, "e": 20.951},
    {"w": "the", "s": 20.951, "e": 21.161},
    {"w": "clouds.", "s": 21.161, "e": 21.37},
    {"w": "Tank", "s": 22.21, "e": 22.483},
    {"w": "kept", "s": 22.483, "e": 22.756},
    {"w": "chasing", "s": 22.756, "e": 23.231},
    {"w": "the", "s": 23.231, "e": 23.504},
    {"w": "last", "s": 23.504, "e": 23.777},
    {"w": "slice.", "s": 23.777, "e": 24.05},
    {"w": "Then", "s": 24.71, "e": 24.94},
    {"w": "gravity", "s": 24.94, "e": 25.51},
    {"w": "came", "s": 25.51, "e": 25.74},
    {"w": "back.", "s": 25.74, "e": 25.97},
    {"w": "We", "s": 26.89, "e": 27.072},
    {"w": "all", "s": 27.072, "e": 27.254},
    {"w": "landed", "s": 27.254, "e": 27.57},
    {"w": "on", "s": 27.57, "e": 27.752},
    {"w": "his", "s": 27.752, "e": 27.934},
    {"w": "belly.", "s": 27.934, "e": 28.25},
    {"w": "I", "s": 28.99, "e": 29.202},
    {"w": "asked:", "s": 29.202, "e": 29.57},
    {"w": "where", "s": 29.84, "e": 30.012},
    {"w": "is", "s": 30.012, "e": 30.185},
    {"w": "the", "s": 30.185, "e": 30.357},
    {"w": "cake?", "s": 30.357, "e": 30.53},
    {"w": "He", "s": 31.61, "e": 31.864},
    {"w": "gave", "s": 31.864, "e": 32.118},
    {"w": "me", "s": 32.118, "e": 32.372},
    {"w": "one", "s": 32.372, "e": 32.626},
    {"w": "crumb.", "s": 32.626, "e": 32.88}
  ]
};
