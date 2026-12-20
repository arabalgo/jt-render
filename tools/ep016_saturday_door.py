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
])
s = Story(SLUG, "My dog wouldn't let me go to school", world, season="summer", time="morning", cast=("mom", "judge", "cop"))
s.crowd = []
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
