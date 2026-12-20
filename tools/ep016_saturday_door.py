from jt_lib import *
F = lambda **k: k
SLUG = "016-saturday-door"

def shift(items, dx):
    out = []
    for w in items:
        w = dict(w); w["at"] = [w["at"][0] + dx, w["at"][1]]; out.append(w)
    return out

# home interior (room at origin) + back gate + road + school at x~120
world = room(extra=[
    {"type": "ground", "at": [10, -34], "size": [260, 8], "kind": "asphalt", "layer": 2},
    {"type": "ground", "at": [10, -41], "size": [260, 6], "kind": "concrete", "layer": 2},
    {"type": "fence", "at": [8, -30], "length": 18},
    {"type": "shop", "at": [124, -62], "w": 44, "d": 16, "h": 20, "color": "#d9b38c", "sign": "SCHOOL", "signColor": "#7a2e2e", "awning": "#3f8fea"},
    {"type": "tree", "at": [86, -52], "scale": 3.2}, {"type": "tree", "at": [160, -50], "scale": 3.2},
    {"type": "streetlight", "at": [60, -45]}, {"type": "streetlight", "at": [100, -45]},
    {"type": "ground", "at": [-10, 4], "size": [14, 9], "kind": "concrete", "color": "#d96b8a", "layer": 3},
    # extra background life: neighbour houses, parked cars, trees, bushes, benches, lamps along the road
    {"type": "house", "at": [-48, -50], "w": 14, "d": 10, "h": 8}, {"type": "house", "at": [-20, -54], "w": 14, "d": 10, "h": 7},
    {"type": "house", "at": [20, -56], "w": 16, "d": 10, "h": 8}, {"type": "house", "at": [52, -54], "w": 14, "d": 10, "h": 7},
    {"type": "building", "at": [78, -78], "w": 22, "d": 14, "h": 24},
    {"type": "car", "at": [30, -33], "rot": 90}, {"type": "car", "at": [74, -35], "rot": 90}, {"type": "car", "at": [-30, -33], "rot": 90},
    {"type": "tree", "at": [-6, -48], "scale": 3.0}, {"type": "tree", "at": [36, -50], "scale": 3.4}, {"type": "tree", "at": [66, -49], "scale": 3.1},
    {"type": "bush", "at": [2, -46], "scale": 1.5}, {"type": "bush", "at": [44, -47], "scale": 1.6}, {"type": "bush", "at": [96, -48], "scale": 1.7},
    {"type": "bench", "at": [88, -44], "rot": 180}, {"type": "bench", "at": [-8, -44], "rot": 180},
    {"type": "streetlight", "at": [20, -45]}, {"type": "streetlight", "at": [-20, -45]},
    {"type": "flowers", "at": [108, -52], "size": [8, 1.6]}, {"type": "flowers", "at": [140, -52], "size": [8, 1.6]},
    {"type": "fence", "at": [124, -50], "length": 36},
    {"type": "cloud", "at": [20, -120], "y": 46, "scale": 7}, {"type": "cloud", "at": [100, -130], "y": 52, "scale": 9},
])
s = Story(SLUG, "My dog wouldn't let me go to school", world, season="summer", time="morning", cast=("mom", "judge", "cop", "neighbor", "baker", "kid", "grandma", "mailman", "girl"))
s.crowd = []
# background people per scene number (1-based). Scenes 7-9 stay empty on purpose: "Nobody was there".
_BG = {
 1: [("mom", [-8, -12], "panic", "shock"), ("grandma", [-20, -12], "lookAround", "nervous")],
 2: [("mom", [-8, -12], "point", "shock"), ("girl", [-22, -12], "lookAround", "smile")],
 3: [("mom", [-6, -12], "scared", "shock"), ("grandma", [-20, -12], "panic", "shock"), ("girl", [-22, 4], "scared", "shock")],
 4: [("neighbor", [30, -30], "lookUp", "shock"), ("kid", [-10, -32], "point", "laugh")],
 5: [("neighbor", [34, -30], "point", "shock"), ("kid", [-6, -32], "lookAround", "smug"), ("baker", [-22, -33], "talk", "smile")],
 6: [("mailman", [38, -44], "wave", "smile"), ("baker", [54, -44], "lookAround", "shock"), ("kid", [26, -44], "point", "laugh")],
 10: [("mailman", [100, -46], "idle", "smile")],
 11: [("baker", [72, -44], "wave", "smile"), ("grandma", [60, -44], "wave", "happy"), ("kid", [88, -44], "nod", "smile")],
 12: [("mom", [-16, -12], "crossArms", "smile"), ("girl", [-22, -4], "wave", "happy")],
 13: [("mom", [-16, -12], "nod", "happy"), ("grandma", [-22, -4], "idle", "smile")],
}
_orig_s = s.s
def _s(*a, **k):
    n = s.n + 1
    acts = list(k.pop("actors", ())) + [{"id": i, "at": at, "rot": 0, "anim": an, "face": fc} for i, at, an, fc in _BG.get(n, [])]
    return _orig_s(*a, actors=acts, **k)
s.s = _s
DOOR = [25, -6]
COUCH = {"type": "wall", "at": [22, -6], "size": [5, 4.5, 15], "kind": "wood", "color": "#8e5aa8"}

# 1 hook
s.s("My dog blocked the door. I was late!", "john", F(anim="panic", face="shock", at=[16, -6], rot=-90), F(anim="idle", at=DOOR, scale=3.6, rot=0),
    shot=("medium", "push"))
# 2 left / rolled left
s.s("I went left. He rolled left.", "john", F(anim="walk", face="nervous", at=[16, -6], to=[16, 2], rot=-90),
    F(anim="walk", at=[25, -6], to=[25, 2], scale=3.6), shot=("wide", "track"))
# 3 NEW EVENT: the couch
s.s("Then he dragged the whole couch over.", "john", F(anim="scared", face="shock", at=[14, 0], rot=-90),
    F(anim="walk", at=[28, 6], to=[27, -6], scale=3.6), props=[COUCH], fx=["shake"], shot=("medium", "orbit"))
# 4 out the window (outside, back of the house)
s.s("So I jumped out the window.", "john", F(anim="run", face="determined", at=[16, -14], to=[16, -28], rot=180), F(anim="idle", hide=True),
    shot=("medium", "flyby"))
# 5 Tank waits at the gate
s.s("He was already waiting at the gate.", "john", F(anim="scared", face="shock", at=[22, -26], rot=-90), F(anim="idle", at=[10, -28], scale=3.6),
    shot=("medium", "orbit"))
# 6 chase
s.s("I ran past the gate. He sprinted ahead.", "john", F(anim="run", face="determined", at=[10, -38], to=[70, -38], rot=-90),
    F(anim="run", at=[14, -36], to=[92, -38], scale=3.6), shot=("wide", "track"))
# 7 school empty
s.s("I reached school. Nobody was there.", "john", F(anim="lookAround", face="nervous", at=[104, -42], rot=0),
    F(anim="idle", at=[112, -42], scale=3.6), shot=("wide", "pull"))
# 8 the sign (huge)
SIGN = {"type": "sign", "at": [118, -46], "text": "CLOSED - IT'S SATURDAY", "h": 12, "color": "#b71c1c"}
s.s("The sign said: closed, it's Saturday.", "john", F(anim="facepalm", face="shock", at=[108, -44], rot=0), F(anim="idle", at=[126, -42], scale=3.6),
    props=[SIGN], cam={"target": "prop:1", "shot": "medium", "move": "push", "angle": 0})
# 9 Tank sits beside
s.s("Tank sat beside me. Quietly.", "john", F(anim="idle", face="sad", at=[108, -42], rot=0), F(anim="idle", at=[116, -42], scale=3.6),
    props=[SIGN], shot=("medium", "orbit"))
# 10 he was telling me
s.s("He had been trying to tell me!", "john", F(anim="point", face="shock", at=[108, -42], rot=0, talk=True), F(anim="nod", at=[116, -42], scale=3.6),
    shot=("medium", "push"))
# 11 walk home
s.s("We walked home together.", "john", F(anim="walk", face="smile", at=[100, -40], to=[50, -40], rot=-90),
    F(anim="walk", at=[106, -40], to=[56, -40], scale=3.6), shot=("wide", "track"))
# 12 pillow
s.s("He gave me my pillow.", "john", F(anim="idle", face="smile", at=[-10, 6], rot=0), F(anim="give", at=[-4, 6], scale=3.6),
    props=[{"type": "gift", "at": [-6, 6], "y": 2.6, "color": "#ffffff", "scale": 1.1}], shot=("medium", "push"))
# 13 punchline
s.s("My dog was right. Again.", "john", F(anim="lie", face="sleepy", at=[-10, 4], rot=0), F(anim="idle", at=[24, -6], scale=3.6),
    props=[{"type": "gift", "at": [-13, 4], "y": 1.0, "color": "#ffffff", "scale": 1.1}], hold=1.6, shot=("wide", "pull"))

if __name__ == "__main__":
    print(s.slug, s.write(), "scenes")
