window.EPISODE = {
  "title": "Driving Test",
  "season": "summer",
  "time": "day",
  "weather": "clear",
  "base": "empty",
  "captionStyle": "word",
  "cast": {
    "cop": {
      "name": "Inspector",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#2c3e63", "pattern": "plain", "style": "jacket", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#2c3e63", "shoe": "#222222" },
      "hair": { "style": "buzz", "color": "#333333" },
      "hat": { "style": "none" },
      "face": { "eyes": "dots" }
    },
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
      "size": [300, 300],
      "kind": "grass"
    },
    {
      "type": "ground",
      "at": [0, 0],
      "size": [140, 14],
      "kind": "asphalt",
      "lines": true,
      "layer": 2
    },
    {
      "type": "flowers",
      "at": [-6, 12],
      "size": [8, 8]
    },
    {
      "type": "flowers",
      "at": [4, 12],
      "size": [8, 8]
    },
    {
      "type": "building",
      "at": [-70, -60],
      "h": 22,
      "w": 30,
      "d": 20
    },
    {
      "type": "tree",
      "at": [30, 14],
      "h": 22
    }
  ],
  "scenes": [
    {
      "text": "My dog is taking his driving test!",
      "cam": { "target": "prop:0", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "idle",
          "face": "nervous"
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
          "at": [0, 0],
          "scale": 1.77,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": 1
        },
        {
          "type": "car",
          "at": [0, 0],
          "rot": 90,
          "color": "#3d8df0"
        }
      ],
      "transition": "whip"
    },
    {
      "text": "He squeezed into a tiny car.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "idle",
          "face": "nervous"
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
          "at": [0, 0],
          "scale": 1.77,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true,
          "y": 1
        },
        {
          "type": "car",
          "at": [0, 0],
          "rot": 90,
          "color": "#3d8df0"
        }
      ]
    },
    {
      "text": "Vroom!",
      "cam": { "target": "prop:0", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "idle",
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
          "at": [0, 0],
          "scale": 1.77,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": 1,
          "to": [16, 0]
        },
        {
          "type": "car",
          "at": [0, 0],
          "rot": 90,
          "color": "#3d8df0",
          "to": [16, 0]
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "The car zoomed through the neighbor's flowers.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "cower",
          "face": "scared"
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
          "type": "dog",
          "at": [0, 12],
          "scale": 1.77,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": 1,
          "to": [16, 12]
        },
        {
          "type": "car",
          "at": [0, 12],
          "rot": 90,
          "color": "#3d8df0",
          "to": [16, 12]
        }
      ]
    },
    {
      "text": "The inspector jumped onto the hood!",
      "cam": { "target": "prop:0", "shot": "medium", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        },
        {
          "id": "cop",
          "at": [8, 0],
          "rot": 90,
          "anim": "jumpOnce",
          "face": "scared",
          "y": 1.4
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
          "at": [6, 0],
          "scale": 1.77,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": 1
        },
        {
          "type": "car",
          "at": [6, 0],
          "rot": 90,
          "color": "#3d8df0"
        }
      ]
    },
    {
      "text": "Chickens crossed the road.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "idle",
          "face": "nervous"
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
          "type": "dog",
          "at": [0, 0],
          "scale": 1.77,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": 1
        },
        {
          "type": "car",
          "at": [0, 0],
          "rot": 90,
          "color": "#3d8df0"
        },
        {
          "type": "bunny",
          "at": [3, -6],
          "to": [3, 6],
          "anim": "walk",
          "color": "#f2e6c0"
        },
        {
          "type": "bunny",
          "at": [6, -6],
          "to": [6, 6],
          "anim": "walk",
          "color": "#f2e6c0"
        },
        {
          "type": "bunny",
          "at": [9, -6],
          "to": [9, 6],
          "anim": "walk",
          "color": "#f2e6c0"
        }
      ]
    },
    {
      "text": "Tank honked at them.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "idle",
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
          "at": [0, 0],
          "scale": 1.9,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true,
          "y": 1
        },
        {
          "type": "car",
          "at": [0, 0],
          "rot": 90,
          "color": "#3d8df0"
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "Then he parked perfectly in a tiny space.",
      "cam": { "target": "hero", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "cheer",
          "face": "happy"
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
          "at": [4, 8],
          "scale": 1.77,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": 1
        },
        {
          "type": "car",
          "at": [4, 8],
          "rot": 90,
          "color": "#3d8df0"
        }
      ]
    },
    {
      "text": "The inspector stared, speechless.",
      "cam": { "target": "prop:0", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        },
        {
          "id": "cop",
          "at": [-2, 8],
          "rot": 90,
          "anim": "facepalm",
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
          "at": [4, 8],
          "scale": 1.77,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": 1
        },
        {
          "type": "car",
          "at": [4, 8],
          "rot": 90,
          "color": "#3d8df0"
        }
      ]
    },
    {
      "text": "Tank held up his license.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "cheer",
          "face": "happy"
        },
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
          "at": [4, 8],
          "scale": 2.45,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "It was made of a biscuit.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-10, 4],
          "rot": 0,
          "anim": "facepalm",
          "face": "smile"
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
          "at": [4, 8],
          "scale": 2.58,
          "anim": "hop",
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
    {"w": "My", "s": 0.06, "e": 0.266},
    {"w": "dog", "s": 0.266, "e": 0.473},
    {"w": "is", "s": 0.473, "e": 0.679},
    {"w": "taking", "s": 0.679, "e": 1.038},
    {"w": "his", "s": 1.038, "e": 1.244},
    {"w": "driving", "s": 1.244, "e": 1.604},
    {"w": "test!", "s": 1.604, "e": 1.81},
    {"w": "He", "s": 2.5, "e": 2.685},
    {"w": "squeezed", "s": 2.685, "e": 3.007},
    {"w": "into", "s": 3.007, "e": 3.328},
    {"w": "a", "s": 3.328, "e": 3.513},
    {"w": "tiny", "s": 3.513, "e": 3.835},
    {"w": "car.", "s": 3.835, "e": 4.02},
    {"w": "Vroom!", "s": 4.87, "e": 5.38},
    {"w": "The", "s": 5.75, "e": 5.951},
    {"w": "car", "s": 5.951, "e": 6.151},
    {"w": "zoomed", "s": 6.151, "e": 6.5},
    {"w": "through", "s": 6.5, "e": 6.701},
    {"w": "the", "s": 6.701, "e": 6.902},
    {"w": "neighbor's", "s": 6.902, "e": 7.251},
    {"w": "flowers.", "s": 7.251, "e": 7.6},
    {"w": "The", "s": 8.33, "e": 8.491},
    {"w": "inspector", "s": 8.491, "e": 8.889},
    {"w": "jumped", "s": 8.889, "e": 9.169},
    {"w": "onto", "s": 9.169, "e": 9.449},
    {"w": "the", "s": 9.449, "e": 9.609},
    {"w": "hood!", "s": 9.609, "e": 9.77},
    {"w": "Chickens", "s": 10.38, "e": 10.742},
    {"w": "crossed", "s": 10.742, "e": 11.104},
    {"w": "the", "s": 11.104, "e": 11.312},
    {"w": "road.", "s": 11.312, "e": 11.52},
    {"w": "Tank", "s": 11.92, "e": 12.123},
    {"w": "honked", "s": 12.123, "e": 12.475},
    {"w": "at", "s": 12.475, "e": 12.678},
    {"w": "them.", "s": 12.678, "e": 12.88},
    {"w": "Then", "s": 13.32, "e": 13.555},
    {"w": "he", "s": 13.555, "e": 13.791},
    {"w": "parked", "s": 13.791, "e": 14.2},
    {"w": "perfectly", "s": 14.2, "e": 14.784},
    {"w": "in", "s": 14.784, "e": 15.02},
    {"w": "a", "s": 15.02, "e": 15.255},
    {"w": "tiny", "s": 15.255, "e": 15.665},
    {"w": "space.", "s": 15.665, "e": 15.9},
    {"w": "The", "s": 16.55, "e": 16.833},
    {"w": "inspector", "s": 16.833, "e": 17.535},
    {"w": "stared,", "s": 17.535, "e": 18.028},
    {"w": "speechless.", "s": 18.028, "e": 18.52},
    {"w": "Tank", "s": 19.1, "e": 19.33},
    {"w": "held", "s": 19.33, "e": 19.56},
    {"w": "up", "s": 19.56, "e": 19.79},
    {"w": "his", "s": 19.79, "e": 20.02},
    {"w": "license.", "s": 20.02, "e": 20.42},
    {"w": "It", "s": 20.83, "e": 21.012},
    {"w": "was", "s": 21.012, "e": 21.195},
    {"w": "made", "s": 21.195, "e": 21.377},
    {"w": "of", "s": 21.377, "e": 21.56},
    {"w": "a", "s": 21.56, "e": 21.742},
    {"w": "biscuit.", "s": 21.742, "e": 22.06}
  ]
};
