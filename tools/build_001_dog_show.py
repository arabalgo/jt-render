import json, sys, os

TANK = "#b06a3b"
EP = {
    "title": "Dog Show",
    "season": "summer",
    "time": "day",
    "weather": "clear",
    "base": "empty",
    "captionStyle": "word",
    "cast": {
        "judge": {
            "name": "Judge", "skin": "#f0c29a", "tall": False,
            "shirt": {"color": "#222831", "pattern": "plain", "style": "suit", "tie": "#c0392b", "tee": "#ffffff"},
            "pants": {"color": "#222831", "shoe": "#111111"},
            "hair": {"style": "swoop", "color": "#555555"},
            "hat": {"style": "none"},
            "face": {"eyes": "glasses", "beard": None},
        }
    },
    "world": [
        {"type": "ground", "at": [0, 0], "size": [260, 260], "kind": "grass"},
        {"type": "ground", "at": [0, 0], "size": [40, 26], "kind": "tiles", "layer": 2},
        {"type": "wall", "at": [0, -16], "size": [34, 1.6, 8], "kind": "wood"},
        {"type": "sign", "at": [-10, -14], "text": "DOG SHOW", "h": 9},
        {"type": "crate", "at": [5, -10.5], "h": 3.6, "color": "#f2c230"},
        {"type": "bench", "at": [-16, -22]}, {"type": "bench", "at": [-8, -22]},
        {"type": "bench", "at": [0, -22]}, {"type": "bench", "at": [8, -22]},
        {"type": "bench", "at": [16, -22]},
        {"type": "tree", "at": [-34, -20], "h": 24}, {"type": "tree", "at": [36, -18], "h": 22},
        {"type": "flowers", "at": [-20, 12], "size": [6, 6]}, {"type": "flowers", "at": [22, 13], "size": [6, 6]},
        {"type": "bush", "at": [-28, 6]}, {"type": "bush", "at": [30, 5]},
        {"type": "building", "at": [-60, -70], "h": 20, "w": 30, "d": 20},
        {"type": "building", "at": [50, -80], "h": 24, "w": 28, "d": 20},
    ],
    "scenes": [],
    "words": None,
}

def dog(at, color=TANK, scale=3.4, anim="idle", **k):
    k = {key: (round(v * 0.68, 2) if key in ("scaleTo",) else v) for key, v in k.items()}
    d = {"type": "dog", "at": at, "scale": round(scale * 0.68, 2), "anim": anim, "color": color}
    d.update(k)
    return d

def S(text, cam, actors=None, props=None, **k):
    s = {"text": text, "cam": cam}
    if actors: s["actors"] = actors
    if props: s["props"] = props
    s.update(k)
    return s

hero = lambda at=(-4, 4), **k: dict({"id": "hero", "at": list(at), "rot": 0}, **k)

sc = EP["scenes"]
sc.append(S("My dog just won the dog show…",
    {"target": "prop:0", "shot": "wide", "move": "orbit", "angle": 20},
    [hero((-5, 3), anim="cheer", face="happy")],
    [dog([5, -10.5], scale=3.4, y=3.6, anim="idle")], transition="whip"))
sc.append(S("without opening his eyes!",
    {"target": "prop:0", "shot": "close", "move": "push"},
    None, [dog([5, -10.5], scale=3.4, y=3.6, anim="idle")]))
sc.append(S("I trained him every single day.",
    {"target": "hero", "shot": "medium", "move": "flyby", "angle": 15},
    [hero((-4, 3), anim="point", face="determined", talk=True)],
    [dog([6, 3], anim="idle")]))
sc.append(S("He slept every single day.",
    {"target": "prop:0", "shot": "medium", "move": "orbit", "angle": -25},
    [hero((-6, 4), anim="facepalm", face="sad")],
    [dog([3, 3], anim="idle", scaleTo=3.0, scaleAt=0.3)]))
sc.append(S("Then I waved a steak at him.",
    {"target": "hero", "shot": "medium", "move": "push", "angle": 20},
    [hero((-3, 3), anim="wave", face="smug", hold="gift")],
    [dog([6, 3], anim="idle")]))
sc.append(S("He grabbed it. Still asleep!",
    {"target": "prop:0", "shot": "close", "move": "crash"},
    [hero((-3, 3), anim="give", face="shock", hold="gift")],
    [dog([3, 3], anim="hop", scale=3.8)], fx=["shake"]))
sc.append(S("Other dogs jumped through hoops.",
    {"pos": [-2, 7, 26], "pos2": [4, 6, 24], "look": [0, 3, 0], "look2": [2, 3, 0]},
    None,
    [dog([-12, 0], "#d9a066", 3.0, "hop"), dog([-4, -3], "#2f2f2f", 3.0, "hop"),
     dog([6, 0], "#f2f2f2", 3.0, "hop"), dog([14, -3], "#8a8a8a", 3.0, "hop")]))
sc.append(S("Tank snored on the mat.",
    {"target": "prop:0", "shot": "low", "move": "tiltUp"},
    None,
    [dog([0, 2], anim="idle", scaleTo=3.6, scaleAt=0.4)]))
sc.append(S("The judge cried: perfect calm!",
    {"target": "judge", "shot": "medium", "move": "push", "angle": 20},
    [{"id": "judge", "at": [-3, 3], "rot": 0, "anim": "cheer", "face": "happy", "talk": True}],
    [dog([5, 3], anim="idle")]))
sc.append(S("A blue ribbon for the sleeper.",
    {"target": "judge", "shot": "medium", "move": "orbit", "angle": -20},
    [{"id": "judge", "at": [-3, 3], "rot": 60, "anim": "give", "face": "smile", "hold": "gift"},
     hero((-9, 5), anim="shrug", face="shock")],
    [dog([3, 3], anim="idle")]))
sc.append(S("Then every dog lay down.",
    {"pos": [0, 9, 26], "pos2": [-4, 8, 24], "look": [0, 2, 0], "look2": [0, 2, 0]},
    None,
    [dog([-12, 0], "#d9a066", 2.6, "idle"), dog([-4, -3], "#2f2f2f", 2.6, "idle"),
     dog([6, 0], "#f2f2f2", 2.6, "idle"), dog([14, -3], "#8a8a8a", 2.6, "idle")]))
sc.append(S("The whole hall fell asleep.",
    {"target": [0, 0, -4], "shot": "high", "move": "orbit"},
    [{"id": "kid1", "at": [-14, -18], "rot": 0, "anim": "lie"},
     {"id": "kid2", "at": [-6, -18], "rot": 0, "anim": "lie"},
     {"id": "kid3", "at": [2, -18], "rot": 0, "anim": "lie"},
     {"id": "kid4", "at": [10, -18], "rot": 0, "anim": "lie"},
     {"id": "judge", "at": [-2, 2], "rot": 0, "anim": "lie"}],
    [dog([5, 3], anim="idle")]))
sc.append(S("And I was the only one awake.",
    {"target": "hero", "shot": "close", "move": "push"},
    [hero((0, 3), anim="lookAround", face="nervous")],
    [dog([6, 3], anim="idle")]))
sc.append(S("Tank opened one eye… and pushed the trophy to me.",
    {"target": "hero", "shot": "medium", "move": "flyby", "angle": 20},
    [hero((0, 4), anim="nod", face="happy")],
    [dog([8, 2], anim="walk", to=[3, 2], until=0.7)]))
sc.append(S("Then he slept on my shoe.",
    {"target": "hero", "shot": "medium", "move": "pull", "angle": 25},
    [hero((0, 4), anim="idle", face="smile")],
    [dog([2.2, 4.2], anim="idle", scale=3.0)], hold=1.4))

out = os.path.join(os.path.dirname(__file__), "..", "episodes", "001-dog-show", "episode.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("window.EPISODE = " + json.dumps(EP, indent=2, ensure_ascii=False) + ";\n")
print("wrote", out, len(sc), "scenes")
