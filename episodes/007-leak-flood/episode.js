window.EPISODE = {
  "title": "Leak Flood",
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
      "at": [14, 4]
    },
    {
      "type": "counter",
      "at": [-14, -16],
      "w": 14,
      "d": 5,
      "h": 4
    },
    {
      "type": "ground",
      "at": [0, 0],
      "size": [120, 80],
      "kind": "water",
      "y": -1,
      "id": "flood",
      "layer": 4
    }
  ],
  "scenes": [
    {
      "text": "I fixed one tiny leak… and flooded the house!",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "panic",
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
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "transition": "whip",
      "lift": {
        "flood": [0, 1.6, 0.2, 1.0]
      }
    },
    {
      "text": "I plugged the pipe with gum.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "determined"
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
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "wall",
          "at": [-8, -8],
          "size": [1, 6, 1],
          "kind": "concrete"
        }
      ]
    },
    {
      "text": "Pop!",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "fallDown",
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
          "at": [6, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "fx": [
        "shake"
      ],
      "lift": {
        "flood": [1.6, 2.0, 0.2, 1.0]
      }
    },
    {
      "text": "Water filled the living room.",
      "cam": { "target": "hero", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "panic",
          "face": "shock",
          "y": 0.4
        },
        {
          "id": "girl",
          "at": [-21, -10],
          "rot": 56,
          "anim": "lookAround",
          "face": "smug"
        },
        {
          "id": "grandma",
          "at": [21, -11],
          "rot": -54,
          "anim": "wave",
          "face": "smile"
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
      ],
      "lift": {
        "flood": [2.0, 3.2, 0.1, 1.0]
      }
    },
    {
      "text": "The sofa floated away.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "tiltUp", "angle": 20 },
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
          "at": [6, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        },
        {
          "type": "bench",
          "at": [-2, 10],
          "to": [-14, 10],
          "y": 3,
          "anim": "float"
        }
      ],
      "lift": {
        "flood": [3.2, 3.6, 0, 1]
      }
    },
    {
      "text": "The neighbors arrived with floaties!",
      "cam": { "target": "hero", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "shock",
          "y": 1
        },
        {
          "id": "neighbor",
          "at": [-12, 8],
          "rot": 90,
          "anim": "wave",
          "face": "happy",
          "y": 1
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
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "lift": {
        "flood": [3.6, 3.8, 0, 1]
      }
    },
    {
      "text": "Everyone cheered.",
      "cam": { "target": "hero", "shot": "close", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "cheer",
          "face": "happy",
          "y": 1
        },
        {
          "id": "neighbor",
          "at": [-12, 8],
          "rot": 90,
          "anim": "cheer",
          "face": "happy",
          "y": 1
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
          "scale": 2.31,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "Tank opened a juice bar on a floating door.",
      "cam": { "target": "prop:0", "shot": "high", "move": "orbit", "angle": -20 },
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
          "at": [4, 4],
          "scale": 2.45,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true,
          "y": 2
        },
        {
          "type": "wall",
          "at": [4, 4],
          "size": [6, 0.6, 4],
          "kind": "wood",
          "y": 1.3
        }
      ]
    },
    {
      "text": "I held onto the fridge.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "hold",
          "face": "scared",
          "y": 1.6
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
          "type": "wall",
          "at": [-4, 3],
          "y": 0.8,
          "size": [7.2, 9, 7.2],
          "kind": "concrete",
          "color": "#d8dde4"
        }
      ]
    },
    {
      "text": "Then the water slowly drained.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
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
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "lift": {
        "flood": [3.8, 0.4, 0, 1]
      }
    },
    {
      "text": "Gurgle, gurgle.",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "lookAround",
          "face": "nervous"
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
          "at": [6, 3],
          "scale": 2.31,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "Tank handed me a tiny umbrella.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "sad",
          "hold": "cup"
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
      "props": [
        {
          "type": "dog",
          "at": [2, 3],
          "scale": 2.45,
          "anim": "hop",
          "color": "#b06a3b",
          "tank": true
        }
      ]
    },
    {
      "text": "And the bill.",
      "cam": { "target": "hero", "shot": "low", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "facepalm",
          "face": "sad",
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
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "tank": true
        }
      ],
      "hold": 1.3
    }
  ],
  "audioOffset": 0,
  "audio": "voice.mp3",
  "words": [
    {"w": "I", "s": 0.05, "e": 0.289},
    {"w": "fixed", "s": 0.289, "e": 0.705},
    {"w": "one", "s": 0.705, "e": 0.945},
    {"w": "tiny", "s": 0.945, "e": 1.361},
    {"w": "leak…", "s": 1.361, "e": 1.6},
    {"w": "and", "s": 2.32, "e": 2.535},
    {"w": "flooded", "s": 2.535, "e": 2.91},
    {"w": "the", "s": 2.91, "e": 3.125},
    {"w": "house!", "s": 3.125, "e": 3.34},
    {"w": "I", "s": 4.17, "e": 4.367},
    {"w": "plugged", "s": 4.367, "e": 4.711},
    {"w": "the", "s": 4.711, "e": 4.908},
    {"w": "pipe", "s": 4.908, "e": 5.105},
    {"w": "with", "s": 5.105, "e": 5.303},
    {"w": "gum.", "s": 5.303, "e": 5.5},
    {"w": "Pop!", "s": 5.96, "e": 6.34},
    {"w": "Water", "s": 7.04, "e": 7.329},
    {"w": "filled", "s": 7.329, "e": 7.618},
    {"w": "the", "s": 7.618, "e": 7.785},
    {"w": "living", "s": 7.785, "e": 8.074},
    {"w": "room.", "s": 8.074, "e": 8.24},
    {"w": "The", "s": 8.68, "e": 8.878},
    {"w": "sofa", "s": 8.878, "e": 9.222},
    {"w": "floated", "s": 9.222, "e": 9.566},
    {"w": "away.", "s": 9.566, "e": 9.91},
    {"w": "The", "s": 10.54, "e": 10.742},
    {"w": "neighbors", "s": 10.742, "e": 11.094},
    {"w": "arrived", "s": 11.094, "e": 11.596},
    {"w": "with", "s": 11.596, "e": 11.798},
    {"w": "floaties!", "s": 11.798, "e": 12.15},
    {"w": "Everyone", "s": 13.06, "e": 13.583},
    {"w": "cheered.", "s": 13.583, "e": 13.95},
    {"w": "Tank", "s": 14.4, "e": 14.579},
    {"w": "opened", "s": 14.579, "e": 15.024},
    {"w": "a", "s": 15.024, "e": 15.203},
    {"w": "juice", "s": 15.203, "e": 15.382},
    {"w": "bar", "s": 15.382, "e": 15.561},
    {"w": "on", "s": 15.561, "e": 15.74},
    {"w": "a", "s": 15.74, "e": 15.919},
    {"w": "floating", "s": 15.919, "e": 16.231},
    {"w": "door.", "s": 16.231, "e": 16.41},
    {"w": "I", "s": 17.04, "e": 17.221},
    {"w": "held", "s": 17.221, "e": 17.402},
    {"w": "onto", "s": 17.402, "e": 17.718},
    {"w": "the", "s": 17.718, "e": 17.899},
    {"w": "fridge.", "s": 17.899, "e": 18.08},
    {"w": "Then", "s": 18.55, "e": 18.76},
    {"w": "the", "s": 18.76, "e": 18.971},
    {"w": "water", "s": 18.971, "e": 19.337},
    {"w": "slowly", "s": 19.337, "e": 19.704},
    {"w": "drained.", "s": 19.704, "e": 20.07},
    {"w": "Gurgle,", "s": 21.24, "e": 21.73},
    {"w": "gurgle.", "s": 21.73, "e": 22.22},
    {"w": "Tank", "s": 23.27, "e": 23.472},
    {"w": "handed", "s": 23.472, "e": 23.823},
    {"w": "me", "s": 23.823, "e": 24.025},
    {"w": "a", "s": 24.025, "e": 24.227},
    {"w": "tiny", "s": 24.227, "e": 24.579},
    {"w": "umbrella.", "s": 24.579, "e": 25.08},
    {"w": "And", "s": 26.12, "e": 26.34},
    {"w": "the", "s": 26.34, "e": 26.56},
    {"w": "bill.", "s": 26.56, "e": 26.78}
  ]
};
