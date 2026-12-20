window.EPISODE = {
  "title": "Goldfish",
  "season": "summer",
  "time": "day",
  "weather": "clear",
  "base": "empty",
  "captionStyle": "word",
  "cast": {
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
      "floor": "tiles",
      "floorColor": "#cfe3ea",
      "wall": "#e9f5f8",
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
      "at": [14, 2]
    },
    {
      "type": "pool",
      "at": [-12, -8],
      "w": 12,
      "d": 6
    }
  ],
  "scenes": [
    {
      "text": "My dog is jealous of a goldfish!",
      "cam": { "target": "prop:0", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "smug",
          "hold": "cup"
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
          "at": [6, 3],
          "scale": 2.45,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "transition": "whip"
    },
    {
      "text": "He put the bowl on his head like a space helmet.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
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
          "at": [6, 3],
          "scale": 2.45,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true,
          "y": 0
        }
      ]
    },
    {
      "text": "Then he blew bubbles in the bathtub.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-14, 8],
          "rot": 0,
          "anim": "idle",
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
          "at": [-12, -8],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": -0.6
        }
      ]
    },
    {
      "text": "Then he wore a fish costume!",
      "cam": { "target": "hero", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "facepalm",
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
          "at": [6, 3],
          "scale": 2.45,
          "anim": "hop",
          "color": "#e8892b",
          "tank": true
        }
      ]
    },
    {
      "text": "But the goldfish was winning.",
      "cam": { "target": "hero", "shot": "low", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "shrug",
          "face": "sad",
          "hold": "cup"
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
          "type": "orb",
          "at": [4, 3],
          "y": 4,
          "color": "#f2a33a",
          "anim": "float"
        }
      ]
    },
    {
      "text": "So I gave the fish a tiny spiked collar.",
      "cam": { "target": "hero", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "give",
          "face": "smug",
          "hold": "gift"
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
          "type": "orb",
          "at": [4, 3],
          "y": 4,
          "color": "#f2a33a",
          "anim": "float"
        }
      ]
    },
    {
      "text": "Tank went completely still.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "shock",
          "frozen": true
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
      "props": [
        {
          "type": "dog",
          "at": [6, 3],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "frozen": true
        }
      ]
    },
    {
      "text": "He looked at the fish.",
      "cam": { "target": "prop:0", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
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
      "props": [
        {
          "type": "dog",
          "at": [6, 3],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "rot": -90
        }
      ]
    },
    {
      "text": "The fish looked at him.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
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
      "props": [
        {
          "type": "orb",
          "at": [4, 3],
          "y": 4,
          "color": "#f2a33a",
          "anim": "float",
          "scale": 1.4
        }
      ]
    },
    {
      "text": "Then Tank gave one tiny, respectful nod.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "nod",
          "face": "smile"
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
          "at": [6, 3],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "I think they are friends now.",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "happy"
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
          "at": [6, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "orb",
          "at": [4, 7],
          "y": 4,
          "color": "#f2a33a",
          "anim": "float"
        }
      ],
      "hold": 1.3
    }
  ],
  "audioOffset": 0,
  "audio": "voice.mp3",
  "words": [
    {"w": "My", "s": 0.05, "e": 0.263},
    {"w": "dog", "s": 0.263, "e": 0.477},
    {"w": "is", "s": 0.477, "e": 0.69},
    {"w": "jealous", "s": 0.69, "e": 1.062},
    {"w": "of", "s": 1.062, "e": 1.275},
    {"w": "a", "s": 1.275, "e": 1.489},
    {"w": "goldfish!", "s": 1.489, "e": 1.86},
    {"w": "He", "s": 2.57, "e": 2.735},
    {"w": "put", "s": 2.735, "e": 2.9},
    {"w": "the", "s": 2.9, "e": 3.066},
    {"w": "bowl", "s": 3.066, "e": 3.231},
    {"w": "on", "s": 3.231, "e": 3.396},
    {"w": "his", "s": 3.396, "e": 3.561},
    {"w": "head", "s": 3.561, "e": 3.727},
    {"w": "like", "s": 3.727, "e": 3.892},
    {"w": "a", "s": 3.892, "e": 4.057},
    {"w": "space", "s": 4.057, "e": 4.222},
    {"w": "helmet.", "s": 4.222, "e": 4.51},
    {"w": "Then", "s": 4.99, "e": 5.169},
    {"w": "he", "s": 5.169, "e": 5.348},
    {"w": "blew", "s": 5.348, "e": 5.528},
    {"w": "bubbles", "s": 5.528, "e": 5.84},
    {"w": "in", "s": 5.84, "e": 6.019},
    {"w": "the", "s": 6.019, "e": 6.198},
    {"w": "bathtub.", "s": 6.198, "e": 6.51},
    {"w": "Then", "s": 6.93, "e": 7.115},
    {"w": "he", "s": 7.115, "e": 7.301},
    {"w": "wore", "s": 7.301, "e": 7.486},
    {"w": "a", "s": 7.486, "e": 7.672},
    {"w": "fish", "s": 7.672, "e": 7.857},
    {"w": "costume!", "s": 7.857, "e": 8.18},
    {"w": "But", "s": 9.17, "e": 9.378},
    {"w": "the", "s": 9.378, "e": 9.587},
    {"w": "goldfish", "s": 9.587, "e": 9.949},
    {"w": "was", "s": 9.949, "e": 10.157},
    {"w": "winning.", "s": 10.157, "e": 10.52},
    {"w": "So", "s": 10.88, "e": 11.064},
    {"w": "I", "s": 11.064, "e": 11.247},
    {"w": "gave", "s": 11.247, "e": 11.431},
    {"w": "the", "s": 11.431, "e": 11.614},
    {"w": "fish", "s": 11.614, "e": 11.798},
    {"w": "a", "s": 11.798, "e": 11.981},
    {"w": "tiny", "s": 11.981, "e": 12.301},
    {"w": "spiked", "s": 12.301, "e": 12.62},
    {"w": "collar.", "s": 12.62, "e": 12.94},
    {"w": "Tank", "s": 13.55, "e": 13.772},
    {"w": "went", "s": 13.772, "e": 13.994},
    {"w": "completely", "s": 13.994, "e": 14.708},
    {"w": "still.", "s": 14.708, "e": 14.93},
    {"w": "He", "s": 15.41, "e": 15.574},
    {"w": "looked", "s": 15.574, "e": 15.859},
    {"w": "at", "s": 15.859, "e": 16.023},
    {"w": "the", "s": 16.023, "e": 16.186},
    {"w": "fish.", "s": 16.186, "e": 16.35},
    {"w": "The", "s": 16.8, "e": 16.972},
    {"w": "fish", "s": 16.972, "e": 17.145},
    {"w": "looked", "s": 17.145, "e": 17.445},
    {"w": "at", "s": 17.445, "e": 17.618},
    {"w": "him.", "s": 17.618, "e": 17.79},
    {"w": "Then", "s": 18.71, "e": 18.949},
    {"w": "Tank", "s": 18.949, "e": 19.187},
    {"w": "gave", "s": 19.187, "e": 19.426},
    {"w": "one", "s": 19.426, "e": 19.664},
    {"w": "tiny,", "s": 19.664, "e": 20.079},
    {"w": "respectful", "s": 20.079, "e": 20.671},
    {"w": "nod.", "s": 20.671, "e": 20.91},
    {"w": "I", "s": 21.77, "e": 21.992},
    {"w": "think", "s": 21.992, "e": 22.213},
    {"w": "they", "s": 22.213, "e": 22.435},
    {"w": "are", "s": 22.435, "e": 22.657},
    {"w": "friends", "s": 22.657, "e": 22.878},
    {"w": "now.", "s": 22.878, "e": 23.1}
  ]
};
