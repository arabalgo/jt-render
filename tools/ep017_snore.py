from jt_lib import *
from jt_lib import _town
F = lambda **k: k
SLUG = "017-snore"
OX = 150   # the square lives at x=150, the house at the origin

def shift(items, dx):
    out = []
    for w in items:
        w = dict(w); w["at"] = [w["at"][0] + dx, w["at"][1]]; out.append(w)
    return out

town = [w for w in _town() if w["type"] not in ("ground", "car", "cloud") or w["type"] == "ground" and w["size"][0] < 300]
world = room(extra=shift(town, OX) + [
    {"type": "ground", "at": [OX, -4], "size": [90, 40], "kind": "concrete", "layer": 3},
    {"type": "pool", "at": [OX, -6], "w": 10, "d": 10},
    {"type": "rock", "at": [OX - 6.5, -6], "scale": 1.1}, {"type": "rock", "at": [OX + 6.5, -6], "scale": 1.1},
])
s = Story(SLUG, "My dog's snore evacuated the town", world, season="summer", time="night",
          cast=("mom", "neighbor", "judge", "cop", "baker", "kid", "grandma", "mailman", "girl"))
s.crowd = []
SQ = lambda x, z: [OX + x, z]
def crowd(anim, face, dx=0, fx=None, to=None):
    spots = [("baker", -18, 4), ("kid", 16, 6), ("grandma", -26, 12), ("mailman", 24, 14), ("girl", -8, 16)]
    out = []
    for cid, x, z in spots:
        a = {"id": cid, "at": [OX + x + dx, z], "rot": 0, "anim": anim, "face": face}
        if to: a["to"] = [OX + x + to, z]
        out.append(a)
    return out
TANKB = [8, -8]   # Tank asleep in the house

# 1 hook: the house shakes
s.s("My dog's snore shakes the whole house!", "john", F(anim="panic", face="shock", at=[-12, 4], rot=0), F(anim="idle", at=TANKB, scale=3.8),
    fx=["shake"], shot=("medium", "orbit"))
# 2 Mom's cups
s.s("Mom's cups fell. Every single one.", "john", F(anim="scared", face="shock", at=[-14, 6], rot=0), F(anim="idle", at=TANKB, scale=3.8),
    actors=[{"id": "mom", "at": [-6, -8], "rot": 0, "anim": "panic", "face": "shock", "hold": "cup"}], fx=["shake"], shot=("medium", "flyby"))
# 3 NEW EVENT: outside, neighbour in pyjamas, fountain waves
s.s("The neighbour ran out in pajamas.", "john", F(anim="scared", face="shock", at=SQ(-10, 8), rot=0), F(anim="idle", hide=True),
    actors=[{"id": "neighbor", "at": SQ(14, 4), "to": SQ(-4, 12), "rot": -90, "anim": "run", "face": "shock"}] + crowd("panic", "shock")[:2],
    fx=["shake"], shot=("wide", "orbit"))
# 4 police
s.s("Then the police arrived, sirens on.", "john", F(anim="scared", face="shock", at=SQ(-8, 10), rot=0), F(anim="idle", hide=True),
    actors=[{"id": "cop", "at": SQ(14, 2), "rot": 90, "anim": "point", "face": "shock", "hold": "flashlight"}] + crowd("scared", "shock")[:3],
    props=[{"type": "car", "at": SQ(24, -2), "rot": 90, "color": "#2c3e63"}], fx=["shake"], shot=("medium", "push"))
# 5 mayor
s.s("The mayor shouted: evacuate the town!", "john", F(anim="idle", face="shock", at=SQ(-8, 12), rot=0), F(anim="idle", hide=True),
    actors=[{"id": "judge", "at": SQ(2, 6), "rot": 0, "anim": "point", "face": "angry", "talk": True}] + crowd("scared", "shock")[:3],
    fx=["shake"], shot=("medium", "push"))
# 6 stampede
s.s("The whole street ran away screaming.", "john", F(anim="run", face="scared", at=SQ(-10, 12), to=SQ(40, 12), rot=-90), F(anim="idle", hide=True),
    actors=crowd("run", "scared", to=50), shot=("wide", "track"))
# 7 secret weapon: the sock
s.s("Only I stayed. With my secret weapon: a sock.", "john", F(anim="point", face="determined", at=[-2, 0], rot=90, hold="gift"), F(anim="idle", at=TANKB, scale=3.8),
    props=[{"type": "gift", "at": [-1, -1], "y": 3.4, "color": "#ffffff", "scale": 0.9}], fx=["shake"], shot=("medium", "push"))
# 8 sock on the nose
s.s("I put it on his nose.", "john", F(anim="give", face="smug", at=[2, -4], rot=90), F(anim="idle", at=TANKB, scale=3.8),
    props=[{"type": "gift", "at": [4.5, -6], "y": 3.6, "color": "#ffffff", "scale": 0.7}], shot=("medium", "orbit"))
# 9 silence
s.s("Silence. Perfect silence.", "john", F(anim="idle", face="smile", at=[-2, 0], rot=90), F(anim="idle", at=TANKB, scale=3.8),
    shot=("wide", "pull"))
# 10 town cheers
s.s("The town cheered and came back.", "john", F(anim="cheer", face="laugh", at=SQ(-6, 12), rot=0), F(anim="idle", hide=True),
    actors=crowd("cheer", "laugh"), shot=("wide", "orbit"))
# 11 the yawn
s.s("Then Tank yawned in his sleep.", "john", F(anim="idle", face="nervous", at=[-2, 0], rot=90), F(anim="hop", at=TANKB, scale=3.9),
    fx=["shake"], shot=("medium", "push"))
# 12 punchline
s.s("And everyone ran again. I ran first.", "john", F(anim="run", face="scared", at=SQ(-6, 12), to=SQ(60, 12), rot=-90), F(anim="idle", at=SQ(2, 4), scale=3.8),
    actors=crowd("run", "scared", to=40), fx=["shake"], hold=1.6, shot=("wide", "track"))

if __name__ == "__main__":
    print(s.slug, s.write(), "scenes")
