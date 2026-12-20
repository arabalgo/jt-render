window.EPISODE = {
  "title": "King Taster",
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
      "at": [0, 14],
      "size": [60, 8],
      "kind": "concrete",
      "layer": 2
    },
    {
      "type": "house",
      "at": [0, -26],
      "w": 34,
      "d": 18,
      "h": 16,
      "color": "#f2e2c4"
    },
    {
      "type": "fence",
      "at": [0, 22],
      "length": 70
    },
    {
      "type": "tree",
      "at": [-30, -8],
      "h": 24
    },
    {
      "type": "tree",
      "at": [32, -6],
      "h": 22
    },
    {
      "type": "flowers",
      "at": [-14, 12],
      "size": [6, 6]
    },
    {
      "type": "flowers",
      "at": [16, 12],
      "size": [6, 6]
    },
    {
      "type": "building",
      "at": [-70, -70],
      "h": 22,
      "w": 30,
      "d": 20
    },
    {
      "type": "table",
      "at": [5, 6]
    },
    {
      "type": "crate",
      "at": [12, -2],
      "h": 5,
      "color": "#c0392b"
    }
  ],
  "scenes": [
    {
      "text": "My dog is king for a day… and I must taste everything!",
      "cam": { "target": "prop:0", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "point",
          "face": "nervous"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b",
          "y": 0.6
        }
      ],
      "transition": "whip"
    },
    {
      "text": "Tank pointed at a pizza.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "nervous"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        },
        {
          "type": "gift",
          "at": [0, 8],
          "y": 1
        }
      ]
    },
    {
      "text": "I tasted it.",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "happy",
          "hold": "cup"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "He pointed at soup.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "point",
          "face": "nervous"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "hop",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "I tasted it.",
      "cam": { "target": "hero", "shot": "low", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "nod",
          "face": "smile",
          "hold": "cup"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "Then a cake.",
      "cam": { "target": "hero", "shot": "medium", "move": "pull", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "happy",
          "hold": "gift"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "Then a whole watermelon!",
      "cam": { "target": "hero", "shot": "close", "move": "crash", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "shock",
          "hold": "ball"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "hop",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "The neighbors bowed at the window.",
      "cam": { "target": "prop:0", "shot": "high", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "smug"
        },
        {
          "id": "neighbor",
          "at": [-12, 6],
          "rot": 90,
          "anim": "nod",
          "face": "smile"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "My belly got round.",
      "cam": { "target": "hero", "shot": "wide", "move": "orbit", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "nervous"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "Then rounder.",
      "cam": { "target": "hero", "shot": "medium", "move": "flyby", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "I sank onto the carpet, stuffed.",
      "cam": { "target": "hero", "shot": "close", "move": "push", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "lie",
          "face": "sad"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [6, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "The king was very pleased.",
      "cam": { "target": "prop:0", "shot": "medium", "move": "orbit", "angle": -20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "lie",
          "face": "sad"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [3, 2],
          "scale": 2.58,
          "anim": "idle",
          "color": "#b06a3b"
        }
      ]
    },
    {
      "text": "Then he took off his crown, put it on my head… and ate the last pizza.",
      "cam": { "target": "hero", "shot": "low", "move": "tiltUp", "angle": 20 },
      "actors": [
        {
          "id": "hero",
          "at": [-4, 5],
          "rot": 0,
          "anim": "idle",
          "face": "shock"
        }
      ],
      "props": [
        {
          "type": "dog",
          "at": [5, 3],
          "scale": 2.31,
          "anim": "walk",
          "color": "#b06a3b",
          "to": [0, 8],
          "until": 0.5
        }
      ],
      "hold": 1.4
    }
  ],
  "audioOffset": 0,
  "audio": "voice.mp3",
  "words": [
    {"w": "My", "s": 0.06, "e": 0.261},
    {"w": "dog", "s": 0.261, "e": 0.463},
    {"w": "is", "s": 0.463, "e": 0.664},
    {"w": "king", "s": 0.664, "e": 0.866},
    {"w": "for", "s": 0.866, "e": 1.067},
    {"w": "a", "s": 1.067, "e": 1.269},
    {"w": "day…", "s": 1.269, "e": 1.47},
    {"w": "and", "s": 2.4, "e": 2.552},
    {"w": "I", "s": 2.552, "e": 2.705},
    {"w": "must", "s": 2.705, "e": 2.857},
    {"w": "taste", "s": 2.857, "e": 3.009},
    {"w": "everything!", "s": 3.009, "e": 3.5},
    {"w": "Tank", "s": 4.86, "e": 5.053},
    {"w": "pointed", "s": 5.053, "e": 5.389},
    {"w": "at", "s": 5.389, "e": 5.581},
    {"w": "a", "s": 5.581, "e": 5.774},
    {"w": "pizza.", "s": 5.774, "e": 6.11},
    {"w": "I", "s": 6.78, "e": 6.989},
    {"w": "tasted", "s": 6.989, "e": 7.351},
    {"w": "it.", "s": 7.351, "e": 7.56},
    {"w": "He", "s": 7.93, "e": 8.12},
    {"w": "pointed", "s": 8.12, "e": 8.45},
    {"w": "at", "s": 8.45, "e": 8.64},
    {"w": "soup.", "s": 8.64, "e": 8.83},
    {"w": "I", "s": 9.55, "e": 9.748},
    {"w": "tasted", "s": 9.748, "e": 10.092},
    {"w": "it.", "s": 10.092, "e": 10.29},
    {"w": "Then", "s": 11.37, "e": 11.56},
    {"w": "a", "s": 11.56, "e": 11.75},
    {"w": "cake.", "s": 11.75, "e": 11.94},
    {"w": "Then", "s": 12.78, "e": 12.944},
    {"w": "a", "s": 12.944, "e": 13.107},
    {"w": "whole", "s": 13.107, "e": 13.392},
    {"w": "watermelon!", "s": 13.392, "e": 13.92},
    {"w": "The", "s": 14.73, "e": 14.917},
    {"w": "neighbors", "s": 14.917, "e": 15.243},
    {"w": "bowed", "s": 15.243, "e": 15.569},
    {"w": "at", "s": 15.569, "e": 15.757},
    {"w": "the", "s": 15.757, "e": 15.944},
    {"w": "window.", "s": 15.944, "e": 16.27},
    {"w": "My", "s": 17.13, "e": 17.345},
    {"w": "belly", "s": 17.345, "e": 17.72},
    {"w": "got", "s": 17.72, "e": 17.935},
    {"w": "round.", "s": 17.935, "e": 18.15},
    {"w": "Then", "s": 18.92, "e": 19.208},
    {"w": "rounder.", "s": 19.208, "e": 19.71},
    {"w": "I", "s": 20.27, "e": 20.48},
    {"w": "sank", "s": 20.48, "e": 20.691},
    {"w": "onto", "s": 20.691, "e": 21.057},
    {"w": "the", "s": 21.057, "e": 21.267},
    {"w": "carpet,", "s": 21.267, "e": 21.634},
    {"w": "stuffed.", "s": 21.634, "e": 22.0},
    {"w": "The", "s": 22.72, "e": 22.922},
    {"w": "king", "s": 22.922, "e": 23.124},
    {"w": "was", "s": 23.124, "e": 23.326},
    {"w": "very", "s": 23.326, "e": 23.678},
    {"w": "pleased.", "s": 23.678, "e": 24.03},
    {"w": "Then", "s": 24.26, "e": 24.455},
    {"w": "he", "s": 24.455, "e": 24.651},
    {"w": "took", "s": 24.651, "e": 24.846},
    {"w": "off", "s": 24.846, "e": 25.042},
    {"w": "his", "s": 25.042, "e": 25.237},
    {"w": "crown,", "s": 25.237, "e": 25.433},
    {"w": "put", "s": 25.433, "e": 25.628},
    {"w": "it", "s": 25.628, "e": 25.824},
    {"w": "on", "s": 25.824, "e": 26.019},
    {"w": "my", "s": 26.019, "e": 26.215},
    {"w": "head…", "s": 26.215, "e": 26.41},
    {"w": "and", "s": 26.87, "e": 27.076},
    {"w": "ate", "s": 27.076, "e": 27.281},
    {"w": "the", "s": 27.281, "e": 27.487},
    {"w": "last", "s": 27.487, "e": 27.692},
    {"w": "pizza.", "s": 27.692, "e": 28.05}
  ]
};
