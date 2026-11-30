"""
Décor du Lobby, « vide habité » (skill hub-props) : le mobilier de bureau qu'on trouve laissé là. Usage (depuis portfolio/) :
    "C:\\Program Files\\Blender Foundation\\Blender 5.3\\blender.exe" --background --python tools/blender/props/lobby_deco.py [-- <planche> ...]

-> public/hub/models/props/lobby_deco.glb : un nœud par objet, origine au centre de la base (z = 0), face avant vers -Y
   Blender (+z jeu). Pas de texture : matériaux unis nommés.
   bureau   : bureau métallique 1,40 x 0,70 x 0,74 avec un moniteur CRT éteint et un clavier (le tout posé comme laissé).
   fauteuil : fauteuil de bureau à roulettes, assise 46 cm, dossier à 0,95 m.
   classeur : classeur 4 tiroirs 0,47 x 0,62 x 1,32.
   panneau  : panneau « sol glissant » de chantier, 0,30 x 0,60.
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
from lib import box, join, mat, rbox, rcyl, wear  # noqa: E402

M = {}


def materials():
    M.update(
        steel=mat("deco:steel", "#8d9189", 0.45, 0.6),
        steel_worn=mat("deco:steel_worn", "#b9b6a6", 0.55, 0.3),
        grey=mat("deco:grey_paint", "#9a9c93", 0.55),
        grey_dark=mat("deco:grey_dark", "#52544f", 0.6),
        laminate=mat("deco:laminate", "#b9ab86", 0.5),
        laminate_edge=mat("deco:laminate_edge", "#7a6b4c", 0.6),
        plastic=mat("deco:plastic_beige", "#c9c0a2", 0.45),
        plastic_old=mat("deco:plastic_yellowed", "#bcae80", 0.5),
        screen=mat("deco:screen_off", "#101312", 0.08),
        black=mat("deco:rubber", "#161614", 0.7),
        fabric=mat("deco:fabric", "#3d4651", 0.95),
        fabric_worn=mat("deco:fabric_worn", "#5d646a", 0.95),
        yellow=mat("deco:warning_yellow", "#d6b317", 0.45),
        label=mat("deco:label", "#d8d2bd", 0.8),
    )


def bottom_wear(o, mat_name, h):
    wear(o, M[mat_name], lambda c: c.z < h or math.sin(c.x * 71 + c.y * 53) > 0.93)
    return o


# ---------------------------------------------------------------- bureau
def desk(name):
    W, D, H, T = 1.40, 0.70, 0.74, 0.03
    p = []
    p.append(rbox("top", (W, D, T), (0, 0, H - T / 2), M["laminate"], bev=0.004))
    p.append(rbox("top_edge", (W + 0.004, D + 0.004, 0.008), (0, 0, H - T + 0.004), M["laminate_edge"], bev=0.002))
    # côté gauche : panneau plein ; côté droit : caisson de 3 tiroirs
    p.append(rbox("side_l", (0.03, D - 0.06, H - T), (-W / 2 + 0.03, 0.0, (H - T) / 2), M["steel"], bev=0.004))
    cx = W / 2 - 0.22
    p.append(rbox("ped", (0.40, D - 0.08, H - T - 0.06), (cx, 0.0, 0.06 + (H - T - 0.06) / 2), M["steel"], bev=0.004))
    for k in range(3):
        z = 0.09 + k * 0.21 + 0.09
        p.append(rbox(f"dr{k}", (0.37, 0.018, 0.18), (cx, -(D - 0.08) / 2 - 0.006, z), M["steel_worn"] if k == 1 else M["steel"], bev=0.004))
        p.append(rbox(f"dh{k}", (0.12, 0.012, 0.016), (cx, -(D - 0.08) / 2 - 0.024, z + 0.05), M["grey_dark"], bev=0.003))
    p.append(rbox("modesty", (W - 0.5, 0.012, 0.28), (-0.12, D / 2 - 0.1, H - T - 0.14), M["steel"], bev=0.003))
    for x in (-W / 2 + 0.05, cx - 0.2 - 0.0):
        p.append(rbox("foot", (0.04, D - 0.08, 0.06), (x if x < 0 else cx, 0.0, 0.03), M["grey_dark"], bev=0.003))
    for o in p:
        if o.name.startswith("dr") or o.name in ("side_l", "ped"):
            wear(o, M["steel_worn"], lambda c: c.z < 0.12 or math.sin(c.x * 97 + c.z * 41) > 0.94)
    # moniteur CRT 14" : coque, écran bombé, pied pivotant
    mx, my = -0.30, 0.04
    p.append(rbox("crt_body", (0.36, 0.36, 0.30), (mx, my + 0.08, H + 0.04 + 0.155), M["plastic_old"], bev=0.012, seg=3))
    p.append(rbox("crt_back", (0.24, 0.20, 0.20), (mx, my + 0.32, H + 0.04 + 0.145), M["plastic_old"], bev=0.01, seg=3))
    p.append(rbox("crt_bezel", (0.34, 0.012, 0.28), (mx, my - 0.108, H + 0.04 + 0.16), M["plastic"], bev=0.004))
    p.append(rbox("crt_glass", (0.27, 0.010, 0.21), (mx, my - 0.116, H + 0.04 + 0.165), M["screen"], bev=0.005, seg=3))
    p.append(rbox("crt_foot", (0.26, 0.24, 0.035), (mx, my + 0.08, H + 0.0175), M["plastic_old"], bev=0.008))
    p.append(rbox("crt_led", (0.006, 0.004, 0.006), (mx + 0.12, my - 0.116, H + 0.04 + 0.04), M["grey_dark"]))
    # clavier + souris, de travers
    p.append(rbox("kb", (0.46, 0.17, 0.022), (-0.24, -0.25, H + 0.011), M["plastic_old"], bev=0.004, rot=(0, 0, 0.12)))
    for r in range(4):
        p.append(rbox(f"keys{r}", (0.42, 0.028, 0.008), (-0.24 + 0.012 * r * 0.1, -0.30 + r * 0.033, H + 0.026), M["grey_dark"], bev=0.002, rot=(0, 0, 0.12)))
    p.append(rbox("mouse", (0.06, 0.10, 0.03), (0.0, -0.24, H + 0.015), M["plastic_old"], bev=0.01, seg=3))
    # un tas de papiers et une tasse posés au bord
    p.append(rbox("papers", (0.22, 0.30, 0.025), (0.25, 0.05, H + 0.0125), M["label"], bev=0.002, rot=(0, 0, -0.2)))
    p.append(rcyl("mug", 0.04, 0.095, (0.05, -0.10, H + 0.0475), M["grey"], verts=14, bev=0.003))
    return join(name, p)


# ---------------------------------------------------------------- fauteuil
def chair(name):
    p = []
    seat_h = 0.46
    p.append(rcyl("hub", 0.03, 0.16, (0, 0, 0.20), M["grey_dark"], verts=12))
    p.append(rcyl("column", 0.022, 0.26, (0, 0, seat_h - 0.1), M["steel"], verts=12))
    for k in range(5):  # étoile à 5 branches + roulettes
        a = math.tau * k / 5 + 0.3
        bx, by = math.cos(a) * 0.14, math.sin(a) * 0.14
        p.append(rbox(f"arm{k}", (0.29, 0.04, 0.025), (bx, by, 0.065), M["grey_dark"], bev=0.004, rot=(0, 0, a)))
        p.append(rcyl(f"wheel{k}", 0.025, 0.02, (math.cos(a) * 0.27, math.sin(a) * 0.27, 0.025), M["black"], rot=(math.pi / 2, 0, a + math.pi / 2), verts=10))
    p.append(rbox("seat", (0.48, 0.46, 0.07), (0, 0.0, seat_h), M["fabric"], bev=0.02, seg=3))
    p.append(rbox("seat_pad", (0.44, 0.42, 0.02), (0, -0.01, seat_h + 0.04), M["fabric_worn"], bev=0.008, seg=2))
    p.append(rbox("back_post", (0.05, 0.03, 0.22), (0, 0.22, seat_h + 0.12), M["grey_dark"], bev=0.004))
    p.append(rbox("back", (0.44, 0.07, 0.42), (0, 0.24, seat_h + 0.37), M["fabric"], bev=0.02, seg=3, rot=(-0.08, 0, 0)))
    for s in (-1, 1):
        p.append(rbox(f"armrest{s}", (0.04, 0.26, 0.025), (s * 0.27, 0.02, seat_h + 0.22), M["grey_dark"], bev=0.004))
        p.append(rbox(f"armpost{s}", (0.03, 0.03, 0.18), (s * 0.27, 0.10, seat_h + 0.125), M["grey_dark"], bev=0.004))
    for o in p:
        if o.name in ("seat", "back"):
            wear(o, M["fabric_worn"], lambda c: abs(c.x) < 0.14 and c.z > seat_h - 0.01 and math.sin(c.y * 40) > 0.2)
    return join(name, p)


# ---------------------------------------------------------------- classeur
def cabinet(name):
    W, D, H = 0.47, 0.62, 1.32
    p = [rbox("shell", (W, D, H - 0.04), (0, 0, 0.04 + (H - 0.04) / 2), M["grey"], bev=0.006, seg=2)]
    p.append(rbox("plinth", (W - 0.02, D - 0.04, 0.04), (0, 0, 0.02), M["grey_dark"], bev=0.003))
    n = 4
    dh = (H - 0.08) / n
    for k in range(n):
        z = 0.06 + dh * (k + 0.5)
        p.append(rbox(f"front{k}", (W - 0.02, 0.014, dh - 0.016), (0, -D / 2 - 0.004, z), M["grey"], bev=0.004))
        p.append(rbox(f"grip{k}", (0.15, 0.022, 0.03), (0, -D / 2 - 0.02, z + dh * 0.22), M["grey_dark"], bev=0.004))
        p.append(rbox(f"label{k}", (0.09, 0.003, 0.04), (0, -D / 2 - 0.0125, z + dh * 0.05), M["label"]))
    p.append(rbox("lock", (0.02, 0.01, 0.02), (0.15, -D / 2 - 0.014, 1.18), M["steel"], bev=0.002))
    for o in p:
        if o.name.startswith("front") or o.name == "shell":
            wear(o, M["steel_worn"], lambda c: c.z < 0.16 or (c.y < -0.3 and math.sin(c.x * 60 + c.z * 90) > 0.95))
    return join(name, p)


# ---------------------------------------------------------------- panneau « sol glissant »
def sign(name):
    p = []
    for s in (-1, 1):
        p.append(rbox(f"leaf{s}", (0.30, 0.012, 0.62), (0, s * 0.10, 0.31), M["yellow"], bev=0.004, rot=(s * 0.19, 0, 0)))
        p.append(rbox(f"mark{s}", (0.22, 0.004, 0.30), (0, s * 0.10 - s * 0.0 + (-0.008 if s < 0 else 0.008), 0.38), M["grey_dark"], rot=(s * 0.19, 0, 0)))
        p.append(rbox(f"foot{s}", (0.30, 0.05, 0.02), (0, s * 0.19, 0.01), M["yellow"], bev=0.004))
    p.append(rbox("hinge", (0.30, 0.02, 0.02), (0, 0, 0.60), M["yellow"], bev=0.004))
    for o in p:
        if o.name.startswith(("leaf", "foot")):
            wear(o, M["steel_worn"], lambda c: c.z < 0.05 or math.sin(c.x * 83 + c.z * 61) > 0.9)
    return join(name, p)


def main():
    lib.reset()
    lib._mats.clear()
    materials()
    nodes = {"bureau": desk("bureau"), "fauteuil": chair("fauteuil"), "classeur": cabinet("classeur"), "panneau": sign("panneau")}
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
