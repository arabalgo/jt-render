window.EPISODE = {
  "title": "Snowman",
  "season": "winter",
  "time": "day",
  "weather": "snow",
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
    }
  },
  "world": [
    {
      "type": "ground",
      "at": [0, 0],
      "size": [300, 300],
      "kind": "grass",
      "color": "#f4f8ff"
    },
    {
      "type": "tree",
      "at": [-30, -14],
      "h": 26
    },
    {
      "type": "tree",
      "at": [34, -10],
      "h": 24
    },
    {
      "type": "tree",
      "at": [-48, -30],
      "h": 28
    },
    {
      "type": "house",
      "at": [0, -34],
      "w": 30,
      "d": 16,
      "h": 14
    },
    {
      "type": "tree",
      "at": [20, -24],
      "h": 22
    }
  ],
  "scenes": [
    {
      "text": "I built a snowman.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "cheer",
          "face": "happy"
        }
      ],
      "props": [
        {
          "type": "orb",
          "at": [-2, 6],
          "y": 1,
          "scale": 1.6,
          "color": "#ffffff"
        },
        {
          "type": "orb",
          "at": [-2, 6],
          "y": 3,
          "scale": 1.1,
          "color": "#ffffff"
        }
      ],
      "transition": "whip"
    },
    {
      "text": "My dog built a bigger one!",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "scared",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [16, 2],
          "scale": 2.31,
          "anim": "walk",
          "color": "#b06a3b",
          "to": [10, 2]
        },
        {
          "type": "orb",
          "at": [-2, 6],
          "y": 1,
          "scale": 1.6,
          "color": "#ffffff"
        },
        {
          "type": "orb",
          "at": [-2, 6],
          "y": 3,
          "scale": 1.1,
          "color": "#ffffff"
        },
        {
          "type": "orb",
          "at": [14, 0],
          "y": 3,
          "scale": 4,
          "color": "#ffffff"
        }
      ]
    },
    {
      "text": "Tank rolled a snowball bigger than the house.",
      "cam": { "target": "prop:0", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "point",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [16, 2],
          "scale": 2.45,
          "anim": "walk",
          "color": "#b06a3b",
          "to": [6, 2]
        },
        {
          "type": "orb",
          "at": [10, 0],
          "y": 4,
          "scale": 6,
          "color": "#ffffff"
        }
      ]
    },
    {
      "text": "He gave it a carrot as big as me.",
      "cam": { "target": "hero", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "point",
          "face": "laugh"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [10, 4],
          "scale": 2.45,
          "anim": "idle",
          "color": "#b06a3b"
        },
        {
          "type": "orb",
          "at": [8, -2],
          "y": 5,
          "scale": 6,
          "color": "#ffffff"
        },
        {
          "type": "wall",
          "at": [8, 1],
          "size": [1, 1, 6],
          "kind": "dirt",
          "color": "#f08a2a",
          "y": 7
        }
      ]
    },
    {
      "text": "The neighbors clapped.",
      "cam": { "target": "prop:0", "shot": "low", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "cheer",
          "face": "happy"
        },
        {
          "id": "neighbor",
          "at": [-18, 10],
          "rot": 90,
          "anim": "cheer",
          "face": "happy"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [10, 4],
          "scale": 2.45,
          "anim": "hop",
          "color": "#b06a3b"
        },
        {
          "type": "orb",
          "at": [8, -2],
          "y": 5,
          "scale": 6,
          "color": "#ffffff"
        }
      ]
    },
    {
      "text": "Then the snowman blinked.",
      "cam": {
        "pos": [-4, 6, 22],
        "pos2": [4, 8, 18],
        "look": [8, 7, -2],
        "look2": [8, 7, -2]
      },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "orb",
          "at": [8, -2],
          "y": 5,
          "scale": 6,
          "color": "#ffffff"
        },
        {
          "type": "orb",
          "at": [8, 1],
          "y": 8,
          "scale": 0.5,
          "color": "#111111"
        }
      ]
    },
    {
      "text": "It turned and looked at me.",
      "cam": { "target": "hero", "shot": "close", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "idle",
          "face": "scared"
        }
      ],
      "props": [
        {
          "type": "orb",
          "at": [8, -2],
          "y": 5,
          "scale": 6,
          "color": "#ffffff"
        }
      ]
    },
    {
      "text": "I screamed.",
      "cam": { "target": "hero", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "panic",
          "face": "scared"
        }
      ],
      "props": [
        {
          "type": "orb",
          "at": [2, -2],
          "y": 5,
          "scale": 6,
          "color": "#ffffff"
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "The snowman opened its belly.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "cower",
          "face": "scared"
        }
      ],
      "props": [
        {
          "type": "orb",
          "at": [2, -2],
          "y": 5,
          "scale": 6,
          "color": "#ffffff"
        }
      ],
      "fx": [
        "shake"
      ]
    },
    {
      "text": "And inside sat Tank, wearing his collar.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [2, 4],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        },
        {
          "type": "orb",
          "at": [2, -4],
          "y": 4,
          "scale": 5,
          "color": "#ffffff"
        }
      ]
    },
    {
      "text": "He gave me a thumbs up.",
      "cam": { "target": "prop:0", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-8, 6],
          "rot": 0,
          "anim": "facepalm",
          "face": "laugh"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [2, 4],
          "scale": 2.65,
          "anim": "hop",
          "color": "#b06a3b"
        },
        {
          "type": "orb",
          "at": [2, -4],
          "y": 4,
          "scale": 5,
          "color": "#ffffff"
        }
      ],
      "hold": 1.4
    }
  ],
  "audioOffset": 0,
  "audio": "voice.mp3",
  "words": [
    {"w": "I", "s": 0.03, "e": 0.243},
    {"w": "built", "s": 0.243, "e": 0.456},
    {"w": "a", "s": 0.456, "e": 0.669},
    {"w": "snowman.", "s": 0.669, "e": 1.04},
    {"w": "My", "s": 1.45, "e": 1.635},
    {"w": "dog", "s": 1.635, "e": 1.821},
    {"w": "built", "s": 1.821, "e": 2.006},
    {"w": "a", "s": 2.006, "e": 2.192},
    {"w": "bigger", "s": 2.192, "e": 2.515},
    {"w": "one!", "s": 2.515, "e": 2.7},
    {"w": "Tank", "s": 3.56, "e": 3.75},
    {"w": "rolled", "s": 3.75, "e": 4.08},
    {"w": "a", "s": 4.08, "e": 4.27},
    {"w": "snowball", "s": 4.27, "e": 4.6},
    {"w": "bigger", "s": 4.6, "e": 4.931},
    {"w": "than", "s": 4.931, "e": 5.12},
    {"w": "the", "s": 5.12, "e": 5.31},
    {"w": "house.", "s": 5.31, "e": 5.5},
    {"w": "He", "s": 5.92, "e": 6.07},
    {"w": "gave", "s": 6.07, "e": 6.22},
    {"w": "it", "s": 6.22, "e": 6.37},
    {"w": "a", "s": 6.37, "e": 6.52},
    {"w": "carrot", "s": 6.52, "e": 6.78},
    {"w": "as", "s": 6.78, "e": 6.93},
    {"w": "big", "s": 6.93, "e": 7.08},
    {"w": "as", "s": 7.08, "e": 7.23},
    {"w": "me.", "s": 7.23, "e": 7.38},
    {"w": "The", "s": 7.65, "e": 7.84},
    {"w": "neighbors", "s": 7.84, "e": 8.17},
    {"w": "clapped.", "s": 8.17, "e": 8.5},
    {"w": "Then", "s": 9.2, "e": 9.428},
    {"w": "the", "s": 9.428, "e": 9.656},
    {"w": "snowman", "s": 9.656, "e": 10.053},
    {"w": "blinked.", "s": 10.053, "e": 10.45},
    {"w": "It", "s": 10.87, "e": 11.041},
    {"w": "turned", "s": 11.041, "e": 11.339},
    {"w": "and", "s": 11.339, "e": 11.51},
    {"w": "looked", "s": 11.51, "e": 11.808},
    {"w": "at", "s": 11.808, "e": 11.979},
    {"w": "me.", "s": 11.979, "e": 12.15},
    {"w": "I", "s": 12.4, "e": 12.637},
    {"w": "screamed.", "s": 12.637, "e": 13.05},
    {"w": "The", "s": 13.82, "e": 14.0},
    {"w": "snowman", "s": 14.0, "e": 14.312},
    {"w": "opened", "s": 14.312, "e": 14.758},
    {"w": "its", "s": 14.758, "e": 14.937},
    {"w": "belly.", "s": 14.937, "e": 15.25},
    {"w": "And", "s": 15.65, "e": 15.916},
    {"w": "inside", "s": 15.916, "e": 16.378},
    {"w": "sat", "s": 16.378, "e": 16.644},
    {"w": "Tank,", "s": 16.644, "e": 16.91},
    {"w": "wearing", "s": 17.06, "e": 17.394},
    {"w": "his", "s": 17.394, "e": 17.586},
    {"w": "collar.", "s": 17.586, "e": 17.92},
    {"w": "He", "s": 18.71, "e": 18.89},
    {"w": "gave", "s": 18.89, "e": 19.07},
    {"w": "me", "s": 19.07, "e": 19.25},
    {"w": "a", "s": 19.25, "e": 19.43},
    {"w": "thumbs", "s": 19.43, "e": 19.61},
    {"w": "up.", "s": 19.61, "e": 19.79}
  ]
};
