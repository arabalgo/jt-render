window.EPISODE = {
  "title": "Dog Show",
  "season": "summer",
  "time": "day",
  "weather": "clear",
  "base": "empty",
  "captionStyle": "word",
  "cast": {
    "judge": {
      "name": "Judge",
      "skin": "#f0c29a",
      "tall": false,
      "shirt": { "color": "#222831", "pattern": "plain", "style": "suit", "tie": "#c0392b", "tee": "#ffffff" },
      "pants": { "color": "#222831", "shoe": "#111111" },
      "hair": { "style": "swoop", "color": "#555555" },
      "hat": { "style": "none" },
      "face": { "eyes": "glasses", "beard": null }
    }
  },
  "world": [
    {
      "type": "ground",
      "at": [0, 0],
      "size": [260, 260],
      "kind": "grass"
    },
    {
      "type": "ground",
      "at": [0, 0],
      "size": [40, 26],
      "kind": "tiles",
      "layer": 2
    },
    {
      "type": "wall",
      "at": [0, -16],
      "size": [34, 1.6, 8],
      "kind": "wood"
    },
    {
      "type": "sign",
      "at": [-10, -14],
      "text": "DOG SHOW",
      "h": 9
    },
    {
      "type": "crate",
      "at": [5, -10.5],
      "h": 3.6,
      "color": "#f2c230"
    },
    {
      "type": "bench",
      "at": [-16, -22]
    },
    {
      "type": "bench",
      "at": [-8, -22]
    },
    {
      "type": "bench",
      "at": [0, -22]
    },
    {
      "type": "bench",
      "at": [8, -22]
    },
    {
      "type": "bench",
      "at": [16, -22]
    },
    {
      "type": "tree",
      "at": [-34, -20],
      "h": 24
    },
    {
      "type": "tree",
      "at": [36, -18],
      "h": 22
    },
    {
      "type": "flowers",
      "at": [-20, 12],
      "size": [6, 6]
    },
    {
      "type": "flowers",
      "at": [22, 13],
      "size": [6, 6]
    },
    {
      "type": "bush",
      "at": [-28, 6]
    },
    {
      "type": "bush",
      "at": [30, 5]
    },
    {
      "type": "building",
      "at": [-60, -70],
      "h": 20,
      "w": 30,
      "d": 20
    },
    {
      "type": "building",
      "at": [50, -80],
      "h": 24,
      "w": 28,
      "d": 20
    }
  ],
  "scenes": [
    {
      "text": "My dog just won the dog show…",
      "cam": { "target": "prop:0", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-5, 3],
          "rot": 0,
          "anim": "cheer",
          "face": "happy"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, -10.5],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "y": 3.6
        }
      ],
      "transition": "whip"
    },
    {
      "text": "without opening his eyes!",
      "cam": { "target": "prop:0", "shot": "close", "move": "push" },
      "props": [
        {
          "type": "dog",
          "at": [5, -10.5],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "y": 3.6
        }
      ]
    },
    {
      "text": "I trained him every single day.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": 15 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 3],
          "rot": 0,
          "anim": "point",
          "face": "determined",
          "talk": true
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "He slept every single day.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "orbit", "angle": -25 },
      "actors": [
        {
          "id": "hero",
          "at": [-6, 4],
          "rot": 0,
          "anim": "facepalm",
          "face": "sad"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [3, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "scaleTo": 2.04,
          "scaleAt": 0.3
        }
      ]
    },
    {
      "text": "Then I waved a steak at him.",
      "cam": { "target": "hero", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-3, 3],
          "rot": 0,
          "anim": "wave",
          "face": "smug",
          "hold": "gift"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "He grabbed it. Still asleep!",
      "cam": { "target": "prop:0", "shot": "close", "move": "crash" },
      "actors": [
        {
          "id": "hero",
          "at": [-3, 3],
          "rot": 0,
          "anim": "give",
          "face": "shock",
          "hold": "gift"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [3, 3],
          "scale": 2.58,
          "anim": "hop",
          "color": "#b06a3b"
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "Other dogs jumped through hoops.",
      "cam": {
        "pos": [-2, 7, 26],
        "pos2": [4, 6, 24],
        "look": [0, 3, 0],
        "look2": [2, 3, 0]
      },
      "props": [
        {
          "type": "dog",
          "at": [-12, 0],
          "scale": 2.04,
          "anim": "hop",
          "color": "#d9a066"
        },
        {
          "type": "dog",
          "at": [-4, -3],
          "scale": 2.04,
          "anim": "hop",
          "color": "#2f2f2f"
        },
        {
          "type": "dog",
          "at": [6, 0],
          "scale": 2.04,
          "anim": "hop",
          "color": "#f2f2f2"
        },
        {
          "type": "dog",
          "at": [14, -3],
          "scale": 2.04,
          "anim": "hop",
          "color": "#8a8a8a"
        }
      ]
    },
    {
      "text": "Tank snored on the mat.",
      "cam": { "target": "prop:0", "shot": "low", "move": "tiltUp" },
      "props": [
        {
          "type": "dog",
          "at": [0, 2],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "scaleTo": 2.45,
          "scaleAt": 0.4
        }
      ]
    },
    {
      "text": "The judge cried: perfect calm!",
      "cam": { "target": "judge", "shot": "medium", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "judge",
          "at": [-3, 3],
          "rot": 0,
          "anim": "cheer",
          "face": "happy",
          "talk": true
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "A blue ribbon for the sleeper.",
      "cam": { "target": "judge", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "judge",
          "at": [-3, 3],
          "rot": 60,
          "anim": "give",
          "face": "smile",
          "hold": "gift"
        },
        {
          "id": "hero",
          "at": [-9, 5],
          "rot": 0,
          "anim": "shrug",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [3, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "Then every dog lay down.",
      "cam": {
        "pos": [0, 9, 26],
        "pos2": [-4, 8, 24],
        "look": [0, 2, 0],
        "look2": [0, 2, 0]
      },
      "props": [
        {
          "type": "dog",
          "at": [-12, 0],
          "scale": 1.77,
          "anim": "idle",
          "color": "#d9a066"
        },
        {
          "type": "dog",
          "at": [-4, -3],
          "scale": 1.77,
          "anim": "idle",
          "color": "#2f2f2f"
        },
        {
          "type": "dog",
          "at": [6, 0],
          "scale": 1.77,
          "anim": "idle",
          "color": "#f2f2f2"
        },
        {
          "type": "dog",
          "at": [14, -3],
          "scale": 1.77,
          "anim": "idle",
          "color": "#8a8a8a"
        }
      ]
    },
    {
      "text": "The whole hall fell asleep.",
      "cam": {
        "target": [0, 0, -4],
        "shot": "high",
        "move": "orbit"
      },
      "actors": [
        {
          "id": "kid1",
          "at": [-14, -18],
          "rot": 0,
          "anim": "lie"
        },
        {
          "id": "kid2",
          "at": [-6, -18],
          "rot": 0,
          "anim": "lie"
        },
        {
          "id": "kid3",
          "at": [2, -18],
          "rot": 0,
          "anim": "lie"
        },
        {
          "id": "kid4",
          "at": [10, -18],
          "rot": 0,
          "anim": "lie"
        },
        {
          "id": "judge",
          "at": [-2, 2],
          "rot": 0,
          "anim": "lie"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "And I was the only one awake.",
      "cam": { "target": "hero", "shot": "close", "move": "push" },
      "actors": [
        {
          "id": "hero",
          "at": [0, 3],
          "rot": 0,
          "anim": "lookAround",
          "face": "nervous"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "Tank opened one eye… and pushed the trophy to me.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [0, 4],
          "rot": 0,
          "anim": "nod",
          "face": "happy"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [8, 2],
          "scale": 2.31,
          "anim": "walk",
          "color": "#b06a3b",
          "to": [3, 2],
          "until": 0.7
        }
      ]
    },
    {
      "text": "Then he slept on my shoe.",
      "cam": { "target": "hero", "shot": "medium", "move": "pull", "angle": 25 },
      "actors": [
        {
          "id": "hero",
          "at": [0, 4],
          "rot": 0,
          "anim": "idle",
          "face": "smile"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [2.2, 4.2],
          "scale": 2.04,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ],
      "hold": 1.4
    }
  ],
  "audioOffset": 0,
  "audio": "voice.mp3",
  "words": [
    {"w": "My", "s": 0.06, "e": 0.27},
    {"w": "dog", "s": 0.27, "e": 0.48},
    {"w": "just", "s": 0.48, "e": 0.69},
    {"w": "won", "s": 0.69, "e": 0.9},
    {"w": "the", "s": 0.9, "e": 1.11},
    {"w": "dog", "s": 1.11, "e": 1.32},
    {"w": "show…", "s": 1.32, "e": 1.53},
    {"w": "without", "s": 1.95, "e": 2.263},
    {"w": "opening", "s": 2.263, "e": 2.71},
    {"w": "his", "s": 2.71, "e": 2.89},
    {"w": "eyes!", "s": 2.89, "e": 3.07},
    {"w": "I", "s": 3.62, "e": 3.802},
    {"w": "trained", "s": 3.802, "e": 4.118},
    {"w": "him", "s": 4.118, "e": 4.3},
    {"w": "every", "s": 4.3, "e": 4.752},
    {"w": "single", "s": 4.752, "e": 5.068},
    {"w": "day.", "s": 5.068, "e": 5.25},
    {"w": "He", "s": 5.76, "e": 5.966},
    {"w": "slept", "s": 5.966, "e": 6.173},
    {"w": "every", "s": 6.173, "e": 6.685},
    {"w": "single", "s": 6.685, "e": 7.044},
    {"w": "day.", "s": 7.044, "e": 7.25},
    {"w": "Then", "s": 7.87, "e": 8.031},
    {"w": "I", "s": 8.031, "e": 8.192},
    {"w": "waved", "s": 8.192, "e": 8.473},
    {"w": "a", "s": 8.473, "e": 8.634},
    {"w": "steak", "s": 8.634, "e": 8.795},
    {"w": "at", "s": 8.795, "e": 8.956},
    {"w": "him.", "s": 8.956, "e": 9.117},
    {"w": "He", "s": 9.117, "e": 9.278},
    {"w": "grabbed", "s": 9.278, "e": 9.559},
    {"w": "it.", "s": 9.559, "e": 9.72},
    {"w": "Still", "s": 9.87, "e": 10.147},
    {"w": "asleep!", "s": 10.147, "e": 10.63},
    {"w": "Other", "s": 11.4, "e": 11.773},
    {"w": "dogs", "s": 11.773, "e": 11.988},
    {"w": "jumped", "s": 11.988, "e": 12.361},
    {"w": "through", "s": 12.361, "e": 12.576},
    {"w": "hoops.", "s": 12.576, "e": 12.79},
    {"w": "Tank", "s": 13.21, "e": 13.4},
    {"w": "snored", "s": 13.4, "e": 13.73},
    {"w": "on", "s": 13.73, "e": 13.92},
    {"w": "the", "s": 13.92, "e": 14.11},
    {"w": "mat.", "s": 14.11, "e": 14.3},
    {"w": "The", "s": 14.97, "e": 15.223},
    {"w": "judge", "s": 15.223, "e": 15.477},
    {"w": "cried:", "s": 15.477, "e": 15.73},
    {"w": "perfect", "s": 16.21, "e": 16.705},
    {"w": "calm!", "s": 16.705, "e": 16.99},
    {"w": "A", "s": 17.45, "e": 17.628},
    {"w": "blue", "s": 17.628, "e": 17.806},
    {"w": "ribbon", "s": 17.806, "e": 18.115},
    {"w": "for", "s": 18.115, "e": 18.293},
    {"w": "the", "s": 18.293, "e": 18.471},
    {"w": "sleeper.", "s": 18.471, "e": 18.78},
    {"w": "Then", "s": 19.7, "e": 19.884},
    {"w": "every", "s": 19.884, "e": 20.339},
    {"w": "dog", "s": 20.339, "e": 20.523},
    {"w": "lay", "s": 20.523, "e": 20.706},
    {"w": "down.", "s": 20.706, "e": 20.89},
    {"w": "The", "s": 21.44, "e": 21.624},
    {"w": "whole", "s": 21.624, "e": 21.943},
    {"w": "hall", "s": 21.943, "e": 22.127},
    {"w": "fell", "s": 22.127, "e": 22.31},
    {"w": "asleep.", "s": 22.31, "e": 22.63},
    {"w": "And", "s": 22.96, "e": 23.106},
    {"w": "I", "s": 23.106, "e": 23.252},
    {"w": "was", "s": 23.252, "e": 23.399},
    {"w": "the", "s": 23.399, "e": 23.545},
    {"w": "only", "s": 23.545, "e": 23.799},
    {"w": "one", "s": 23.799, "e": 23.946},
    {"w": "awake.", "s": 23.946, "e": 24.2},
    {"w": "Tank", "s": 25.02, "e": 25.212},
    {"w": "opened", "s": 25.212, "e": 25.687},
    {"w": "one", "s": 25.687, "e": 25.878},
    {"w": "eye…", "s": 25.878, "e": 26.07},
    {"w": "and", "s": 26.57, "e": 26.721},
    {"w": "pushed", "s": 26.721, "e": 26.984},
    {"w": "the", "s": 26.984, "e": 27.135},
    {"w": "trophy", "s": 27.135, "e": 27.398},
    {"w": "to", "s": 27.398, "e": 27.549},
    {"w": "me.", "s": 27.549, "e": 27.7},
    {"w": "Then", "s": 28.47, "e": 28.698},
    {"w": "he", "s": 28.698, "e": 28.927},
    {"w": "slept", "s": 28.927, "e": 29.155},
    {"w": "on", "s": 29.155, "e": 29.383},
    {"w": "my", "s": 29.383, "e": 29.612},
    {"w": "shoe.", "s": 29.612, "e": 29.84}
  ]
};
