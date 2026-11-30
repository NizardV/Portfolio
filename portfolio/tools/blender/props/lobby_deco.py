"""
Décor du Lobby, « vide habité » (skill hub-props) : objets de hall / d'attente / de signalétique, rares, déplacés.
Idées issues de l'Architecture Tester Researcher (2026-11-30). Usage (depuis portfolio/) :
    "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python tools/blender/props/lobby_deco.py [-- <planche> ...]

-> public/hub/models/props/lobby_deco.glb : un nœud par objet, origine au centre de la base (z = 0), face avant vers -Y
   Blender (+z jeu). Pas de texture : matériaux unis nommés.
   poteau          : poteau à cordon en laiton, 1,0 m (la tête a un anneau pour la sangle).
   sangle          : sangle de 1 m le long de +X, origine à une extrémité, à 0,88 m : le jeu l'étire (scale x) à la longueur voulue.
   porteparapluies : porte-parapluies cylindrique 0,60 m, un parapluie fermé.
   sieges          : rangée de 4 sièges d'attente soudés sur poutre, 2,4 m, face vers -Y.
   ticket          : distributeur « prenez un numéro » sur pied, 1,25 m.
   afficheur       : afficheur mural « 0 » (objet mural, centre à 2,1 m).
   horloge         : horloge murale arrêtée à 3 h 07, 2 m de diamètre (trop grande), centre à 1,4 m.
   cendrier        : cendrier-poubelle sur pied, sable ratissé, 0,75 m.
   plante          : plante artificielle 2 m en bac, feuilles trop grandes (le jeu enfonce le bac dans le sol).
   sortie          : bloc « SORTIE » vert 0,35 x 0,12 x 0,16, origine au dos, centré (objet mural).
Planches : tools/blender/previews/props/<objet>.png
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
sys.path.insert(0, HERE)
import bpy  # noqa: E402
import lib  # noqa: E402
import lobby as base  # noqa: E402,F401  (export_unpacked)
from lib import join, mat, rbox, rcyl  # noqa: E402

M = {}


def materials():
    M.update(
        brass=mat("deco:brass", "#a98536", 0.32, 0.8),
        brass_worn=mat("deco:brass_worn", "#6e5a2a", 0.5, 0.6),
        chrome=mat("deco:chrome_dull", "#8f8c7e", 0.4, 0.7),
        belt=mat("deco:belt_mustard", "#8a6a1c", 0.8),
        belt_edge=mat("deco:belt_edge", "#4b3a14", 0.7),
        steel=mat("deco:steel_brown", "#6b5e48", 0.5, 0.5),
        steel_worn=mat("deco:steel_worn", "#8e7f5f", 0.55, 0.3),
        black=mat("deco:rubber", "#1b1915", 0.7),
        canopy=mat("deco:umbrella", "#3a2c1c", 0.85),
        green=mat("deco:exit_green", "#1f7a3a", 0.5),
        white=mat("deco:exit_white", "#e6e8dc", 0.6),
        plastic=mat("deco:plastic_beige", "#c9c0a2", 0.45),
        seat=mat("deco:seat_mustard", "#a77a22", 0.5),
        sand=mat("deco:sand", "#b49a64", 0.95),
        amber=mat("deco:amber", "#ffb030", 0.5, emit="#ffb030", emit_strength=1.0),
        cream=mat("deco:clock_face", "#d9d0b0", 0.7),
        leaf=mat("deco:leaf_plastic", "#34502a", 0.35),
        leaf2=mat("deco:leaf_plastic_light", "#4a6a35", 0.35),
        pot=mat("deco:pot", "#4d3d29", 0.6),
        soil=mat("deco:soil", "#2a2118", 0.95),
        ticket=mat("deco:ticket", "#b0412c", 0.6),
    )


# ---------------------------------------------------------------- poteau à sangle
def post(name):
    p = [rcyl("base", 0.17, 0.035, (0, 0, 0.0175), M["brass"], verts=28, bev=0.006, seg=2)]
    p.append(rcyl("base_top", 0.12, 0.02, (0, 0, 0.045), M["brass"], verts=28, bev=0.004))
    p.append(rcyl("stem", 0.019, 0.90, (0, 0, 0.50), M["brass"], verts=16))
    p.append(rcyl("collar", 0.026, 0.03, (0, 0, 0.15), M["brass"], verts=16, bev=0.003))
    p.append(rcyl("head", 0.034, 0.04, (0, 0, 0.935), M["brass"], verts=16, bev=0.006, seg=2))
    p.append(lib.sphere("ball", 0.032, (0, 0, 0.975), M["brass"], segs=16))
    p.append(rbox("hook", (0.012, 0.03, 0.03), (0, -0.036, 0.88), M["brass"], bev=0.002))
    o = join(name, p)
    return o


def strap(name):
    p = [rbox("band", (1.0, 0.004, 0.05), (0.5, 0, 0.88), M["belt"], bev=0.0015)]
    p.append(rbox("hem_a", (1.0, 0.0065, 0.004), (0.5, 0, 0.9), M["belt_edge"], bev=0.001))
    p.append(rbox("hem_b", (1.0, 0.0065, 0.004), (0.5, 0, 0.86), M["belt_edge"], bev=0.001))
    for x in (0.0, 1.0):
        p.append(rbox(f"end{x}", (0.03, 0.012, 0.055), (x + (0.015 if x == 0 else -0.015), 0, 0.88), M["brass"], bev=0.002))
    return join(name, p)


# ---------------------------------------------------------------- porte-parapluies
def umbrella_stand(name):
    p = [lib.cyl("body_dummy", 0.001, 0.001, (0, 0, 9), M["steel"])]  # placeholder removed below
    bpy.data.objects.remove(p.pop(), do_unlink=True)
    R, H = 0.14, 0.58
    p.append(rcyl("shell", R, H, (0, 0, H / 2), M["steel"], verts=28, bev=0.004))
    p.append(rcyl("rim", R + 0.006, 0.02, (0, 0, H - 0.01), M["brass"], verts=28, bev=0.003))
    p.append(rcyl("foot", R + 0.008, 0.02, (0, 0, 0.01), M["brass"], verts=28, bev=0.003))
    p.append(rcyl("tray", R - 0.012, 0.012, (0, 0, 0.03), M["black"], verts=24))
    # un parapluie fermé, appuyé de côté : canne + toile enroulée + poignée en crochet
    tilt = 0.17
    c, s_ = math.cos(tilt), math.sin(tilt)
    def at(h, off=0.0):
        return (-0.03 + s_ * (h - 0.05) + off, 0.0, 0.05 + c * (h - 0.05))
    p.append(rcyl("shaft", 0.006, 0.78, at(0.40), M["chrome"], verts=8, rot=(0, tilt, 0)))
    p.append(rcyl("canopy", 0.034, 0.52, at(0.52), M["canopy"], verts=14, rot=(0, tilt, 0), r2=0.016))
    p.append(rcyl("strap", 0.037, 0.04, at(0.50), M["black"], verts=14, rot=(0, tilt, 0)))
    hx, _, hz = at(0.79)
    p.append(lib.tube("hook", [(hx, 0, hz - 0.03), (hx, 0, hz + 0.01), (hx - 0.03, 0, hz + 0.04), (hx - 0.06, 0, hz + 0.03), (hx - 0.07, 0, hz - 0.01)], 0.011, M["black"], verts=8))
    o = join(name, p)
    return o


# ---------------------------------------------------------------- bloc SORTIE
def exit_sign(name):
    W, D, H = 0.35, 0.12, 0.16
    p = [rbox("case", (W, D, H), (0, -D / 2, 0), M["plastic"], bev=0.004)]
    p.append(rbox("face", (W - 0.02, 0.004, H - 0.02), (0, -D - 0.001, 0), M["green"], bev=0.001))
    # pictogramme réduit à des barres : un bonhomme qui court + une flèche (volontairement sommaire)
    p.append(rbox("bar1", (0.10, 0.003, 0.012), (-0.08, -D - 0.004, 0.0), M["white"]))
    p.append(rbox("bar2", (0.012, 0.003, 0.07), (-0.08, -D - 0.004, 0.0), M["white"]))
    p.append(rbox("arrow", (0.07, 0.003, 0.012), (0.09, -D - 0.004, 0.0), M["white"]))
    p.append(rbox("tip", (0.02, 0.003, 0.02), (0.125, -D - 0.004, 0.0), M["white"], rot=(0, 0.785, 0)))
    o = join(name, p)
    o["mount_height"] = 2.2
    return o


# ---------------------------------------------------------------- rangée de sièges d'attente (4, sur poutre)
def seats(name):
    p = [rbox("beam", (2.4, 0.07, 0.07), (0, 0.04, 0.30), M["steel"], bev=0.006)]
    for x in (-0.85, 0.85):
        p.append(rcyl(f"leg{x}", 0.03, 0.30, (x, 0.04, 0.15), M["steel"], verts=12))
        p.append(rcyl(f"foot{x}", 0.11, 0.015, (x, 0.04, 0.0075), M["steel"], verts=20, bev=0.003))
    for k in range(4):
        x = -0.9 + k * 0.6
        p.append(rbox(f"seat{k}", (0.54, 0.46, 0.05), (x, -0.02, 0.46), M["seat"], bev=0.015, seg=3, rot=(0.03, 0, 0)))
        p.append(rbox(f"back{k}", (0.54, 0.05, 0.36), (x, 0.24, 0.70), M["seat"], bev=0.015, seg=3, rot=(-0.1, 0, 0)))
        p.append(rbox(f"link{k}", (0.06, 0.06, 0.24), (x, 0.12, 0.40), M["steel"], bev=0.004))
    return join(name, p)


# ---------------------------------------------------------------- distributeur de tickets « prenez un numéro »
def ticket_stand(name):
    p = [rcyl("base", 0.2, 0.03, (0, 0, 0.015), M["steel"], verts=24, bev=0.005)]
    p.append(rcyl("pole", 0.025, 1.0, (0, 0, 0.53), M["steel"], verts=12))
    p.append(rbox("box", (0.2, 0.14, 0.22), (0, 0, 1.12), M["steel"], bev=0.01, seg=3))
    p.append(rbox("face", (0.17, 0.006, 0.12), (0, -0.074, 1.14), M["cream"], bev=0.002))
    p.append(rbox("slot", (0.1, 0.012, 0.012), (0, -0.074, 1.06), M["black"]))
    p.append(rbox("strip", (0.07, 0.003, 0.14), (0.01, -0.082, 0.99), M["ticket"], rot=(0, 0, 0.05)))
    return join(name, p)


# ---------------------------------------------------------------- afficheur mural « 0 »
def counter(name):
    W, D, H = 0.52, 0.12, 0.24
    p = [rbox("case", (W, D, H), (0, -D / 2, 0), M["black"], bev=0.006)]
    for z in (-0.07, 0.07):
        p.append(rbox(f"h{z}", (0.12, 0.004, 0.025), (0, -D - 0.001, z), M["amber"]))
    for x in (-0.07, 0.07):
        p.append(rbox(f"v{x}", (0.025, 0.004, 0.12), (x, -D - 0.001, 0), M["amber"]))
    o = join(name, p)
    o["mount_height"] = 2.1
    return o


# ---------------------------------------------------------------- horloge murale arrêtée (2 m de diamètre : trop grande)
def clock(name):
    R, D = 1.0, 0.07
    rot = (math.pi / 2, 0, 0)
    p = [rcyl("rim", R, D, (0, -D / 2, 0), M["brass_worn"], rot=rot, verts=48, bev=0.012, seg=2)]
    p.append(rcyl("face", R - 0.05, 0.01, (0, -D - 0.002, 0), M["cream"], rot=rot, verts=48))
    for k in range(12):
        a = math.tau * k / 12
        r0 = R - 0.14
        big = k % 3 == 0
        p.append(rbox(f"tick{k}", (0.03 if big else 0.018, 0.006, 0.14 if big else 0.08), (math.sin(a) * r0, -D - 0.008, math.cos(a) * r0), M["black"], rot=(0, -a, 0)))
    # arrêtée à 3 h 07
    ah = math.radians(90 + 3.5)
    am = math.radians(42)
    p.append(rbox("hand_h", (0.05, 0.008, 0.46), (math.sin(ah) * 0.23, -D - 0.014, math.cos(ah) * 0.23), M["black"], rot=(0, -ah, 0)))
    p.append(rbox("hand_m", (0.035, 0.008, 0.72), (math.sin(am) * 0.36, -D - 0.02, math.cos(am) * 0.36), M["black"], rot=(0, -am, 0)))
    p.append(rcyl("pin", 0.04, 0.012, (0, -D - 0.026, 0), M["brass"], rot=rot, verts=16))
    o = join(name, p)
    o["mount_height"] = 1.4
    return o


# ---------------------------------------------------------------- cendrier-poubelle sur pied, sable ratissé
def ashtray(name):
    p = [rcyl("base", 0.17, 0.03, (0, 0, 0.015), M["brass_worn"], verts=24, bev=0.005)]
    p.append(rcyl("pole", 0.028, 0.50, (0, 0, 0.28), M["brass_worn"], verts=12))
    p.append(rcyl("bowl", 0.16, 0.22, (0, 0, 0.62), M["steel"], verts=28, bev=0.006))
    p.append(rcyl("rim", 0.17, 0.02, (0, 0, 0.73), M["brass_worn"], verts=28, bev=0.004))
    p.append(rcyl("sand", 0.15, 0.01, (0, 0, 0.725), M["sand"], verts=28))
    for k in range(4):  # ratissé : quelques sillons
        p.append(rbox(f"rake{k}", (0.26, 0.012, 0.008), (0, -0.08 + k * 0.055, 0.733), M["steel_worn"], bev=0.002))
    return join(name, p)


# ---------------------------------------------------------------- plante artificielle (2 m, feuilles de plastique trop grandes)
def plant(name):
    p = [rcyl("pot", 0.2, 0.42, (0, 0, 0.21), M["pot"], verts=24, bev=0.008)]
    p.append(rcyl("rim", 0.215, 0.03, (0, 0, 0.405), M["pot"], verts=24, bev=0.006))
    p.append(rcyl("soil", 0.185, 0.01, (0, 0, 0.405), M["soil"], verts=20))
    p.append(rcyl("trunk", 0.025, 1.5, (0, 0, 1.1), M["steel"], verts=10, r2=0.015))
    for k in range(18):
        a = k * 2.399  # angle d'or
        h = 0.9 + 1.1 * (k / 18)
        r = 0.12 + 0.28 * (1 - k / 18) * 0.8 + 0.1
        leaf = lib.sphere(f"leaf{k}", 0.1, (math.cos(a) * r, math.sin(a) * r, h), M["leaf" if k % 3 else "leaf2"], segs=10, scale=(1.0, 0.18, 2.4))
        leaf.rotation_euler = (0.5, 0.0, a - math.pi / 2)
        bpy.context.view_layer.update()
        p.append(leaf)
    return join(name, p)


def main():
    lib.reset()
    lib._mats.clear()
    materials()
    nodes = {n: f(n) for n, f in {"poteau": post, "sangle": strap, "porteparapluies": umbrella_stand, "sortie": exit_sign, "sieges": seats, "ticket": ticket_stand, "afficheur": counter, "horloge": clock, "cendrier": ashtray, "plante": plant}.items()}
    for n, o in nodes.items():
        pts = [v.co for v in o.data.vertices]
        lo = [min(p[i] for p in pts) for i in range(3)]
        hi = [max(p[i] for p in pts) for i in range(3)]
        print(f"NODE {n}: {lib.mesh_tris(o)} triangles, {hi[0] - lo[0]:.3f} x {hi[1] - lo[1]:.3f} x {hi[2] - lo[2]:.3f} m")
    path, gltf = base.export_unpacked("lobby_deco")
    print(f"EXPORT {os.path.relpath(path, lib.ROOT)}")
    only = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    for n, o in nodes.items():
        if only and n not in only:
            continue
        print("SHEET", lib.contact_sheet(n, [o], n, lift=False))


main()
