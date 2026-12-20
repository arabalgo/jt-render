import json, os

TANK = "#b06a3b"
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "episodes")

def person(name, shirt, hair="#4a3322", style="tee", pants="#444b5a", hair_style="messy", eyes="dots", tall=False):
    return {"name": name, "skin": "#f0c29a", "tall": tall,
            "shirt": {"color": shirt, "pattern": "plain", "style": style, "tie": "#c0392b", "tee": "#ffffff"},
            "pants": {"color": pants, "shoe": "#222222"}, "hair": {"style": hair_style, "color": hair},
            "hat": {"style": "none"}, "face": {"eyes": eyes}}

CAST = {
    "mom": person("Mom", "#ec407a", "#6d4c41", "tee", "#5d4037", "bun"),
    "neighbor": person("Neighbor", "#e0a030", "#9a9a9a", "jacket", "#3b4a5a", "buzz", "glasses"),
    "judge": person("Judge", "#222831", "#555555", "suit", "#222831", "swoop", "glasses"),
    "librarian": person("Librarian", "#7a4fa3", "#bbbbbb", "tee", "#4a4a4a", "bun", "glasses"),
    "cop": person("Inspector", "#2c3e63", "#333333", "jacket", "#2c3e63", "buzz"),
    "guy": person("Pizza guy", "#d9381e", "#222222", "tee", "#333333", "buzz"),
}
SHOTS = [("wide", "orbit"), ("medium", "flyby"), ("close", "push"), ("medium", "orbit"),
         ("low", "tiltUp"), ("medium", "pull"), ("close", "crash"), ("high", "orbit")]

PROP_ANIM = {"lie": "idle", "give": "hop", "point": "hop", "cheer": "hop", "shiver": "idle", "cower": "idle",
             "jumpOnce": "hop", "panic": "hop", "shrug": "idle", "facepalm": "idle", "hold": "idle"}
ACTOR_ANIM = {"shock": "scared"}
VALID_PROPS = {"ball", "bed", "bench", "bunny", "car", "cat", "chair", "cups", "dog", "frog", "gift", "ladder",
               "mouse", "note", "orb", "poster", "sign", "tv", "wall"}

def fix_prop(p):
    p = dict(p)
    t = p.get("type")
    if t == "crate":
        h = p.pop("h", 3); c = p.pop("color", "#999999"); p.pop("scaleAll", None)
        p.update({"type": "wall", "size": [h * 0.8, h, h * 0.8], "kind": "concrete", "color": c})
    elif t in ("flowers", "table", "shelf", "counter", "tree", "bush"):
        p.pop("size", None); p["type"] = "ball"; p.setdefault("color", "#ff7ab0"); p.setdefault("scale", 1.2)
    if p.get("anim") in PROP_ANIM: p["anim"] = PROP_ANIM[p["anim"]]
    return p

def dog(at, color=TANK, scale=3.4, anim="idle", **k):
    d = {"type": "dog", "at": list(at), "scale": scale, "anim": PROP_ANIM.get(anim, anim), "color": color}
    d.update(k)
    return d

class Story:
    def __init__(self, slug, title, world, season="summer", time="day", weather="clear", cast=()):
        self.slug, self.title, self.world = slug, title, world
        self.season, self.time, self.weather = season, time, weather
        self.cast = {k: CAST[k] for k in cast}
        self.scenes = []
        self.n = 0

    def s(self, text, focus="john", j=None, t=None, props=(), actors=(), shot=None, cam=None, **extra):
        """j: dict for John (anim/face/hold/at/y/to...), t: dict for Tank (anim/at/scale/y/to...)."""
        jd = dict(at=[-4, 5], rot=0); jd.update(j or {})
        td = dict(at=[5, 1], scale=3.4, anim="idle"); td.update(t or {})
        at = td.pop("at"); scale = round(td.pop("scale") * 0.68, 2); anim = td.pop("anim")  # 3.4 hid John: Tank ~2x John
        hero = None if (j is not None and j.get("hide")) else dict(id="hero", **{k: v for k, v in jd.items() if k != "hide"})
        tank = None if (t is not None and t.get("hide")) else dog(at, scale=scale, anim=anim, **{k: v for k, v in td.items() if k != "hide"})
        tgt = "prop:0" if focus == "tank" else "hero"
        if tank is None and focus == "tank": tgt = "hero"
        size, move = SHOTS[self.n % len(SHOTS)] if not shot else shot
        c = cam or {"target": tgt, "shot": size, "move": move, "angle": 20 if self.n % 2 == 0 else -20}
        acts = ([hero] if hero else []) + list(actors)
        for a in acts:
            if a.get("anim") in ACTOR_ANIM: a["anim"] = ACTOR_ANIM[a["anim"]]
        sc = {"text": text, "cam": c, "actors": acts,
              "props": ([tank] if tank else []) + [fix_prop(p) for p in props]}
        if self.n == 0: sc["transition"] = "whip"
        sc.update(extra)
        self.scenes.append(sc); self.n += 1
        return self

    def write(self):
        ep = {"title": self.title, "season": self.season, "time": self.time, "weather": self.weather,
              "base": "empty", "captionStyle": "word", "cast": self.cast, "world": self.world,
              "scenes": self.scenes, "words": None}
        d = os.path.join(ROOT, self.slug); os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, "episode.js"), "w", encoding="utf-8") as f:
            f.write("window.EPISODE = " + json.dumps(ep, indent=1, ensure_ascii=False) + ";\n")
        return len(self.scenes)

# worlds -------------------------------------------------------------
def room(floor="wood", fc="#c9a272", wall="#f3e6d0", extra=()):
    return [{"type": "room", "at": [0, 0], "w": 56, "d": 40, "h": 15, "floor": floor, "floorColor": fc, "wall": wall},
            {"type": "ground", "at": [0, 0], "size": [400, 400], "kind": "grass", "layer": 0}] + list(extra)

def yard(extra=()):
    return [{"type": "ground", "at": [0, 0], "size": [300, 300], "kind": "grass"},
            {"type": "ground", "at": [0, 14], "size": [60, 8], "kind": "concrete", "layer": 2},
            {"type": "house", "at": [0, -26], "w": 34, "d": 18, "h": 16, "color": "#f2e2c4"},
            {"type": "fence", "at": [0, 22], "length": 70},
            {"type": "tree", "at": [-30, -8], "h": 24}, {"type": "tree", "at": [32, -6], "h": 22},
            {"type": "flowers", "at": [-14, 12], "size": [6, 6]}, {"type": "flowers", "at": [16, 12], "size": [6, 6]},
            {"type": "building", "at": [-70, -70], "h": 22, "w": 30, "d": 20}] + list(extra)

def snow(extra=()):
    return [{"type": "ground", "at": [0, 0], "size": [300, 300], "kind": "grass", "color": "#f4f8ff"},
            {"type": "tree", "at": [-30, -14], "h": 26}, {"type": "tree", "at": [34, -10], "h": 24},
            {"type": "tree", "at": [-48, -30], "h": 28}, {"type": "house", "at": [0, -34], "w": 30, "d": 16, "h": 14}] + list(extra)
