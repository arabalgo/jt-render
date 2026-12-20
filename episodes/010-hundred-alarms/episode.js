window.EPISODE = {
  "title": "Hundred Alarms",
  "season": "summer",
  "time": "night",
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
      "type": "bench",
      "at": [-8, 0]
    }
  ],
  "scenes": [
    {
      "text": "I set one hundred alarms… and my dog turned them all off!",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-12, 4],
          "rot": 0,
          "anim": "cower",
          "face": "scared"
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
          "type": "ball",
          "at": [-14, 2],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [-10, 5],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [-6, 8],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [-2, 2],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [2, 5],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [6, 8],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [10, 2],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [14, 5],
          "scale": 0.8,
          "anim": "hop"
        }
      ],
      "transition": "whip"
    },
    {
      "text": "At three AM every clock rang at once.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 4],
          "rot": 0,
          "anim": "cower",
          "face": "scared"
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
          "at": [8, 4],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "ball",
          "at": [-14, 2],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [-10, 5],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [-6, 8],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [-2, 2],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [2, 5],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [6, 8],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [10, 2],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [14, 5],
          "scale": 0.8,
          "anim": "hop"
        }
      ],
      "fx": [
        "rumble"
      ]
    },
    {
      "text": "Tank swallowed one.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 4],
          "rot": 0,
          "anim": "cower",
          "face": "scared"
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
          "at": [3, 4],
          "scale": 2.45,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "ball",
          "at": [-14, 2],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [-10, 5],
          "scale": 0.8,
          "anim": "hop"
        },
        {
          "type": "ball",
          "at": [-6, 8],
          "scale": 0.8,
          "anim": "hop"
        }
      ]
    },
    {
      "text": "Burp!",
      "cam": { "target": "prop:0", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 4],
          "rot": 0,
          "anim": "idle",
          "face": "laugh"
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
          "at": [3, 4],
          "scale": 2.65,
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
      "text": "Then he carried a bag full of clocks.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 4],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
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
          "at": [6, 4],
          "scale": 2.31,
          "anim": "walk",
          "color": "#b06a3b",
          "tank": true,
          "to": [-4, 8]
        },
        {
          "type": "gift",
          "at": [0, 5],
          "y": 3
        }
      ]
    },
    {
      "text": "He buried them in the garden.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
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
          "at": [0, 10],
          "scale": 2.31,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "ball",
          "at": [4, 12],
          "color": "#ff7ab0",
          "scale": 1.2
        }
      ],
      "time": "day"
    },
    {
      "text": "The garden started ringing!",
      "cam": { "target": "hero", "shot": "close", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-6, 8],
          "rot": 0,
          "anim": "point",
          "face": "shock"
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
          "at": [6, 10],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "ball",
          "at": [4, 12],
          "color": "#ff7ab0",
          "scale": 1.2
        }
      ],
      "time": "day",
      "fx": [
        "shake"
      ]
    },
    {
      "text": "Flowers jumped up and down.",
      "cam": { "target": "hero", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-6, 8],
          "rot": 0,
          "anim": "cheer",
          "face": "laugh"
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
          "at": [6, 10],
          "scale": 2.31,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "ball",
          "at": [2, 12],
          "y": 0,
          "anim": "hop",
          "color": "#ff7ab0",
          "scale": 1.2
        }
      ],
      "time": "day"
    },
    {
      "text": "Finally I fell asleep.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 4],
          "rot": 0,
          "anim": "lie",
          "face": "happy"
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
          "at": [6, 4],
          "scale": 2.04,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "Peaceful.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 4],
          "rot": 0,
          "anim": "lie",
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
          "at": [6, 4],
          "scale": 2.04,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "Then Tank took out one tiny bell and rang it in my ear.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 4],
          "rot": 0,
          "anim": "lie",
          "face": "shock"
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
          "at": [0, 4],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "ball",
          "at": [-2, 4],
          "y": 2,
          "scale": 0.6,
          "anim": "hop"
        }
      ],
      "fx": [
        "shake"
      ],
      "hold": 1.3
    }
  ],
  "audioOffset": 0,
  "audio": "voice.mp3",
  "words": [
    {"w": "I", "s": 0.05, "e": 0.234},
    {"w": "set", "s": 0.234, "e": 0.417},
    {"w": "one", "s": 0.417, "e": 0.601},
    {"w": "hundred", "s": 0.601, "e": 0.92},
    {"w": "alarms…", "s": 0.92, "e": 1.24},
    {"w": "and", "s": 2.12, "e": 2.296},
    {"w": "my", "s": 2.296, "e": 2.471},
    {"w": "dog", "s": 2.471, "e": 2.647},
    {"w": "turned", "s": 2.647, "e": 2.953},
    {"w": "them", "s": 2.953, "e": 3.129},
    {"w": "all", "s": 3.129, "e": 3.304},
    {"w": "off!", "s": 3.304, "e": 3.48},
    {"w": "At", "s": 4.42, "e": 4.626},
    {"w": "three", "s": 4.626, "e": 4.831},
    {"w": "AM", "s": 4.831, "e": 5.037},
    {"w": "every", "s": 5.037, "e": 5.547},
    {"w": "clock", "s": 5.547, "e": 5.753},
    {"w": "rang", "s": 5.753, "e": 5.959},
    {"w": "at", "s": 5.959, "e": 6.164},
    {"w": "once.", "s": 6.164, "e": 6.37},
    {"w": "Tank", "s": 7.13, "e": 7.358},
    {"w": "swallowed", "s": 7.358, "e": 7.922},
    {"w": "one.", "s": 7.922, "e": 8.15},
    {"w": "Burp!", "s": 8.43, "e": 8.82},
    {"w": "Then", "s": 9.66, "e": 9.852},
    {"w": "he", "s": 9.852, "e": 10.044},
    {"w": "carried", "s": 10.044, "e": 10.379},
    {"w": "a", "s": 10.379, "e": 10.571},
    {"w": "bag", "s": 10.571, "e": 10.763},
    {"w": "full", "s": 10.763, "e": 10.956},
    {"w": "of", "s": 10.956, "e": 11.148},
    {"w": "clocks.", "s": 11.148, "e": 11.34},
    {"w": "He", "s": 11.83, "e": 11.989},
    {"w": "buried", "s": 11.989, "e": 12.266},
    {"w": "them", "s": 12.266, "e": 12.425},
    {"w": "in", "s": 12.425, "e": 12.584},
    {"w": "the", "s": 12.584, "e": 12.743},
    {"w": "garden.", "s": 12.743, "e": 13.02},
    {"w": "The", "s": 13.63, "e": 13.831},
    {"w": "garden", "s": 13.831, "e": 14.181},
    {"w": "started", "s": 14.181, "e": 14.53},
    {"w": "ringing!", "s": 14.53, "e": 14.88},
    {"w": "Flowers", "s": 15.6, "e": 15.979},
    {"w": "jumped", "s": 15.979, "e": 16.357},
    {"w": "up", "s": 16.357, "e": 16.575},
    {"w": "and", "s": 16.575, "e": 16.792},
    {"w": "down.", "s": 16.792, "e": 17.01},
    {"w": "Finally", "s": 18.18, "e": 18.746},
    {"w": "I", "s": 18.746, "e": 18.975},
    {"w": "fell", "s": 18.975, "e": 19.203},
    {"w": "asleep.", "s": 19.203, "e": 19.6},
    {"w": "Peaceful.", "s": 20.71, "e": 21.27},
    {"w": "Then", "s": 21.88, "e": 22.084},
    {"w": "Tank", "s": 22.084, "e": 22.288},
    {"w": "took", "s": 22.288, "e": 22.491},
    {"w": "out", "s": 22.491, "e": 22.695},
    {"w": "one", "s": 22.695, "e": 22.899},
    {"w": "tiny", "s": 22.899, "e": 23.254},
    {"w": "bell", "s": 23.254, "e": 23.457},
    {"w": "and", "s": 23.457, "e": 23.661},
    {"w": "rang", "s": 23.661, "e": 23.865},
    {"w": "it", "s": 23.865, "e": 24.069},
    {"w": "in", "s": 24.069, "e": 24.272},
    {"w": "my", "s": 24.272, "e": 24.476},
    {"w": "ear.", "s": 24.476, "e": 24.68}
  ]
};
