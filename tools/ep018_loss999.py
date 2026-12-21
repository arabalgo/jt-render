import json, os, copy
from jt_lib import *
from jt_lib import _town
SLUG = "018-loss999-sample"
JOHN = {"name": "John", "skin": "#f0c29a", "tall": False, "shirt": {"color": "#3f9142", "pattern": "plain", "emblem": "none", "style": "hoodie"},
        "pants": {"color": "#2f4f86", "stripes": False, "shoe": "#1c1c1c", "sole": "#f2f2f2"}, "hair": {"style": "spiky", "color": "#8a5a34"},
        "hat": {"style": "none"}, "face": {"eyes": "dots"}, "accessories": ["backpack"], "accessoryColors": {"backpack": "#262626"}}
JN = copy.deepcopy(JOHN); JN["armScale"] = 2.6; JN["name"] = "JohnNoodle"
BR = person("Bruno", "#f4f1ea", "#3a2a1a", "tee", "#8d6e63", "buzz"); BR["tall"] = False; BR["armScale"] = 1.0
BR2 = copy.deepcopy(BR); BR2["armScale"] = 1.5
world = _town() + [
 {"type":"house","at":[-70,-26],"w":12,"d":9,"h":7},{"type":"house","at":[60,-28],"w":12,"d":9,"h":8},{"type":"house","at":[-40,30],"w":12,"d":9,"h":7},{"type":"house","at":[40,32],"w":14,"d":9,"h":8},
 {"type":"car","at":[-30,-18],"rot":90},{"type":"car","at":[34,-18],"rot":90},{"type":"car","at":[20,22],"rot":0},
 {"type":"tree","at":[-22,-20],"scale":2.6},{"type":"tree","at":[16,-22],"scale":3.0},{"type":"tree","at":[-58,14],"scale":2.8},{"type":"tree","at":[26,24],"scale":2.7},{"type":"tree","at":[54,-12],"scale":3.0},
 {"type":"bush","at":[-14,-14],"scale":1.3},{"type":"bush","at":[12,-15],"scale":1.4},{"type":"bush","at":[-28,16],"scale":1.3},{"type":"bush","at":[8,18],"scale":1.2},
 {"type":"bench","at":[-2,-16],"rot":0},{"type":"bench","at":[-24,16],"rot":180},
 {"type":"streetlight","at":[-12,-12]},{"type":"streetlight","at":[10,-12]},{"type":"streetlight","at":[-34,12]},
 {"type":"flowers","at":[-8,-13],"size":[6,1.4]},{"type":"flowers","at":[16,16],"size":[6,1.4]},{"type":"fence","at":[40,-14],"length":24},
 {"type":"cloud","at":[-20,-110],"y":44,"scale":8},{"type":"cloud","at":[70,-120],"y":50,"scale":9},
]
cast = {"mom": CAST["mom"], "neighbor": CAST["neighbor"], "mailman": CAST["mailman"], "girl": CAST["girl"], "cop": CAST["cop"], "guy": CAST["guy"], "johnN": JN, "bruno": BR, "bruno2": BR2, "grandma": CAST["grandma"], "kid": CAST["kid"], "baker": CAST["baker"]}
F = lambda **k: k
TK = lambda at, anim="idle", **k: dog(at, scale=2.3, anim=anim, **k)
scenes = []
def sc(text, cam, actors, props=(), **extra):
    scenes.append(dict(text=text, cam=cam, actors=list(actors), props=[fix_prop(p) for p in props], **extra))
CW = lambda target="hero", shot="wide", move="push", angle=20, **k: dict(target=target, shot=shot, move=move, angle=angle, **k)
def X(i, at, an, fc, rot=0): return {"id": i, "at": at, "rot": rot, "anim": an, "face": fc}
BYS = [X("kid",[-14,-14],"lookAround","smile"), X("grandma",[12,-14],"idle","smile"), X("mailman",[-26,-12],"walk","smile",90),
       X("girl",[20,16],"wave","happy",180), X("neighbor",[-30,16],"idle","smile",180), X("mom",[34,-10],"walk","smile",-90)]
REACT = [X("kid",[-14,-14],"point","shock"), X("grandma",[12,-14],"lookUp","shock"), X("mailman",[-26,-12],"scared","shock"),
         X("girl",[20,16],"cheer","laugh",180), X("neighbor",[-30,16],"point","shock",180), X("mom",[34,-10],"panic","shock")]
H = lambda anim, face, at, rot=90, **k: dict(id="hero", at=at, rot=rot, anim=anim, face=face, **k)
RING = lambda at: {"type": "ring", "at": at, "scale": 1.0}
Q = lambda at: {"type": "icon", "kind": "question", "at": at, "y": 5.0, "scale": 1.1}

sc("I was walking proud through the square.", CW(angle=60, shot="wide", move="track", dist=0.7),
   [H("walk", "smile", [-34, 4], to=[-12, 4])] + BYS, [TK([-40, 4], "walk", to=[-18, 4], rot=90)], transition="whip")
sc("Then Baker Bruno bumped right into me.", CW(shot="wide", move="push", angle=88, dist=0.6, lookY=4.5),
   [H("scared", "shock", [-6, 4], to=[-8, 4])] + [{"id": "bruno", "at": [30, 4], "to": [-2, 4], "rot": -90, "anim": "walk", "face": "neutral"}] + BYS,
   [TK([-16, 8], "idle", rot=100)], fx=["shake"])
sc("Golden circles lit up under our feet.", CW(shot="wide", move="push", angle=88, dist=0.6, lookY=4.5),
   [H("scared", "shock", [-6, 4])] + [{"id": "bruno", "at": [4, 4], "rot": -90, "anim": "idle", "face": "shock"}] + BYS,
   [RING([-6, 4]), RING([4, 4]), TK([-16, 8], "idle", rot=100)])
sc("Two question marks spun above our heads.", CW(shot="wide", move="push", angle=88, dist=0.6, lookY=4.5),
   [H("idle", "nervous", [-6, 4])] + [{"id": "bruno", "at": [4, 4], "rot": -90, "anim": "crossArms", "face": "smug"}] + BYS,
   [RING([-6, 4]), RING([4, 4]), Q([-6, 4]), Q([4, 4]), TK([-16, 8], "idle", rot=100)])
sc("He threw rock. I threw scissors.", CW(shot="wide", move="push", angle=-88, dist=0.6, lookY=4.5),
   [H("idle", "shock", [-6, 4])] + [{"id": "bruno", "at": [4, 4], "rot": -90, "anim": "idle", "face": "smug"}] + BYS,
   [RING([-6, 4]), RING([4, 4]),
    {"type": "icon", "kind": "scissors", "state": "gold", "at": [-6, 4], "y": 5.0, "scale": 1.1, "scaleTo": 1.9, "scaleAt": 0.1},
    {"type": "icon", "kind": "rock", "state": "gold", "at": [4, 4], "y": 5.0, "scale": 1.1, "scaleTo": 2.1, "scaleAt": 0.1}, TK([-16, 8], "idle", rot=100)])
sc("My scissors cracked and crumbled to dust.", CW(shot="wide", move="push", angle=88, dist=0.6, lookY=4.5),
   [H("panic", "shock", [-6, 4])] + [{"id": "bruno", "at": [4, 4], "rot": -90, "anim": "cheer", "face": "laugh"}] + REACT,
   [RING([-6, 4]), RING([4, 4]),
    {"type": "icon", "kind": "scissors", "state": "grey", "at": [-6, 4], "y": 5.0, "scale": 1.9, "scaleTo": 0.3, "scaleAt": 0.3},
    {"type": "icon", "kind": "rock", "state": "gold", "at": [4, 4], "y": 5.0, "scale": 2.1}, TK([-16, 8], "idle", rot=100)], fx=["shake"])
sc("Bruno's arms exploded with muscles.", CW("johnN", "wide", "push", 88, dist=0.6, lookY=4.5),
   [{"id": "johnN", "at": [-6, 4], "rot": 90, "anim": "scared", "face": "shock"}, {"id": "bruno2", "at": [4, 4], "rot": -90, "anim": "cheer", "face": "laugh"}] + REACT,
   [TK([-16, 8], "idle", rot=100)], fx=["shake"])
sc("And my arms turned into long wobbly noodles.", CW("johnN", "wide", "push", -88, dist=0.8, lookY=6.5),
   [{"id": "johnN", "at": [-6, 4], "rot": 90, "anim": "panic", "face": "shock"}, {"id": "bruno2", "at": [6, 4], "rot": -90, "anim": "idle", "face": "smug"}] + REACT,
   [TK([-16, 8], "idle", rot=100)])
sc("Tank carried me home over one shoulder.", CW("johnN", "wide", "track", 0),
   [{"id": "johnN", "at": [-6, 4], "to": [-52, 4], "rot": -90, "anim": "lie", "face": "sad", "y": 3.4}] + BYS,
   [TK([-4, 4], "walk", to=[-50, 4], rot=-90)])
sc("999 losses. Which meant my next game was number 1,000.", CW("johnN", "medium", "push", 10),
   [{"id": "johnN", "at": [-6, 4], "rot": 0, "anim": "idle", "face": "sad"}] + BYS, [TK([4, 6], "idle", rot=-60)])
sc("And nobody in town was ready for it.", CW("johnN", "wide", "pull", 0),
   [{"id": "johnN", "at": [-6, 4], "rot": 0, "anim": "idle", "face": "nervous"}] + REACT, [TK([4, 6], "idle", rot=-60)], hold=1.6)

CAMS = [
 dict(target="hero", shot="wide", move="track", angle=55, dist=0.7),
 dict(target="hero", shot="close", move="crash", angle=80, dist=0.9, lookY=5.2),
 dict(target="hero", shot="low", move="orbitR", angle=70, dist=0.75, lookY=3.5),
 dict(target="hero", shot="wide", move="crane", angle=88, dist=0.85, lookY=5.5),
 dict(**{"from": "bruno"}, target="hero", shot="over", move="push"),
 dict(target="hero", shot="medium", move="push", angle=88, dist=0.85, lookY=5.6),
 dict(target="bruno2", shot="low", move="tiltUp", angle=30, dist=0.8),
 dict(target="johnN", shot="medium", move="orbitL", angle=60, dist=0.75, lookY=5.0),
 dict(target="johnN", shot="wide", move="flyby", angle=-120, dist=0.8),
 dict(target="johnN", shot="close", move="push", angle=10, dist=0.9),
 dict(target="johnN", shot="wide", move="crane", angle=0, dist=1.0),
]
for sc_, cm in zip(scenes, CAMS): sc_["cam"] = cm
ep = {"title": "John Loss 999 sample", "season": "summer", "time": "day", "weather": "clear", "base": "empty", "captionStyle": "word",
      "cast": cast, "world": world, "scenes": scenes, "words": None}
d = os.path.join(ROOT, SLUG); os.makedirs(d, exist_ok=True)
open(os.path.join(d, "episode.js"), "w", encoding="utf-8").write("window.EPISODE = " + json.dumps(ep, indent=1, ensure_ascii=False) + ";\n")
print(SLUG, len(scenes), "scenes")
