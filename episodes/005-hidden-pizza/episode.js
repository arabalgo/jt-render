window.EPISODE = {
  "title": "Hidden Pizza",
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
      "at": [14, 2]
    },
    {
      "type": "shelf",
      "at": [-20, -16]
    },
    {
      "type": "counter",
      "at": [10, -16],
      "w": 16,
      "d": 5,
      "h": 4
    }
  ],
  "scenes": [
    {
      "text": "I locked the fridge… so my dog went on a diet.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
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
          "anim": "idle",
          "face": "smile"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "lookAround",
          "face": "happy"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 3],
          "scale": 2.18,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "wall",
          "at": [-14, -8],
          "size": [7.2, 9, 7.2],
          "kind": "concrete",
          "color": "#d8dde4"
        }
      ],
      "transition": "whip"
    },
    {
      "text": "But I found pizza behind the couch cushion!",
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
          "at": [8, 4],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "gift",
          "at": [-1, 6],
          "y": 1
        }
      ]
    },
    {
      "text": "Pizza behind the picture frames!",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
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
          "at": [8, 4],
          "scale": 2.31,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "gift",
          "at": [-4, -14],
          "y": 6
        }
      ]
    },
    {
      "text": "Pizza inside the piano!",
      "cam": { "target": "hero", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "lookAround",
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
          "at": [8, 4],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "gift",
          "at": [2, -2],
          "y": 3
        },
        {
          "type": "wall",
          "at": [2, -4],
          "size": [3.2, 4, 3.2],
          "kind": "concrete",
          "color": "#2b2b2b"
        }
      ]
    },
    {
      "text": "Then I found a secret room under the stairs.",
      "cam": { "target": "hero", "shot": "low", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-12, 4],
          "rot": 0,
          "anim": "walk",
          "face": "nervous",
          "to": [-2, 4]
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
      "text": "A tiny sign said: Tank Cafe.",
      "cam": { "target": "hero", "shot": "medium", "move": "pull", "angle": -20 },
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
          "type": "sign",
          "at": [6, -4],
          "text": "TANK CAFE"
        }
      ]
    },
    {
      "text": "Tank sat at a table with a napkin.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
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
          "at": [4, 0],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": 0.5
        }
      ]
    },
    {
      "text": "He looked at me, very calm.",
      "cam": { "target": "prop:0", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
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
          "at": [4, 0],
          "scale": 2.45,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "Then he slid one slice across the table.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
          "rot": 0,
          "anim": "idle",
          "face": "happy",
          "hold": "gift"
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
          "type": "dog",
          "at": [4, 0],
          "scale": 2.31,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "And he winked.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-2, 6],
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
          "at": [4, 0],
          "scale": 2.58,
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
    {"w": "I", "s": 0.06, "e": 0.256},
    {"w": "locked", "s": 0.256, "e": 0.598},
    {"w": "the", "s": 0.598, "e": 0.794},
    {"w": "fridge…", "s": 0.794, "e": 0.99},
    {"w": "so", "s": 1.39, "e": 1.59},
    {"w": "my", "s": 1.59, "e": 1.79},
    {"w": "dog", "s": 1.79, "e": 1.99},
    {"w": "went", "s": 1.99, "e": 2.19},
    {"w": "on", "s": 2.19, "e": 2.39},
    {"w": "a", "s": 2.39, "e": 2.59},
    {"w": "diet.", "s": 2.59, "e": 2.79},
    {"w": "But", "s": 3.7, "e": 3.894},
    {"w": "I", "s": 3.894, "e": 4.087},
    {"w": "found", "s": 4.087, "e": 4.281},
    {"w": "pizza", "s": 4.281, "e": 4.618},
    {"w": "behind", "s": 4.618, "e": 4.955},
    {"w": "the", "s": 4.955, "e": 5.149},
    {"w": "couch", "s": 5.149, "e": 5.343},
    {"w": "cushion!", "s": 5.343, "e": 5.68},
    {"w": "Pizza", "s": 6.08, "e": 6.404},
    {"w": "behind", "s": 6.404, "e": 6.727},
    {"w": "the", "s": 6.727, "e": 6.913},
    {"w": "picture", "s": 6.913, "e": 7.236},
    {"w": "frames!", "s": 7.236, "e": 7.56},
    {"w": "Pizza", "s": 7.93, "e": 8.38},
    {"w": "inside", "s": 8.38, "e": 8.831},
    {"w": "the", "s": 8.831, "e": 9.09},
    {"w": "piano!", "s": 9.09, "e": 9.54},
    {"w": "Then", "s": 10.32, "e": 10.531},
    {"w": "I", "s": 10.531, "e": 10.742},
    {"w": "found", "s": 10.742, "e": 10.953},
    {"w": "a", "s": 10.953, "e": 11.163},
    {"w": "secret", "s": 11.163, "e": 11.53},
    {"w": "room", "s": 11.53, "e": 11.741},
    {"w": "under", "s": 11.741, "e": 12.108},
    {"w": "the", "s": 12.108, "e": 12.319},
    {"w": "stairs.", "s": 12.319, "e": 12.53},
    {"w": "A", "s": 13.34, "e": 13.568},
    {"w": "tiny", "s": 13.568, "e": 13.964},
    {"w": "sign", "s": 13.964, "e": 14.192},
    {"w": "said:", "s": 14.192, "e": 14.42},
    {"w": "Tank", "s": 14.84, "e": 15.225},
    {"w": "Cafe.", "s": 15.225, "e": 15.61},
    {"w": "Tank", "s": 16.65, "e": 16.839},
    {"w": "sat", "s": 16.839, "e": 17.028},
    {"w": "at", "s": 17.028, "e": 17.216},
    {"w": "a", "s": 17.216, "e": 17.405},
    {"w": "table", "s": 17.405, "e": 17.734},
    {"w": "with", "s": 17.734, "e": 17.923},
    {"w": "a", "s": 17.923, "e": 18.111},
    {"w": "napkin.", "s": 18.111, "e": 18.44},
    {"w": "He", "s": 19.22, "e": 19.415},
    {"w": "looked", "s": 19.415, "e": 19.755},
    {"w": "at", "s": 19.755, "e": 19.95},
    {"w": "me,", "s": 19.95, "e": 20.145},
    {"w": "very", "s": 20.145, "e": 20.485},
    {"w": "calm.", "s": 20.485, "e": 20.68},
    {"w": "Then", "s": 21.38, "e": 21.613},
    {"w": "he", "s": 21.613, "e": 21.846},
    {"w": "slid", "s": 21.846, "e": 22.079},
    {"w": "one", "s": 22.079, "e": 22.312},
    {"w": "slice", "s": 22.312, "e": 22.545},
    {"w": "across", "s": 22.545, "e": 22.951},
    {"w": "the", "s": 22.951, "e": 23.184},
    {"w": "table.", "s": 23.184, "e": 23.59},
    {"w": "And", "s": 24.01, "e": 24.181},
    {"w": "he", "s": 24.181, "e": 24.352},
    {"w": "winked.", "s": 24.352, "e": 24.65}
  ]
};
