import json, os, copy
from jt_lib import *
from jt_lib import _town
SLUG = "020-tag-zip"
TITLE = "Nobody Could Tag Captain Zip... Until John's Noodle Arms"

# ---------------------------------------------------------------- cast
JOHN = {"name": "John", "skin": "#f0c29a", "tall": False, "shirt": {"color": "#3f9142", "pattern": "plain", "emblem": "none", "style": "hoodie"},
        "pants": {"color": "#2f4f86", "stripes": False, "shoe": "#1c1c1c", "sole": "#f2f2f2"}, "hair": {"style": "spiky", "color": "#8a5a34"},
        "hat": {"style": "none"}, "face": {"eyes": "dots"}, "accessories": ["backpack"], "accessoryColors": {"backpack": "#262626"}}
def J(arm, name): d = copy.deepcopy(JOHN); d["armScale"] = arm; d["name"] = name; return d
def P(name, shirt, hair, style, pants, hs="messy", eyes="dots", tall=False): return person(name, shirt, hair, style, pants, hs, eyes, tall)
BR = P("Bruno", "#f4f1ea", "#3a2a1a", "tee", "#8d6e63", "buzz"); BR["armScale"] = 1.0
BR2 = copy.deepcopy(BR); BR2["armScale"] = 1.9
ZIP = P("Zip", "#9fb4cc", "#1a1a1a", "jacket", "#5c7ea6", "swoop", "dots", True)
ZIPG = P("ZipG", "#9a9a9a", "#777777", "jacket", "#7d7d7d", "swoop", "dots", True)
cast = {
 "johnN": J(2.6, "JohnN"), "johnL": J(5.0, "JohnL"), "bruno": BR, "bruno2": BR2, "zip": ZIP, "zipG": ZIPG,
 "gus": P("Gus", "#8b1a1a", "#222222", "suit", "#8b1a1a", "buzz"), "gil": P("Gil", "#8b1a1a", "#222222", "suit", "#8b1a1a", "buzz"),
 "milo": CAST["mailman"], "bumble": CAST["cop"], "lulu": CAST["girl"], "guy": CAST["guy"], "mom": CAST["mom"],
 "pearl": P("Pearl", "#00897b", "#7b1fa2", "jacket", "#00695c", "bun", "glasses", True), "pip": CAST["kid"], "granny": CAST["grandma"],
 "tutu": P("Tutu", "#7e57c2", "#3e2723", "tee", "#4527a0", "messy"), "titi": P("Titi", "#7e57c2", "#3e2723", "tee", "#4527a0", "messy"),
 "dee": P("Dee", "#ef6c00", "#212121", "tee", "#37474f", "buzz"), "tom": P("Tom", "#00838f", "#5d4037", "tee", "#37474f", "messy"),
 "neighbor": CAST["neighbor"], "baker": CAST["baker"],
}
world = _town() + [
 {"type":"house","at":[-70,-26],"w":12,"d":9,"h":7},{"type":"house","at":[60,-28],"w":12,"d":9,"h":8},{"type":"house","at":[-40,30],"w":12,"d":9,"h":7},{"type":"house","at":[40,32],"w":14,"d":9,"h":8},
 {"type":"car","at":[34,-18],"rot":90},{"type":"car","at":[20,22],"rot":0},
 {"type":"tree","at":[-22,-20],"scale":2.6},{"type":"tree","at":[16,-22],"scale":3.0},{"type":"tree","at":[-58,14],"scale":2.8},{"type":"tree","at":[26,24],"scale":2.7},{"type":"tree","at":[54,-12],"scale":3.0},
 {"type":"bush","at":[-14,-14],"scale":1.3},{"type":"bush","at":[12,-15],"scale":1.4},{"type":"bush","at":[-28,16],"scale":1.3},{"type":"bush","at":[8,18],"scale":1.2},
 {"type":"bench","at":[-2,-16],"rot":0},{"type":"bench","at":[-24,16],"rot":180},
 {"type":"streetlight","at":[-12,-12]},{"type":"streetlight","at":[10,-12]},{"type":"streetlight","at":[-34,12]},
 {"type":"fence","at":[40,-14],"length":24},
 {"type":"cloud","at":[-20,-110],"y":44,"scale":8},{"type":"cloud","at":[70,-120],"y":50,"scale":9},
]

# ---------------------------------------------------------------- helpers
TK = lambda at, anim="idle", **k: dog(at, scale=2.3, anim=anim, **k)
def A(i, at, an="idle", fc="neutral", rot=0, **k): d = {"id": i, "at": at, "rot": rot, "anim": an, "face": fc}; d.update(k); return d
RING = lambda at, s=1.0: {"type": "ring", "at": at, "scale": s}
STAR = lambda at, state="gold", y=5.6, s=1.0, **k: dict({"type": "icon", "kind": "star", "state": state, "at": at, "y": y, "scale": s}, **k)
SHIELD = lambda at, y=6.8, s=0.9: {"type": "icon", "kind": "shield", "state": "gold", "at": at, "y": y, "scale": s}
GIFT = lambda at, col="#ff5a5a", **k: dict({"type": "gift", "at": at, "color": col, "scale": 1.4}, **k)
CARP = lambda at, col="#e53935", **k: dict({"type": "car", "at": at, "color": col, "scale": 1.0}, **k)
BALL = lambda at, col, s=1.0, **k: dict({"type": "ball", "at": at, "color": col, "scale": s}, **k)
BIRD = lambda at, an="idle", **k: dict({"type": "bird", "at": at, "scale": 1.0, "anim": an}, **k)
BOOK = lambda at, y, col, **k: dict({"type": "wall", "at": at, "size": [2.4, 0.7, 1.8], "color": col, "y": y, **k})
scenes = []
def sc(text, tgt, actors, props=(), cam=None, **extra):
    scenes.append(dict(text=text, tgt=tgt, cam=cam, actors=list(actors), props=[fix_prop(p) for p in props], **extra))

def crowd(mood="idle", xs=None):
    spots = xs or {"neighbor": [-30, 14], "baker": [-24, -10], "pip": [24, 14], "mom": [32, -8], "granny": [14, -13], "milo": [-26, -12]}
    face = {"idle": "smile", "cheer": "laugh", "shock": "shock", "sad": "sad"}[mood]
    an = {"idle": "lookAround", "cheer": "cheer", "shock": "scared", "sad": "idle"}[mood]
    return [A(i, p, an, face, round(__import__("math").degrees(__import__("math").atan2(-p[0], -p[1] + 4)))) for i, p in spots.items()]
def twins(t=0):  # Tutu and Titi tag each other forever
    return [A("tutu", [-28, 6], "run", "laugh", 90, to=[-18, 6]), A("titi", [-18, 6], "run", "laugh", -90, to=[-28, 6])]
def band(): return [A("dee", [-12, -16], "cheer", "happy", 0), A("tom", [-6, -16], "cheer", "happy", 0)]

# ---------------------------------------------------------------- HOOK  (day)
sc("Lulu just won a car.", "lulu", [A("lulu", [-3, 4], "cheer", "laugh", 90), A("guy", [6, 4], "idle", "sad", -90)] + twins(),
   [RING([-3, 4]), RING([6, 4]), STAR([-3, 4], "gold", 5.8, 1.3), CARP([-3, -4], rot=90), TK([-14, 10], "idle", rot=100), BIRD([20, 8], "hop")], transition="whip")
sc("The other guy got a bike with one wheel.", "guy", [A("guy", [6, 4], "panic", "shock", -90)],
   [STAR([6, 4], "grey", 5.6, 1.0), {"type": "chair", "at": [9, 4], "scale": 0.6, "rot": 90}, BALL([12, 4], "#222222", 1.1, to=[34, 4], anim="walk"), TK([-8, 10], "idle", rot=100)], fx=["shake"])
sc("In this town, getting tagged ruins your life.", "hero",
   [A("hero", [-30, 10], "scared", "shock", 90)] + [A("bumble", [0, 6], "run", "happy", 90, to=[22, 6]), A("milo", [24, 4], "run", "scared", -90, to=[-6, 4]), A("kid" if False else "pip", [10, -4], "run", "laugh", 180, to=[10, 16]),
    A("tutu", [-20, 14], "run", "laugh", 90, to=[-8, 14]), A("titi", [-6, 14], "run", "scared", -90, to=[-24, 14])],
   [TK([-22, 12], "walk", to=[-8, 12], rot=90), BIRD([2, -2], "hop")])
sc("I've been IT for nine hundred ninety nine days.", "hero", [A("hero", [-4, 5], "idle", "sad", 0)], [STAR([-4, 5], "grey", 5.8, 1.5), TK([4, 6], "idle", rot=-60), BIRD([-12, 8], "hop")])
sc("Tomorrow, Captain Zip, who nobody has tagged in forty years, challenges one person.", "zip",
   [A("zip", [-36, 2], "run", "smug", 90, to=[36, 2]), A("gus", [-48, 2], "run", "neutral", 90, to=[24, 2]), A("gil", [-52, 4], "run", "neutral", 90, to=[20, 4])] + crowd("shock"),
   [BIRD([0, -8], "hop")], cam=dict(target="zip", shot="wide", move="track", angle=70, dist=1.6, lookY=6))
# ---------------------------------------------------------------- THE LAW
sc("Whenever two people meet, golden circles light up.", "milo", [A("milo", [-6, 4], "idle", "happy", 90), A("granny", [4, 4], "idle", "smile", -90)] + twins(),
   [RING([-6, 4]), RING([4, 4]), TK([-16, 10], "idle", rot=100)])
sc("Whoever tags wins.", "lulu", [A("lulu", [-6, 4], "cheer", "laugh", 90), A("neighbor", [4, 4], "scared", "shock", -90)] + crowd("shock"),
   [RING([-6, 4]), RING([4, 4]), STAR([-6, 4], "gold", 5.8, 1.4), GIFT([-6, 8], "#ffd23a"), BIRD([14, 10], "hop")])
sc("Whoever's IT gets the opposite.", "neighbor", [A("neighbor", [4, 4], "panic", "shock", -90), A("lulu", [-6, 4], "cheer", "laugh", 90)] + crowd("idle"),
   [RING([-6, 4]), RING([4, 4]), STAR([4, 4], "grey", 5.6, 1.2), GIFT([8, 8], "#7a7a7a")])
sc("Then Bruno tagged me.", "hero", [A("hero", [-6, 4], "scared", "shock", 90), A("bruno", [4, 4], "idle", "smug", -90)] + crowd("shock"),
   [RING([-6, 4]), RING([4, 4]), STAR([-6, 4], "grey", 5.8, 1.2), TK([-16, 8], "idle", rot=100)],
   cam=dict(**{"from": "bruno"}, target="hero", shot="over", move="push"), fx=["shake"])
sc("His arms exploded with muscle.", "bruno2", [A("bruno2", [4, 4], "cheer", "laugh", -90), A("hero", [-6, 4], "scared", "shock", 90)] + crowd("shock"),
   [RING([-6, 4]), RING([4, 4]), STAR([4, 4], "gold", 6.0, 1.4)], cam=dict(target="bruno2", shot="low", move="tiltUp", angle=30, dist=0.8), fx=["shake"])
sc("Mine turned into noodles.", "johnN", [A("johnN", [-6, 4], "panic", "shock", 90), A("bruno2", [6, 4], "idle", "smug", -90)] + crowd("shock"),
   [STAR([-6, 4], "grey", 6.4, 1.3), TK([-16, 8], "idle", rot=100)], cam=dict(target="johnN", shot="medium", move="push", angle=-20, dist=1.0, lookY=5.0))
sc("Tank carried me home like a shopping bag.", "johnN", [A("johnN", [-6, 4], "lie", "sad", -90, to=[-52, 4], y=3.4)] + crowd("idle"),
   [TK([-4, 4], "walk", to=[-50, 4], rot=-90), BIRD([-10, 12], "hop")], cam=dict(target="johnN", shot="wide", move="track", angle=0))
sc("Day nine hundred ninety nine.", "johnN", [A("johnN", [-6, 4], "idle", "sad", 0)], [STAR([-6, 4], "grey", 6.0, 1.5), TK([4, 6], "idle", rot=-60)], cam=dict(target="johnN", shot="medium", move="push", angle=10, dist=0.9, lookY=5.0), time="dusk")
# ---------------------------------------------------------------- TRAINING (night)
NT = dict(time="night")
sc("I trained all night.", "johnN", [A("johnN", [-30, 4], "walk", "determined", 90, to=[-14, 4])],
   [TK([-6, 4], "idle", rot=-90), SHIELD([-6, 4])], cam=dict(target="johnN", shot="wide", move="track", angle=60, dist=0.75), **NT)
sc("Tank just touched his chest.", "prop:0", [A("johnN", [-12, 4], "idle", "nervous", 90)], [TK([-4, 4], "idle", rot=-90), SHIELD([-4, 4], 6.8, 1.1)],
   cam=dict(target="prop:0", shot="medium", move="push", angle=20), **NT)
sc("Safe.", "prop:0", [A("johnN", [-12, 4], "scared", "shock", 90)], [TK([-4, 4], "idle", rot=-90), SHIELD([-4, 4], 6.8, 1.3), STAR([-12, 4], "grey", 6.2, 1.0)],
   cam=dict(target="johnN", shot="close", move="crash", angle=80, dist=0.9, lookY=5.2), **NT)
sc("A hundred times.", "johnN", [A("johnN", [-30, 4], "walk", "sad", 90, to=[-8, 4])], [TK([-4, 4], "idle", rot=-90), SHIELD([-4, 4])],
   cam=dict(target="johnN", shot="wide", move="flyby", angle=-120, dist=0.8), **NT)
sc("My mom brought toast.", "mom", [A("mom", [-36, 4], "walk", "happy", 90, to=[-14, 4]), A("johnN", [-6, 4], "idle", "sad", -90)], [GIFT([-12, 6], "#e8b66f"), TK([8, 8], "idle", rot=-60)],
   cam=dict(target="mom", shot="medium", move="orbitL", angle=60, dist=0.8, lookY=5.0), time="morning")
sc("I couldn't even hold it.", "johnN", [A("johnN", [-6, 4], "panic", "shock", 90), A("mom", [-14, 4], "idle", "nervous", -90)],
   [GIFT([-10, 5], "#e8b66f", anim="arc", to=[-2, 0], arcH=4)], cam=dict(target="johnN", shot="medium", move="push", angle=-30, dist=0.85, lookY=5.0), time="morning")
# ---------------------------------------------------------------- GRANNY (morning)
MO = dict(time="morning")
sc("In the morning, I tagged Granny Rose.", "johnN", [A("johnN", [-6, 4], "idle", "determined", 90), A("granny", [4, 4], "scared", "shock", -90)] + twins(),
   [RING([-6, 4]), RING([4, 4]), TK([-16, 10], "idle", rot=100)], cam=dict(target="johnN", shot="wide", move="push", angle=88, dist=0.7, lookY=5.0), **MO)
sc("I WON!", "johnN", [A("johnN", [-6, 4], "scared", "shock", 90), A("granny", [4, 4], "idle", "nervous", -90)] + crowd("shock"),
   [RING([-6, 4]), RING([4, 4]), STAR([-6, 4], "gold", 6.4, 2.0), BIRD([14, 12], "hop")], cam=dict(target="johnN", shot="close", move="crash", angle=80, dist=0.9, lookY=5.4), **MO)
sc("POOF. Ten extra kilos.", "johnN", [A("johnN", [-6, 4], "panic", "shock", 90, sx=1.0, sxTo=1.35, sxAt=0.3), A("granny", [4, 4], "idle", "smile", -90)] + crowd("shock"),
   [GIFT([-6, 4], "#ffffff", anim="hop", scale=0.1), STAR([-6, 4], "grey", 6.4, 1.2)], cam=dict(target="johnN", shot="wide", move="push", angle=88, dist=0.9, lookY=5.5), fx=["shake"], **MO)
sc("She lost ten and started breakdancing.", "granny", [A("granny", [4, 4], "jump", "laugh", [0, 720], sx=1.0, sxTo=0.8, sxAt=0.1), A("johnN", [-6, 4], "idle", "nervous", 90, sx=1.35)] + band() + crowd("cheer"),
   [], cam=dict(target="granny", shot="medium", move="orbitR", angle=70, dist=0.8, lookY=3.5), **MO)
# ---------------------------------------------------------------- SCHOOL (day)
sc("At school, I tagged Pip.", "johnN", [A("johnN", [-6, 4], "idle", "determined", 90, sx=1.35), A("pip", [4, 4], "scared", "shock", -90, size=0.85), A("pearl", [20, 0], "idle", "smile", -90)],
   [RING([-6, 4]), RING([4, 4]), STAR([-6, 4], "gold", 6.4, 1.6), {"type": "bench", "at": [34, 12], "rot": 180}], cam=dict(target="johnN", shot="wide", move="track", angle=55, dist=0.8, lookY=5.0))
BK = ["#e53935", "#1e88e5", "#43a047", "#fdd835", "#8e24aa", "#fb8c00"]
sc("A mountain of homework fell on me.", "johnN", [A("johnN", [-6, 4], "panic", "shock", 90, sx=1.35), A("pearl", [20, 0], "cheer", "happy", -90)],
   [BOOK([-6, 4], 14 + 0, BK[i % 6], to=[-6, 4], toY=0.7 * i, startAt=0.05 * i, until=0.5 + 0.05 * i, anim="arc", arcH=0) for i in range(8)], cam=dict(target="johnN", shot="wide", move="crane", angle=88, dist=0.85, lookY=5.5), fx=["shake"])
sc("Tank ate it, and burped a paper plane.", "prop:0", [A("pearl", [20, 0], "idle", "shock", -90)],
   [TK([-2, 6], "hop", rot=-60)] + [BOOK([-6, 4], 0.7 * i, BK[i % 6], scale=1.0 - 0.1 * i) for i in range(4)] + [{"type": "note", "text": "", "at": [-2, 6], "y": 5, "to": [30, -14], "toY": 14, "anim": "arc", "arcH": 4, "scale": 1.3}, BIRD([8, 10], "hop")],
   cam=dict(target="prop:0", shot="medium", move="push", angle=20))
sc("When I'm IT, I suffer.", "johnN", [A("johnN", [-6, 4], "scared", "sad", 90, sx=1.35)], [STAR([-6, 4], "grey", 6.4, 1.6), TK([4, 6], "idle", rot=-60)],
   cam=dict(target="johnN", shot="close", move="push", angle=10, dist=0.9, lookY=5.4))
sc("When I win, I also suffer.", "johnN", [A("johnN", [-6, 4], "panic", "sad", 90, sx=1.35)], [STAR([-6, 4], "gold", 6.4, 1.6), TK([4, 6], "idle", rot=-60)],
   cam=dict(target="johnN", shot="close", move="orbitR", angle=70, dist=0.9, lookY=5.4))
# ---------------------------------------------------------------- FESTIVAL (day)
STAGE = [{"type": "wall", "at": [0, -16], "size": [36, 3, 12], "color": "#b8793a"}] + [BALL([x, -4], c, 1.4, anim="hop") for x, c in [(-18, "#ff5252"), (-10, "#448aff"), (10, "#ffd740"), (18, "#69f0ae")]]
sc("The festival.", "johnN", [A("johnN", [-24, 12], "idle", "nervous", 0, sx=1.35)] + band() + crowd("cheer") + twins() + [A("zip", [0, -9], "idle", "smug", 0)],
   STAGE + [TK([-20, 14], "idle", rot=100), BIRD([22, 14], "hop")], cam=dict(target="zip", shot="wide", move="crane", angle=0, dist=1.0, lookY=6), transition="whip")
sc("Captain Zip pointed at me.", "zip", [A("zip", [0, -9], "point", "smug", 0), A("gus", [-6, -9], "idle", "neutral", 0), A("gil", [6, -9], "idle", "neutral", 0)], STAGE,
   cam=dict(target="zip", shot="low", move="tiltUp", angle=20, dist=0.9, lookY=6))
sc("The crowd stepped back.", "johnN", [A("johnN", [-6, 8], "scared", "shock", 0, sx=1.35)] + [A(i, p, "scared", "shock", 0) for i, p in {"neighbor": [-20, 10], "baker": [-14, 14], "pip": [14, 14], "mom": [22, 10]}.items()], STAGE,
   cam=dict(target="johnN", shot="wide", move="pull", angle=0, dist=1.0))
sc("He wanted my house.", "zip", [A("zip", [0, -9], "crossArms", "smug", 0)], STAGE + [{"type": "house", "at": [40, -8], "w": 10, "d": 8, "h": 6}], cam=dict(target="zip", shot="medium", move="push", angle=15, dist=0.85, lookY=6))
sc("One bad game could take even Tank away.", "prop:0", [A("johnN", [-8, 4], "idle", "sad", 0, sx=1.35)], [TK([-2, 4], "idle", rot=-60)], cam=dict(target="prop:0", shot="medium", move="orbitL", angle=60))
sc("So I whispered, I want a friend who never leaves.", "johnN", [A("johnN", [-6, 4], "idle", "sad", 90, sx=1.35, talk=True), A("zip", [4, 4], "idle", "smug", -90)],
   [RING([-6, 4], 1.4), RING([4, 4], 1.4), TK([-16, 8], "idle", rot=100)], cam=dict(target="johnN", shot="close", move="push", angle=10, dist=0.9, lookY=5.4))
sc("Everybody laughed.", "zip", [A("zip", [4, 4], "cheer", "laugh", -90), A("johnN", [-6, 4], "idle", "sad", 90, sx=1.35)] + crowd("cheer") + band(), [RING([-6, 4], 1.4), RING([4, 4], 1.4)], cam=dict(target="zip", shot="wide", move="orbitL", angle=60, dist=0.8, lookY=6))
sc("Tank stepped closer.", "prop:0", [A("johnN", [-6, 4], "idle", "nervous", 90, sx=1.35)], [TK([-16, 8], "walk", to=[-10, 6], rot=45), SHIELD([-10, 6], 6.8, 1.1), RING([-6, 4], 1.4)],
   cam=dict(target="prop:0", shot="medium", move="push", angle=40))
# ---------------------------------------------------------------- THE TWIST
sc("The drum started.", "dee", [A("dee", [-12, -16], "cheer", "happy", 0), A("zip", [4, 4], "idle", "smug", -90), A("johnN", [-6, 4], "idle", "nervous", 90, sx=1.35)], [RING([-6, 4], 1.4), RING([4, 4], 1.4), TK([-16, 8], "idle", rot=100)],
   cam=dict(target="dee", shot="medium", move="push", angle=10, dist=0.9))
sc("Zip vanished.", "johnN", [A("zip", [4, 4], "run", "smug", 90, to=[-30, 4], ghost=True), A("johnN", [-6, 4], "scared", "shock", 90, sx=1.35)], [RING([-6, 4], 1.4)] + [RING([-6 + 10 * __import__("math").cos(a), 4 + 10 * __import__("math").sin(a)], 0.5) for a in (0, 1.2, 2.4, 3.6, 4.8)],
   cam=dict(target="johnN", shot="wide", move="orbitR", angle=70, dist=0.7, lookY=5.0), fx=["shake"])
sc("I couldn't run.", "johnN", [A("johnN", [-6, 4], "panic", "sad", 90, sx=1.35)], [RING([-6, 4], 1.4)] + [RING([-6 + 12 * __import__("math").cos(a), 4 + 12 * __import__("math").sin(a)], 0.5) for a in (0.4, 1.6, 2.8, 4.0, 5.2)],
   cam=dict(target="johnN", shot="close", move="crash", angle=80, dist=0.9, lookY=5.4))
sc("So I stretched.", "johnL", [A("johnL", [-6, 4], "idle", "determined", 90, sx=1.35)], [RING([-6, 4], 1.4)], cam=dict(target="johnL", shot="medium", move="push", angle=-20, dist=1.1, lookY=5.2))
sc("Noodle arms. Across the whole square.", "johnL", [A("johnL", [-6, 4], "crossArms", "determined", 90, sx=1.35), A("zip", [36, 4], "run", "shock", -90, to=[-30, 4])], [RING([-6, 4], 1.4)],
   cam=dict(target="johnL", shot="wide", move="track", angle=60, dist=1.0, lookY=4.0))
sc("I tagged the fastest man alive.", "zip", [A("johnL", [-6, 4], "idle", "happy", 90, sx=1.35), A("zip", [8, 4], "scared", "shock", -90)], [RING([-6, 4], 1.4), RING([8, 4], 1.4), STAR([8, 4], "grey", 7.0, 1.6)],
   cam=dict(target="zip", shot="medium", move="push", angle=-40, dist=0.85, lookY=6), fx=["shake"])
sc("The curse I hated was my winning move.", "johnL", [A("johnL", [-6, 4], "cheer", "laugh", 90, sx=1.35), A("zip", [8, 4], "scared", "shock", -90)], [STAR([-6, 4], "gold", 7.0, 2.2), STAR([-2, 6], "gold", 8.0, 1.2), STAR([-10, 2], "gold", 8.5, 1.0)],
   cam=dict(target="johnL", shot="wide", move="crane", angle=88, dist=1.0, lookY=5.5), fx=["shake"])
sc("Tank sat down beside me. Forever.", "prop:0", [A("johnN", [-6, 4], "idle", "happy", 90, sx=1.35)], [TK([-10, 6], "idle", rot=60), SHIELD([-10, 6], 6.8, 1.1), STAR([-6, 4], "gold", 6.4, 1.2)],
   cam=dict(target="prop:0", shot="medium", move="orbitR", angle=50))
sc("Then Zip's suit turned grey.", "zipG", [A("zipG", [8, 4], "idle", "sad", -90), A("gus", [14, 4], "idle", "sad", -90), A("gil", [14, 8], "idle", "sad", -90)] + crowd("idle"),
   [STAR([8, 4], "grey", 7.0, 1.4)], cam=dict(target="zipG", shot="medium", move="push", angle=20, dist=0.9, lookY=6), fx=["shake"])
sc("The drummer froze mid-beat.", "dee", [A("dee", [-12, -16], "cheer", "shock", 0, frozen=True), A("tom", [-6, -16], "cheer", "shock", 0, frozen=True), A("zipG", [8, 4], "idle", "sad", -90, frozen=True)] + crowd("shock"),
   [], cam=dict(target="dee", shot="medium", move="push", angle=0, dist=0.9), hold=1.3)
sc("Granny Rose breakdanced in, and the music exploded back.", "granny", [A("granny", [-30, 4], "jump", "laugh", [0, 720], to=[2, 4]), A("dee", [-12, -16], "cheer", "happy", 0), A("tom", [-6, -16], "cheer", "happy", 0), A("zipG", [8, 4], "idle", "nervous", -90)] + crowd("cheer"),
   [], cam=dict(target="granny", shot="wide", move="track", angle=60, dist=0.8, lookY=3.5), fx=["shake"])
sc("The kids chased him.", "zipG", [A("zipG", [6, 4], "run", "happy", 90, to=[-26, 4]), A("pip", [14, 6], "run", "laugh", 90, to=[-18, 6], size=0.85), A("tutu", [18, 2], "run", "laugh", 90, to=[-14, 2]), A("titi", [20, 8], "run", "laugh", 90, to=[-12, 8]), A("granny", [2, 10], "jump", "laugh", [0, 720])],
   [BIRD([0, -4], "hop")], cam=dict(target="zipG", shot="wide", move="track", angle=-60, dist=0.8, lookY=5.0))
sc("And Zip laughed for the first time in forty years.", "zipG", [A("zipG", [0, 4], "cheer", "laugh", 0)] + crowd("cheer") + band(), [STAR([0, 4], "gold", 7.0, 1.4)],
   cam=dict(target="zipG", shot="close", move="orbitL", angle=60, dist=0.9, lookY=6.2))
sc("He lost being alone.", "zipG", [A("zipG", [0, 4], "cheer", "laugh", 0), A("pip", [-6, 8], "cheer", "laugh", 45, size=0.85), A("tutu", [6, 8], "cheer", "laugh", -45), A("granny", [-4, 0], "jump", "laugh", [0, 720]), A("bumble", [8, 0], "cheer", "happy", -45)],
   [], cam=dict(target="zipG", shot="wide", move="crane", angle=0, dist=1.0, lookY=6))
# ---------------------------------------------------------------- ENDING (sunset)
SS = dict(time="sunset")
sc("Sunset.", "johnN", [A("johnN", [-8, 6], "idle", "happy", 90, sx=1.35)], [TK([-2, 6], "idle", rot=-100)], cam=dict(target="johnN", shot="wide", move="pull", angle=40, dist=1.0, lookY=5.0), **SS)
sc("Pete brought back the paper plane.", "prop:1", [A("johnN", [-8, 6], "idle", "happy", 90, sx=1.35)], [TK([-2, 6], "idle", rot=-100), BIRD([14, 20], "hop", to=[3, 6], anim="walk"), {"type": "note", "text": "", "at": [14, 20], "y": 3.0, "to": [3, 6], "toY": 2.4, "anim": "arc", "arcH": 1.5}],
   cam=dict(target="prop:1", shot="medium", move="push", angle=30), **SS)
sc("I asked Tank, did I finally win something good?", "johnN", [A("johnN", [-8, 6], "idle", "nervous", 90, sx=1.35, talk=True)], [TK([-2, 6], "idle", rot=-100)], cam=dict(target="johnN", shot="close", move="push", angle=10, dist=0.9, lookY=5.4), **SS)
sc("He gave me a plain grey rock.", "prop:0", [A("johnN", [-8, 6], "idle", "happy", 90, sx=1.35)], [TK([-2, 6], "give", rot=-100), BALL([-4, 6], "#8a8a8a", 0.8)], cam=dict(target="prop:0", shot="medium", move="orbitR", angle=-30), **SS)
sc("Subscribe. Tomorrow, I'm already IT.", "johnN", [A("johnN", [-6, 6], "wave", "happy", 20, sx=1.35)], [TK([-1, 6], "idle", rot=-20), STAR([-6, 6], "gold", 6.6, 1.2)], cam=dict(target="johnN", shot="wide", move="crane", angle=20, dist=1.1, lookY=5.0), hold=1.2, **SS)

# ---------------------------------------------------------------- cameras
POOL = [("wide","track",55,.7,None),("medium","push",88,.85,5.6),("low","orbitR",70,.75,3.5),("wide","crane",88,.85,5.5),("medium","orbitL",60,.75,5.0),("wide","flyby",-120,.8,None),("close","push",10,.9,5.2),("wide","pull",0,1.0,None)]
for i, s in enumerate(scenes):
    if not s["cam"]:
        sh, mv, ang, ds, ly = POOL[i % len(POOL)]
        s["cam"] = dict(target=s["tgt"], shot=sh, move=mv, angle=ang, dist=ds)
        if ly: s["cam"]["lookY"] = ly
    s.pop("tgt")
ep = {"title": TITLE, "season": "summer", "time": "day", "weather": "clear", "base": "empty", "captionStyle": "word", "cast": cast, "world": world, "scenes": scenes, "words": None}
d = os.path.join(ROOT, SLUG); os.makedirs(d, exist_ok=True)
open(os.path.join(d, "episode.js"), "w", encoding="utf-8").write("window.EPISODE = " + json.dumps(ep, indent=1, ensure_ascii=False) + ";\n")
print(SLUG, len(scenes), "scenes")
