from jt_lib import *

F = lambda **k: k
SLUG = "015-three-am"

def pup(x, z, color, anim="idle", s=1.5, **k):
    d = {"type": "dog", "at": [x, z], "scale": s, "anim": anim, "color": color}
    d.update(k)
    return d

# ---- world: square (0,0) with fountain + clock tower 3:00, shop row (bakery, police), park + river + bridge (x=150)
world = [
    {"type": "ground", "at": [0, 0], "size": [600, 400], "kind": "grass"},
    {"type": "ground", "at": [0, 4], "size": [70, 44], "kind": "concrete", "layer": 2},
    {"type": "ground", "at": [0, -20], "size": [300, 10], "kind": "asphalt", "layer": 2},
    {"type": "ground", "at": [0, -28], "size": [300, 6], "kind": "concrete", "layer": 2},
    {"type": "pool", "at": [0, -6], "w": 10, "d": 10},
    {"type": "rock", "at": [-6.5, -6], "scale": 1.1}, {"type": "rock", "at": [6.5, -6], "scale": 1.1},
    {"type": "shop", "at": [-40, -40], "w": 16, "d": 10, "h": 13, "brick": True, "sign": "BAKERY", "signColor": "#7a2e2e", "awning": "#d94b4b", "lit": True},
    {"type": "shop", "at": [-20, -40], "w": 14, "d": 10, "h": 12, "color": "#f3d9a8", "sign": "TOYS", "signColor": "#2b5fae", "awning": "#3f8fea", "lit": True},
    {"type": "clocktower", "at": [2, -46], "w": 11, "h": 32, "time": "3:00", "glow": True},
    {"type": "shop", "at": [22, -40], "w": 14, "d": 10, "h": 12, "color": "#cfe6d6", "sign": "BOOKS", "signColor": "#2f6b45", "awning": "#4fae4a"},
    {"type": "shop", "at": [44, -40], "w": 16, "d": 10, "h": 13, "color": "#cfd9ee", "sign": "POLICE", "signColor": "#1f3a73", "awning": "#2c4a8f", "lit": True},
    {"type": "house", "at": [-62, -36], "w": 14, "d": 10, "h": 7}, {"type": "house", "at": [66, -36], "w": 14, "d": 10, "h": 7},
    {"type": "building", "at": [-30, -80], "w": 26, "d": 16, "h": 26}, {"type": "building", "at": [34, -84], "w": 24, "d": 16, "h": 30},
    {"type": "streetlight", "at": [-24, -14]}, {"type": "streetlight", "at": [24, -14]}, {"type": "streetlight", "at": [-30, -26]},
    {"type": "streetlight", "at": [-10, -26]}, {"type": "streetlight", "at": [32, -26]}, {"type": "streetlight", "at": [52, -26]},
    {"type": "tree", "at": [-34, 4], "scale": 3.2}, {"type": "tree", "at": [36, 6], "scale": 3.0},
    {"type": "bench", "at": [-18, 18], "rot": 0}, {"type": "bench", "at": [18, 18], "rot": 0},
    {"type": "bush", "at": [-22, 26], "scale": 1.5}, {"type": "bush", "at": [24, 26], "scale": 1.5},
    # old park + river + bridge
    {"type": "ground", "at": [150, 0], "size": [110, 80], "kind": "grass"},
    {"type": "ground", "at": [150, -14], "size": [110, 16], "kind": "water", "layer": 2},
    {"type": "wall", "at": [150, -14], "y": 5.2, "size": [34, 0.7, 8], "kind": "wood", "color": "#8a6a45"},
    {"type": "wall", "at": [150, -17.6], "y": 5.9, "size": [34, 1.2, 0.5], "kind": "wood", "color": "#6f5436"},
    {"type": "wall", "at": [150, -10.4], "y": 5.9, "size": [34, 1.2, 0.5], "kind": "wood", "color": "#6f5436"},
    {"type": "wall", "at": [136, -14], "size": [2.2, 5.2, 7], "kind": "concrete", "color": "#8d8a84"},
    {"type": "wall", "at": [164, -14], "size": [2.2, 5.2, 7], "kind": "concrete", "color": "#8d8a84"},
    {"type": "tree", "at": [122, 6], "scale": 3.4}, {"type": "tree", "at": [178, 8], "scale": 3.2}, {"type": "tree", "at": [136, 24], "scale": 3.0},
    {"type": "tree", "at": [166, 26], "scale": 3.3}, {"type": "bush", "at": [142, 10], "scale": 1.6}, {"type": "bush", "at": [160, 12], "scale": 1.5},
    {"type": "bench", "at": [150, 20], "rot": 0}, {"type": "streetlight", "at": [128, 14]}, {"type": "streetlight", "at": [172, 14]},
    {"type": "rock", "at": [146, -2], "scale": 1.4}, {"type": "rock", "at": [158, -3], "scale": 1.2},
]

s = Story(SLUG, "Three AM", world, season="summer", time="night", cast=("cop", "baker", "grandma", "girl", "kid"))
s.crowd = []   # every scene lists its own townspeople

MOUND = lambda x, z, k=1.4: {"type": "ball", "at": [x, z], "scale": k, "color": "#5a3f28", "anim": "rise", "y": 0.2, "toY": 1.4}
BREAD = lambda x, z, y=2.2: {"type": "gift", "at": [x, z], "y": y, "color": "#d9a066", "scale": 0.9}
PUPS = lambda dx=0, anim="idle": [pup(154 + dx, -3, "#d9a066", anim), pup(158 + dx, -1, "#8a8a8a", anim), pup(162 + dx, -3, "#f0e0c0", anim)]

# 1 hook: 3:00 on the clock, Tank digging in the square
s.s("Every night at three, Tank disappears.", "tank", F(anim="idle", face="nervous", at=[-12, 14]),
    F(anim="hop", at=[3, 4], scale=3.8), props=[MOUND(3, 2)], shot=("wide", "orbit"))
# 2 John follows
s.s("Tonight, I followed him quietly.", "john", F(anim="walk", face="determined", at=[-22, 16], to=[-8, 12]),
    F(anim="walk", at=[10, 4], to=[4, 4], scale=3.8), shot=("medium", "flyby"))
# 3 digging
s.s("He was digging in the square.", "tank", F(anim="cower", face="nervous", at=[-8, 14]),
    F(anim="hop", at=[3, 4], scale=3.8), props=[MOUND(3, 1.5, 1.8), MOUND(5.5, 2.5, 1.1)], shot=("medium", "orbit"))
# 4 NEW EVENT: police flashlight
s.s("Suddenly, a police flashlight hit me.", "john", F(anim="scared", face="shock", at=[-8, 14]), F(anim="idle", hide=True),
    actors=[{"id": "cop", "at": [8, 12], "rot": 90, "anim": "point", "face": "angry", "hold": "flashlight"}], fx=["shake"], shot=("close", "crash"))
# 5 blame the dog
s.s("Officer, I swear it's the dog!", "john", F(anim="point", face="scared", at=[-4, 12], talk=True), F(anim="idle", hide=True),
    actors=[{"id": "cop", "at": [6, 12], "rot": 90, "anim": "crossArms", "face": "angry"}], shot=("medium", "push"))
# 6 Tank vanished
s.s("Tank vanished. I stood there, guilty.", "john", F(anim="shrug", face="sad", at=[-4, 12]), F(anim="idle", hide=True),
    actors=[{"id": "cop", "at": [6, 12], "rot": 90, "anim": "facepalm", "face": "angry"}], props=[MOUND(3, 4, 1.6)], shot=("wide", "pull"))
# 7 bakery: bread missing, Tank sneaks away with bread
s.s("The baker screamed: my bread's gone!", "tank", F(anim="shock", face="shock", at=[-30, -22]),
    F(anim="walk", at=[-34, -23], to=[-20, -22], scale=3.4), props=[BREAD(-34, -23, 3.6)],
    actors=[{"id": "baker", "at": [-42, -28], "rot": 70, "anim": "panic", "face": "shock", "talk": True}], shot=("medium", "flyby"))
# 8 chase through town
s.s("So I chased Tank through town.", "john", F(anim="run", face="determined", at=[-26, -18], to=[24, -18]),
    F(anim="run", at=[-12, -18], to=[60, -18], scale=3.4), props=[BREAD(-12, -18, 3.4)], shot=("wide", "track"))
# 9 into the old park (night over the river)
s.s("He ran into the old park.", "john", F(anim="run", face="determined", at=[116, 12], to=[134, 10]),
    F(anim="run", at=[128, 8], to=[150, 2], scale=3.4), props=[BREAD(128, 8, 3.4)], shot=("wide", "orbit"))
# 10 something moving under the bridge
s.s("Under the bridge, something was moving.", "john", F(anim="cower", face="nervous", at=[142, 8]), F(anim="idle", hide=True),
    props=PUPS(), shot=("medium", "push"))
# 11 puppies
s.s("Three hungry puppies were waiting there.", "tank", F(anim="idle", face="shock", at=[140, 10]),
    F(anim="walk", at=[148, 6], to=[155, 0], scale=3.4), props=[BREAD(150, 4, 3.2)] + PUPS(anim="hop"), shot=("medium", "orbit"))
# 12 feeding every night
s.s("Tank had been feeding them every night.", "tank", F(anim="idle", face="smile", at=[142, 10]),
    F(anim="give", at=[156, 0], scale=3.6), props=PUPS(anim="hop"), shot=("close", "push"))
# 13 officer cries
s.s("The officer wiped away a tear.", "john", F(anim="idle", face="smile", at=[142, 10]), F(anim="idle", at=[156, 0], scale=3.4),
    actors=[{"id": "cop", "at": [136, 6], "rot": 60, "anim": "facepalm", "face": "sad"}], props=PUPS(), shot=("medium", "pull"))
# 14 baker brings bread (dawn)
s.s("The baker brought them fresh bread.", "john", F(anim="idle", face="happy", at=[142, 10]), F(anim="idle", at=[156, 0], scale=3.4),
    actors=[{"id": "baker", "at": [136, 8], "rot": 70, "anim": "walk", "to": [144, 6], "face": "happy", "hold": "gift"},
            {"id": "grandma", "at": [132, 14], "rot": 70, "anim": "wave", "face": "happy"}],
    props=PUPS(anim="hop"), time="sunset", shot=("wide", "orbit"))
# 15 morning: every puppy adopted, back in the square
s.s("By morning, every puppy had a home.", "john", F(anim="cheer", face="laugh", at=[-10, 14]), F(anim="hop", at=[2, 8], scale=3.4),
    actors=[{"id": "girl", "at": [-2, 12], "rot": 0, "anim": "cheer", "face": "happy"},
            {"id": "grandma", "at": [10, 12], "rot": 0, "anim": "cheer", "face": "happy"},
            {"id": "kid", "at": [18, 10], "rot": 0, "anim": "cheer", "face": "happy"}],
    props=[pup(-4, 9, "#d9a066", "hop", 1.4), pup(8, 9, "#8a8a8a", "hop", 1.4), pup(16, 7, "#f0e0c0", "hop", 1.4)],
    time="morning", shot=("wide", "orbit"))
# 16 punchline: Tank gets a medal, John community service
s.s("Tank got a medal. I got community service.", "john", F(anim="facepalm", face="sad", at=[-10, 14]), F(anim="cheer", at=[2, 8], scale=3.6),
    actors=[{"id": "cop", "at": [-2, 14], "rot": 20, "anim": "point", "face": "smug"}],
    props=[{"type": "ball", "at": [2, 8], "y": 2.4, "scale": 0.7, "color": "#f5c518", "anim": "idle"}], time="morning", hold=1.6, shot=("medium", "push"))

if __name__ == "__main__":
    print(s.slug, s.write(), "scenes")
