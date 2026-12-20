window.EPISODE = {
  "title": "Haircut",
  "season": "summer",
  "time": "day",
  "weather": "clear",
  "base": "empty",
  "captionStyle": "word",
  "cast": {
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
      "kind": "grass"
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
      "scale": 3.2
    },
    {
      "type": "tree",
      "at": [36, -4],
      "scale": 3.0
    },
    {
      "type": "tree",
      "at": [-52, 8],
      "scale": 3.4
    },
    {
      "type": "tree",
      "at": [54, 10],
      "scale": 3.2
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
      "type": "flowers",
      "at": [-14, 14],
      "size": [6, 2]
    },
    {
      "type": "flowers",
      "at": [14, 14],
      "size": [6, 2]
    },
    {
      "type": "car",
      "at": [-24, -20],
      "rot": 90
    },
    {
      "type": "bench",
      "at": [0, 8]
    }
  ],
  "scenes": [
    {
      "text": "I let my dog cut my hair.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
          "rot": 0,
          "anim": "idle",
          "face": "nervous"
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "idle",
          "face": "smile"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "lookAround",
          "face": "happy"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "wave",
          "face": "nervous"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "point",
          "face": "smug"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 4],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "transition": "whip"
    },
    {
      "text": "Never again!",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
          "rot": 0,
          "anim": "panic",
          "face": "scared"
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
          "at": [6, 4],
          "scale": 2.31,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "First snip!",
      "cam": { "target": "prop:0", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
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
          "at": [2, 6],
          "scale": 2.45,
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
      "text": "My hair exploded into the air.",
      "cam": { "target": "hero", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
          "rot": 0,
          "anim": "panic",
          "face": "shock"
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
          "at": [6, 4],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "orb",
          "at": [-2, 6],
          "y": 6,
          "toY": 13,
          "anim": "rise",
          "color": "#8a5a34"
        }
      ]
    },
    {
      "text": "Second snip!",
      "cam": { "target": "prop:0", "shot": "medium", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
          "rot": 0,
          "anim": "idle",
          "face": "scared"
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
          "at": [2, 6],
          "scale": 2.45,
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
      "text": "It grew into a tower.",
      "cam": { "target": "hero", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
          "rot": 0,
          "anim": "lookUp",
          "face": "shock"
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
          "at": [6, 4],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "wall",
          "at": [-2, 6],
          "size": [2, 9, 2],
          "kind": "dirt",
          "color": "#8a5a34",
          "y": 4
        }
      ]
    },
    {
      "text": "A bird built a nest on my head!",
      "cam": { "target": "hero", "shot": "close", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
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
          "at": [6, 4],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "orb",
          "at": [-2, 6],
          "y": 11,
          "anim": "float",
          "color": "#5b8def"
        }
      ]
    },
    {
      "text": "The neighbors lined up for the same haircut.",
      "cam": { "target": "prop:0", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-14, 6],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        },
        {
          "id": "neighbor",
          "at": [14, 6],
          "rot": -90,
          "anim": "wave",
          "face": "happy"
        },
        {
          "id": "kid1",
          "at": [20, 6],
          "rot": -90,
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
          "at": [6, 4],
          "scale": 2.45,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "I looked in the mirror.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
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
          "at": [6, 4],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "I froze.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
          "rot": 0,
          "anim": "idle",
          "face": "shock",
          "frozen": true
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
          "at": [6, 4],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "Then Tank held up a mirror and a bone shaped price card.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-6, 6],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        },
        {
          "id": "baker",
          "at": [-17, -8],
          "rot": 55,
          "anim": "lookAround",
          "face": "nervous"
        },
        {
          "id": "kid",
          "at": [15, -9],
          "rot": -49,
          "anim": "wave",
          "face": "smug"
        },
        {
          "id": "grandma",
          "at": [-27, -2],
          "rot": 77,
          "anim": "point",
          "face": "smile"
        },
        {
          "id": "mailman",
          "at": [26, -1],
          "rot": -79,
          "anim": "nod",
          "face": "happy"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [4, 4],
          "scale": 2.58,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "And winked.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-6, 6],
          "rot": 0,
          "anim": "facepalm",
          "face": "sad"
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
          "at": [4, 4],
          "scale": 2.65,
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
    {"w": "I", "s": 0.06, "e": 0.259},
    {"w": "let", "s": 0.259, "e": 0.457},
    {"w": "my", "s": 0.457, "e": 0.656},
    {"w": "dog", "s": 0.656, "e": 0.854},
    {"w": "cut", "s": 0.854, "e": 1.053},
    {"w": "my", "s": 1.053, "e": 1.251},
    {"w": "hair.", "s": 1.251, "e": 1.45},
    {"w": "Never", "s": 1.89, "e": 2.28},
    {"w": "again!", "s": 2.28, "e": 2.67},
    {"w": "First", "s": 3.29, "e": 3.76},
    {"w": "snip!", "s": 3.76, "e": 4.23},
    {"w": "My", "s": 5.06, "e": 5.281},
    {"w": "hair", "s": 5.281, "e": 5.503},
    {"w": "exploded", "s": 5.503, "e": 6.052},
    {"w": "into", "s": 6.052, "e": 6.437},
    {"w": "the", "s": 6.437, "e": 6.659},
    {"w": "air.", "s": 6.659, "e": 6.88},
    {"w": "Second", "s": 7.56, "e": 8.157},
    {"w": "snip!", "s": 8.157, "e": 8.5},
    {"w": "It", "s": 9.38, "e": 9.571},
    {"w": "grew", "s": 9.571, "e": 9.763},
    {"w": "into", "s": 9.763, "e": 10.096},
    {"w": "a", "s": 10.096, "e": 10.287},
    {"w": "tower.", "s": 10.287, "e": 10.62},
    {"w": "A", "s": 11.07, "e": 11.269},
    {"w": "bird", "s": 11.269, "e": 11.468},
    {"w": "built", "s": 11.468, "e": 11.666},
    {"w": "a", "s": 11.666, "e": 11.865},
    {"w": "nest", "s": 11.865, "e": 12.064},
    {"w": "on", "s": 12.064, "e": 12.263},
    {"w": "my", "s": 12.263, "e": 12.461},
    {"w": "head!", "s": 12.461, "e": 12.66},
    {"w": "The", "s": 13.46, "e": 13.636},
    {"w": "neighbors", "s": 13.636, "e": 13.943},
    {"w": "lined", "s": 13.943, "e": 14.249},
    {"w": "up", "s": 14.249, "e": 14.425},
    {"w": "for", "s": 14.425, "e": 14.601},
    {"w": "the", "s": 14.601, "e": 14.777},
    {"w": "same", "s": 14.777, "e": 14.953},
    {"w": "haircut.", "s": 14.953, "e": 15.26},
    {"w": "I", "s": 16.02, "e": 16.153},
    {"w": "looked", "s": 16.153, "e": 16.384},
    {"w": "in", "s": 16.384, "e": 16.516},
    {"w": "the", "s": 16.516, "e": 16.649},
    {"w": "mirror.", "s": 16.649, "e": 16.88},
    {"w": "I", "s": 17.64, "e": 17.965},
    {"w": "froze.", "s": 17.965, "e": 18.29},
    {"w": "Then", "s": 19.04, "e": 19.245},
    {"w": "Tank", "s": 19.245, "e": 19.449},
    {"w": "held", "s": 19.449, "e": 19.654},
    {"w": "up", "s": 19.654, "e": 19.859},
    {"w": "a", "s": 19.859, "e": 20.064},
    {"w": "mirror", "s": 20.064, "e": 20.42},
    {"w": "and", "s": 20.42, "e": 20.625},
    {"w": "a", "s": 20.625, "e": 20.829},
    {"w": "bone", "s": 20.829, "e": 21.034},
    {"w": "shaped", "s": 21.034, "e": 21.391},
    {"w": "price", "s": 21.391, "e": 21.595},
    {"w": "card.", "s": 21.595, "e": 21.8},
    {"w": "And", "s": 22.85, "e": 23.051},
    {"w": "winked.", "s": 23.051, "e": 23.4}
  ]
};
