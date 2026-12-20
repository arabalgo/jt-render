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
    # townspeople who watch and react in the background of every scene
    "baker": person("Baker", "#f4f1ea", "#6d4c41", "tee", "#8d6e63", "buzz"),
    "kid": person("Kid", "#29b6f6", "#3e2723", "tee", "#455a64", "messy"),
    "grandma": person("Grandma", "#ab47bc", "#e0e0e0", "tee", "#5d4037", "bun", "glasses"),
    "mailman": person("Mailman", "#3f51b5", "#212121", "jacket", "#263238", "buzz"),
    "girl": person("Girl", "#ffca28", "#5d4037", "tee", "#6a1b9a", "bun"),
}
CROWD_OUT = [("baker", [-17, -8]), ("kid", [15, -9]), ("grandma", [-27, -2]), ("mailman", [26, -1])]
CROWD_IN = [("girl", [-21, -10]), ("grandma", [21, -11])]
CROWD_MOOD = ["idle", "talk", "point", "lookAround", "crossArms", "nod", "wave"]

def crowd_for(spots, i, text, fx, last):
    import math
    out = []
    for k, (cid, (x, z)) in enumerate(spots):
        if last: anim, face = "cheer", "laugh"
        elif "shake" in fx: anim, face = ("scared", "shock") if k % 2 else ("panic", "shock")
        elif "!" in text: anim, face = ("point", "shock") if k % 2 == 0 else ("lookUp", "shock")
        else: anim, face = CROWD_MOOD[(i + k * 3) % len(CROWD_MOOD)], ["smile", "happy", "nervous", "smug"][(i + k) % 4]
        out.append({"id": cid, "at": [x, z], "rot": round(math.degrees(math.atan2(-x, -z + 4))), "anim": anim, "face": face})
    return out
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
    d = {"type": "dog", "at": list(at), "scale": scale, "anim": PROP_ANIM.get(anim, anim), "color": color, "tank": True}
    d.update(k)
    return d

class Story:
    def __init__(self, slug, title, world, season="summer", time="day", weather="clear", cast=()):
        self.slug, self.title, self.world = slug, title, world
        self.season, self.time, self.weather = season, time, weather
        indoor = any(w.get("type") == "room" for w in world)
        self.crowd = CROWD_IN if indoor else CROWD_OUT
        self.cast = {k: CAST[k] for k in list(cast) + [c for c, _ in self.crowd]}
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
        if tgt == "prop:0" and size in ("close", "low"): size = "medium"   # close on big Tank = only his collar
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
        busy = {a.get("id") for sc in self.scenes for a in sc["actors"]}
        spots = [(c, p) for c, p in self.crowd if c not in busy]
        for i, sc in enumerate(self.scenes):
            sc["actors"] = sc["actors"] + crowd_for(spots, i, sc["text"], sc.get("fx", []), i == len(self.scenes) - 1)
        ep = {"title": self.title, "season": self.season, "time": self.time, "weather": self.weather,
              "base": "empty", "captionStyle": "word", "cast": self.cast, "world": self.world,
              "scenes": self.scenes, "words": None}
        d = os.path.join(ROOT, self.slug); os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, "episode.js"), "w", encoding="utf-8") as f:
            f.write("window.EPISODE = " + json.dumps(ep, indent=1, ensure_ascii=False) + ";\n")
        return len(self.scenes)

# worlds -------------------------------------------------------------
def room(floor="wood", fc="#c9a272", wall="#f3e6d0", extra=()):
    # a lived-in room: windows with sky, clock, shelves, plants (was an empty box)
    return [{"type": "room", "at": [0, 0], "w": 56, "d": 40, "h": 15, "floor": floor, "floorColor": fc, "wall": wall,
             "windows": [{"wall": "back", "x": -16, "y": 8, "w": 9, "h": 6}, {"wall": "back", "x": 16, "y": 8, "w": 9, "h": 6},
                         {"wall": "left", "x": 0, "y": 8, "w": 10, "h": 6}],
             "door": {"wall": "right", "x": -6}},
            {"type": "ground", "at": [0, 0], "size": [400, 400], "kind": "grass", "layer": 0},
            {"type": "wallclock", "at": [0, -19.6], "y": 11, "r": 1.6, "time": "4:20"},
            {"type": "bush", "at": [-25, -16], "scale": 1.6, "color": "#4f9e46"}, {"type": "bush", "at": [25, -16], "scale": 1.6, "color": "#4f9e46"},
            {"type": "flowers", "at": [-16, -18], "size": [6, 1.4]}, {"type": "flowers", "at": [16, -18], "size": [6, 1.4]},
            {"type": "bench", "at": [-22, 6], "rot": 90}] + list(extra)

def _town(snowy=False):
    g = "#f4f8ff" if snowy else None
    leaf = "#e9f1fb" if snowy else None
    w = [{"type": "ground", "at": [0, 0], "size": [400, 400], "kind": "grass", **({"color": g} if g else {})},
         {"type": "ground", "at": [0, -20], "size": [220, 10], "kind": "asphalt", "layer": 2},
         {"type": "ground", "at": [0, -28], "size": [220, 6], "kind": "concrete", "layer": 2},
         {"type": "ground", "at": [0, 16], "size": [60, 6], "kind": "concrete", "layer": 2},
         {"type": "shop", "at": [-40, -40], "w": 16, "d": 10, "h": 13, "brick": True, "sign": "BAKERY", "signColor": "#7a2e2e", "awning": "#d94b4b"},
         {"type": "shop", "at": [-20, -40], "w": 14, "d": 10, "h": 12, "color": "#f3d9a8", "sign": "TOYS", "signColor": "#2b5fae", "awning": "#3f8fea"},
         {"type": "clocktower", "at": [2, -46], "w": 11, "h": 32, "time": "4:20"},
         {"type": "shop", "at": [22, -40], "w": 14, "d": 10, "h": 12, "color": "#cfe6d6", "sign": "BOOKS", "signColor": "#2f6b45", "awning": "#4fae4a"},
         {"type": "shop", "at": [42, -40], "w": 16, "d": 10, "h": 13, "brick": True, "sign": "CAFE", "signColor": "#3a2a20", "awning": "#e8a33a"},
         {"type": "house", "at": [-62, -36], "w": 14, "d": 10, "h": 7}, {"type": "house", "at": [64, -36], "w": 14, "d": 10, "h": 7},
         {"type": "building", "at": [-30, -80], "w": 26, "d": 16, "h": 26}, {"type": "building", "at": [34, -84], "w": 24, "d": 16, "h": 30},
         {"type": "streetlight", "at": [-30, -26]}, {"type": "streetlight", "at": [-10, -26]}, {"type": "streetlight", "at": [12, -26]}, {"type": "streetlight", "at": [32, -26]},
         {"type": "tree", "at": [-34, -6], "scale": 3.2, **({"color": leaf} if leaf else {})}, {"type": "tree", "at": [36, -4], "scale": 3.0, **({"color": leaf} if leaf else {})},
         {"type": "tree", "at": [-52, 8], "scale": 3.4, **({"color": leaf} if leaf else {})}, {"type": "tree", "at": [54, 10], "scale": 3.2, **({"color": leaf} if leaf else {})},
         {"type": "bush", "at": [-22, 12], "scale": 1.5}, {"type": "bush", "at": [24, 12], "scale": 1.5}, {"type": "bush", "at": [-40, 18], "scale": 1.7},
         {"type": "fence", "at": [-30, 20], "length": 24}, {"type": "fence", "at": [30, 20], "length": 24},
         {"type": "cloud", "at": [-40, -120], "y": 46, "scale": 7}, {"type": "cloud", "at": [30, -130], "y": 54, "scale": 9}, {"type": "cloud", "at": [80, -110], "y": 40, "scale": 6}]
    if not snowy:
        w += [{"type": "flowers", "at": [-14, 14], "size": [6, 2]}, {"type": "flowers", "at": [14, 14], "size": [6, 2]}, {"type": "car", "at": [-24, -20], "rot": 90}]
    return w

def yard(extra=()):
    # a busy little town street behind the scene (shops, clock tower, trees, lamps, clouds)
    return _town() + list(extra)

def snow(extra=()):
    return _town(snowy=True) + list(extra)
