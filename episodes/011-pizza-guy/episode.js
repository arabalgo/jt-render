window.EPISODE = {
  "title": "Pizza Guy",
  "season": "summer",
  "time": "day",
  "weather": "clear",
  "base": "empty",
  "captionStyle": "word",
  "cast": {
    "guy": {
      "name": "Pizza guy",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#d9381e", "pattern": "plain", "style": "tee", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#333333", "shoe": "#222222" },
      "hair": { "style": "buzz", "color": "#222222" },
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
      "type": "table",
      "at": [6, 10]
    }
  ],
  "scenes": [
    {
      "text": "I ordered one pizza… and the delivery guy never stopped coming!",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 6],
          "rot": 0,
          "anim": "point",
          "face": "shock"
        },
        {
          "id": "guy",
          "at": [4, 4],
          "rot": -90,
          "anim": "wave",
          "face": "smile"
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
          "type": "gift",
          "at": [0, 8],
          "y": 1
        },
        {
          "type": "gift",
          "at": [0, 8],
          "y": 3
        },
        {
          "type": "gift",
          "at": [0, 8],
          "y": 5
        }
      ],
      "transition": "whip"
    },
    {
      "text": "The doorbell rang.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 6],
          "rot": 0,
          "anim": "shrug",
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
          "type": "gift",
          "at": [0, 8],
          "y": 1
        }
      ]
    },
    {
      "text": "Two more boxes!",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 6],
          "rot": 0,
          "anim": "idle",
          "face": "shock",
          "hold": "gift"
        },
        {
          "id": "guy",
          "at": [3, 4],
          "rot": -90,
          "anim": "give",
          "face": "smile",
          "hold": "gift"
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
          "type": "gift",
          "at": [0, 8],
          "y": 1
        },
        {
          "type": "gift",
          "at": [0, 8],
          "y": 3
        }
      ]
    },
    {
      "text": "The doorbell rang again.",
      "cam": { "target": "hero", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 6],
          "rot": 0,
          "anim": "facepalm",
          "face": "sad"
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
          "type": "gift",
          "at": [0, 8],
          "y": 1
        },
        {
          "type": "gift",
          "at": [0, 8],
          "y": 3
        },
        {
          "type": "gift",
          "at": [0, 8],
          "y": 5
        }
      ]
    },
    {
      "text": "Boxes filled the house!",
      "cam": { "target": "hero", "shot": "low", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 6],
          "rot": 0,
          "anim": "cower",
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
          "type": "gift",
          "at": [-6, 8],
          "y": 1
        },
        {
          "type": "gift",
          "at": [-6, 8],
          "y": 3
        },
        {
          "type": "gift",
          "at": [-6, 8],
          "y": 5
        },
        {
          "type": "gift",
          "at": [0, 8],
          "y": 1
        },
        {
          "type": "gift",
          "at": [0, 8],
          "y": 3
        },
        {
          "type": "gift",
          "at": [0, 8],
          "y": 5
        },
        {
          "type": "gift",
          "at": [6, 8],
          "y": 1
        },
        {
          "type": "gift",
          "at": [6, 8],
          "y": 3
        },
        {
          "type": "gift",
          "at": [6, 8],
          "y": 5
        }
      ]
    },
    {
      "text": "The neighbors joined the party.",
      "cam": { "target": "hero", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 6],
          "rot": 0,
          "anim": "cheer",
          "face": "happy"
        },
        {
          "id": "neighbor",
          "at": [4, 6],
          "rot": -90,
          "anim": "cheer",
          "face": "happy"
        },
        {
          "id": "kid1",
          "at": [12, 6],
          "rot": -90,
          "anim": "cheer",
          "face": "happy"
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
          "type": "gift",
          "at": [0, 8],
          "y": 1
        },
        {
          "type": "gift",
          "at": [0, 8],
          "y": 3
        }
      ]
    },
    {
      "text": "Then a truck backed up with a thousand boxes.",
      "cam": { "target": "hero", "shot": "close", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 6],
          "rot": 0,
          "anim": "panic",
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
          "type": "car",
          "at": [14, 6],
          "rot": 90,
          "color": "#d9381e"
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "I found my phone on the table.",
      "cam": { "target": "hero", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [2, 8],
          "rot": 0,
          "anim": "point",
          "face": "shock",
          "hold": "phone"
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
      "props": []
    },
    {
      "text": "There was a paw print on the screen.",
      "cam": { "target": "hero", "shot": "close", "move": "push" },
      "actors": [
        {
          "id": "hero",
          "at": [2, 8],
          "rot": 0,
          "anim": "idle",
          "face": "shock",
          "hold": "phone"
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
      "props": []
    },
    {
      "text": "Tank peeked out from under the boxes.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-6, 8],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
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
          "at": [6, 8],
          "scale": 2.18,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": 0
        },
        {
          "type": "gift",
          "at": [6, 8],
          "y": 4
        },
        {
          "type": "gift",
          "at": [4, 8],
          "y": 2
        }
      ]
    },
    {
      "text": "Only his tail and a slice.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-6, 8],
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
          "at": [6, 8],
          "scale": 2.18,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "gift",
          "at": [6, 8],
          "y": 5
        },
        {
          "type": "gift",
          "at": [4, 8],
          "y": 2
        }
      ],
      "hold": 1.3
    }
  ],
  "audioOffset": 0,
  "audio": "voice.mp3",
  "words": [
    {"w": "I", "s": 0.04, "e": 0.214},
    {"w": "ordered", "s": 0.214, "e": 0.644},
    {"w": "one", "s": 0.644, "e": 0.818},
    {"w": "pizza…", "s": 0.818, "e": 1.12},
    {"w": "and", "s": 1.68, "e": 1.838},
    {"w": "the", "s": 1.838, "e": 1.996},
    {"w": "delivery", "s": 1.996, "e": 2.506},
    {"w": "guy", "s": 2.506, "e": 2.664},
    {"w": "never", "s": 2.664, "e": 2.939},
    {"w": "stopped", "s": 2.939, "e": 3.215},
    {"w": "coming!", "s": 3.215, "e": 3.49},
    {"w": "The", "s": 4.55, "e": 4.775},
    {"w": "doorbell", "s": 4.775, "e": 5.165},
    {"w": "rang.", "s": 5.165, "e": 5.39},
    {"w": "Two", "s": 5.92, "e": 6.195},
    {"w": "more", "s": 6.195, "e": 6.471},
    {"w": "boxes!", "s": 6.471, "e": 6.95},
    {"w": "The", "s": 7.25, "e": 7.454},
    {"w": "doorbell", "s": 7.454, "e": 7.81},
    {"w": "rang", "s": 7.81, "e": 8.014},
    {"w": "again.", "s": 8.014, "e": 8.37},
    {"w": "Boxes", "s": 8.86, "e": 9.292},
    {"w": "filled", "s": 9.292, "e": 9.724},
    {"w": "the", "s": 9.724, "e": 9.972},
    {"w": "house!", "s": 9.972, "e": 10.22},
    {"w": "The", "s": 10.77, "e": 10.944},
    {"w": "neighbors", "s": 10.944, "e": 11.248},
    {"w": "joined", "s": 11.248, "e": 11.552},
    {"w": "the", "s": 11.552, "e": 11.726},
    {"w": "party.", "s": 11.726, "e": 12.03},
    {"w": "Then", "s": 12.53, "e": 12.72},
    {"w": "a", "s": 12.72, "e": 12.91},
    {"w": "truck", "s": 12.91, "e": 13.099},
    {"w": "backed", "s": 13.099, "e": 13.43},
    {"w": "up", "s": 13.43, "e": 13.62},
    {"w": "with", "s": 13.62, "e": 13.809},
    {"w": "a", "s": 13.809, "e": 13.999},
    {"w": "thousand", "s": 13.999, "e": 14.33},
    {"w": "boxes.", "s": 14.33, "e": 14.66},
    {"w": "I", "s": 15.56, "e": 15.741},
    {"w": "found", "s": 15.741, "e": 15.922},
    {"w": "my", "s": 15.922, "e": 16.103},
    {"w": "phone", "s": 16.103, "e": 16.283},
    {"w": "on", "s": 16.283, "e": 16.464},
    {"w": "the", "s": 16.464, "e": 16.645},
    {"w": "table.", "s": 16.645, "e": 16.96},
    {"w": "There", "s": 17.49, "e": 17.67},
    {"w": "was", "s": 17.67, "e": 17.85},
    {"w": "a", "s": 17.85, "e": 18.03},
    {"w": "paw", "s": 18.03, "e": 18.21},
    {"w": "print", "s": 18.21, "e": 18.39},
    {"w": "on", "s": 18.39, "e": 18.57},
    {"w": "the", "s": 18.57, "e": 18.75},
    {"w": "screen.", "s": 18.75, "e": 18.93},
    {"w": "Tank", "s": 19.93, "e": 20.112},
    {"w": "peeked", "s": 20.112, "e": 20.429},
    {"w": "out", "s": 20.429, "e": 20.611},
    {"w": "from", "s": 20.611, "e": 20.794},
    {"w": "under", "s": 20.794, "e": 21.111},
    {"w": "the", "s": 21.111, "e": 21.293},
    {"w": "boxes.", "s": 21.293, "e": 21.61},
    {"w": "Only", "s": 22.38, "e": 22.778},
    {"w": "his", "s": 22.778, "e": 23.006},
    {"w": "tail", "s": 23.006, "e": 23.235},
    {"w": "and", "s": 23.235, "e": 23.463},
    {"w": "a", "s": 23.463, "e": 23.692},
    {"w": "slice.", "s": 23.692, "e": 23.92}
  ]
};
