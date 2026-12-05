"""WATHBA customer drawings, v2: shaded 3/4 views of the products on warm paper.
Only overall sizes published in content/product-facts.json are labelled. No welds, bolts, plates,
holes or brace positions: the brace and joints are drawn as generic shapes without numbers.
Usage: python3 gen3d.py OUTDIR  -> OUTDIR/<name>.html (rendered by render.js)"""
import math, os, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else 'svg3'
os.makedirs(OUT, exist_ok=True)

PAPER = '#f1efea'; INK = '#151515'; GREY = '#7d7a74'; RULE = '#cfcac0'
STEEL = (40, 40, 42); WOOD = (214, 172, 120); WALL = (232, 229, 222); STRAP = (30, 30, 32); BUCKLE = (150, 152, 156)
LIGHT = (-0.45, -0.6, 0.66)

def sub(a, b): return (a[0]-b[0], a[1]-b[1], a[2]-b[2])
def add(a, b): return (a[0]+b[0], a[1]+b[1], a[2]+b[2])
def mul(a, k): return (a[0]*k, a[1]*k, a[2]*k)
def dot(a, b): return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
def cross(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def norm(a):
    l = math.sqrt(dot(a, a)) or 1; return (a[0]/l, a[1]/l, a[2]/l)
LIGHT = norm(LIGHT)

class Scene:
    def __init__(s, az=32, el=20, front=False):
        a, e = math.radians(az), math.radians(el)
        s.ca, s.sa, s.ce, s.se = math.cos(a), math.sin(a), math.cos(e), math.sin(e)
        s.fy = -1 if front else 1               # front=True: camera on the +y side (in front of a wall at y=0)
        s.fwd = (s.sa*s.ce, s.fy*s.ca*s.ce, -s.se)   # direction the camera looks
        s.light = norm((LIGHT[0], LIGHT[1]*s.fy, LIGHT[2]))
        s.faces = []; s.dims = []; s.notes = []; s.shadows = []
    def proj(s, p):
        x, y, z = p; y *= s.fy
        X = x*s.ca - y*s.sa; Y = x*s.sa + y*s.ca
        return (X, -(z*s.ce + Y*s.se))
    def depth(s, p):
        x, y, z = p; y *= s.fy; Y = x*s.sa + y*s.ca
        return Y*s.ce - z*s.se
    # ---- primitives
    def face(s, pts, color, inside, smooth=False, edge=True, layer=1):
        """pts in any order around the polygon; `inside` is a point inside the solid, used to orient the normal."""
        n = norm(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])))
        c = mul(tuple(map(sum, zip(*pts))), 1/len(pts))
        if dot(n, sub(c, inside)) < 0: n = mul(n, -1)
        if dot(n, s.fwd) >= 0: return               # back face
        k = 0.42 + 0.58*max(0, dot(n, s.light))
        spec = max(0, dot(n, norm(add(s.light, mul(s.fwd, -1)))))**18*0.35
        if layer == 0: k, spec = 0.86 + 0.14*max(0, dot(n, s.light)), 0
        col = tuple(min(255, int(v*k + 255*spec)) for v in color)
        s.faces.append(((layer, -(max(s.depth(p) for p in pts)*0.3 + s.depth(c)*0.7)), pts, col, smooth, edge))
    def box(s, x0, x1, y0, y1, z0, z1, color=STEEL, layer=1):
        P = lambda x, y, z: (x, y, z)
        c = ((x0+x1)/2, (y0+y1)/2, (z0+z1)/2)
        for q in ([(x0,y0,z0),(x1,y0,z0),(x1,y0,z1),(x0,y0,z1)], [(x0,y1,z0),(x1,y1,z0),(x1,y1,z1),(x0,y1,z1)],
                  [(x0,y0,z0),(x0,y1,z0),(x0,y1,z1),(x0,y0,z1)], [(x1,y0,z0),(x1,y1,z0),(x1,y1,z1),(x1,y0,z1)],
                  [(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0)], [(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]):
            s.face(q, color, c, layer=layer)
    def frame(s, t, up):
        t = norm(t); u = cross(up, t)
        if dot(u, u) < 1e-6: u = cross((0, 0, 1) if abs(t[2]) < .9 else (1, 0, 0), t)
        u = norm(u); w = cross(t, u); return u, w
    def sweep(s, path, section, color, up, closed_path=False, caps=True, smooth=False):
        """Sweep a 2D section along a 3D polyline, keeping a constant `up` hint."""
        rings = []; n = len(path)
        for i, p in enumerate(path):
            if closed_path: t = sub(path[(i+1) % n], path[i-1])
            else: t = sub(path[min(i+1, n-1)], path[max(i-1, 0)])
            u, w = s.frame(t, up)
            rings.append([add(p, add(mul(u, a), mul(w, b))) for a, b in section])
        segs = range(n if closed_path else n-1)
        m = len(section)
        for i in segs:
            A, B = rings[i], rings[(i+1) % n]
            inside = mul(add(path[i], path[(i+1) % n]), .5)
            for j in range(m):
                s.face([A[j], A[(j+1) % m], B[(j+1) % m], B[j]], color, inside, smooth=smooth, edge=not smooth)
        if caps and not closed_path:
            s.face(rings[0], color, path[1] if n > 1 else path[0]); s.face(rings[-1], color, path[-2])
    def tube(s, p0, p1, w, h, color=STEEL, up=(0, 0, 1)):
        sec = [(-w/2, -h/2), (w/2, -h/2), (w/2, h/2), (-w/2, h/2)]
        s.sweep([p0, p1], sec, color, up)
    def cyl(s, p0, p1, r, color=STEEL, seg=28, up=(0, 0, 1)):
        sec = [(r*math.cos(2*math.pi*i/seg), r*math.sin(2*math.pi*i/seg)) for i in range(seg)]
        s.sweep([p0, p1], sec, color, up, smooth=True)
    def pipe(s, path, r, color=STEEL, seg=24, up=(0, 1, 0), closed=False):
        sec = [(r*math.cos(2*math.pi*i/seg), r*math.sin(2*math.pi*i/seg)) for i in range(seg)]
        s.sweep(path, sec, color, up, closed_path=closed, caps=not closed, smooth=True)
    def extrude_x(s, poly_yz, x0, x1, color):
        c = (sum(p[0] for p in poly_yz)/len(poly_yz), sum(p[1] for p in poly_yz)/len(poly_yz))
        inside = ((x0+x1)/2, c[0], c[1])
        A = [(x0, y, z) for y, z in poly_yz]; B = [(x1, y, z) for y, z in poly_yz]
        s.face(A, color, inside); s.face(B, color, inside)
        m = len(poly_yz)
        for j in range(m): s.face([A[j], A[(j+1) % m], B[(j+1) % m], B[j]], color, inside)
    # ---- annotations
    def dim(s, p0, p1, off, num, label, pos=.5):
        s.dims.append((p0, p1, off, num, label, pos))
    def note(s, p, dx, dy, text):
        s.notes.append((p, dx, dy, text))
    def shadow(s, cx, cy, rx, ry):
        s.shadows.append((cx, cy, rx, ry))

def esc(t): return t.replace('&', '&amp;').replace('<', '&lt;')

def render(sc, W, H, model, ar, en, specs, idx, area=None):
    ax0, ay0, ax1, ay1 = area or (110, 250, W-110, H-300)
    pts = [sc.proj(p) for _, ps, *_ in sc.faces for p in ps]
    for p0, p1, off, *_ in sc.dims:
        pts += [sc.proj(add(p0, off)), sc.proj(add(p1, off))]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    k = min((ax1-ax0)/(max(xs)-min(xs)), (ay1-ay0)/(max(ys)-min(ys)))
    ox = (ax0+ax1)/2 - k*(max(xs)+min(xs))/2; oy = (ay0+ay1)/2 - k*(max(ys)+min(ys))/2
    T = lambda p: (ox + k*sc.proj(p)[0], oy + k*sc.proj(p)[1])
    out = []
    # soft ground shadows
    for cx, cy, rx, ry in sc.shadows:
        a = sc.proj((cx - rx, cy, 0)); b = sc.proj((cx + rx, cy, 0)); c = T((cx, cy, 0))
        out.append(f'<ellipse cx="{c[0]:.1f}" cy="{c[1]+4:.1f}" rx="{k*rx*1.05:.1f}" ry="{k*ry*.42:.1f}" fill="#000" opacity=".16" filter="url(#blur)"/>')
    for _, ps, col, smooth, edge in sorted(sc.faces, key=lambda f: f[0]):
        d = ' '.join(f'{x:.1f},{y:.1f}' for x, y in map(T, ps))
        fill = '#%02x%02x%02x' % col
        stroke = fill if smooth else '#%02x%02x%02x' % tuple(max(0, int(v*.72)) for v in col)
        sw = .9 if smooth else 1.1
        out.append(f'<polygon points="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>')
    # dimensions: thin ink lines with 45° slashes, number in Anton with a small Arabic label
    for p0, p1, off, num, label, pos in sc.dims:
        a, b = T(p0), T(p1); A, B = T(add(p0, off)), T(add(p1, off))
        for e0, e1 in ((a, A), (b, B)):
            dx, dy = e1[0]-e0[0], e1[1]-e0[1]; L = math.hypot(dx, dy) or 1
            s0 = (e0[0]+dx/L*8, e0[1]+dy/L*8); s1 = (e1[0]+dx/L*10, e1[1]+dy/L*10)
            out.append(f'<path d="M{s0[0]:.1f},{s0[1]:.1f} L{s1[0]:.1f},{s1[1]:.1f}" stroke="{GREY}" stroke-width="1" fill="none"/>')
        out.append(f'<path d="M{A[0]:.1f},{A[1]:.1f} L{B[0]:.1f},{B[1]:.1f}" stroke="{INK}" stroke-width="1.3" fill="none"/>')
        for P in (A, B):
            out.append(f'<path d="M{P[0]-7:.1f},{P[1]+7:.1f} L{P[0]+7:.1f},{P[1]-7:.1f}" stroke="{INK}" stroke-width="2.4"/>')
        m = (A[0] + (B[0]-A[0])*pos, A[1] + (B[1]-A[1])*pos)
        w = max(len(num)*21 + 24, len(label)*10.5 + 22)
        out.append(f'<rect x="{m[0]-w/2:.1f}" y="{m[1]-30:.1f}" width="{w:.1f}" height="62" fill="{PAPER}"/>')
        out.append(f'<text x="{m[0]:.1f}" y="{m[1]+8:.1f}" font-family="Anton" font-size="42" fill="{INK}" text-anchor="middle">{esc(num)}</text>')
        out.append(f'<text x="{m[0]:.1f}" y="{m[1]+30:.1f}" font-family="Noto Sans Arabic" font-size="17" font-weight="500" fill="{GREY}" text-anchor="middle" direction="rtl">{esc(label)}</text>')
    for p, dx, dy, text in sc.notes:
        a = T(p); b = (a[0]+dx, a[1]+dy)
        out.append(f'<circle cx="{a[0]:.1f}" cy="{a[1]:.1f}" r="3.5" fill="{INK}"/><path d="M{a[0]:.1f},{a[1]:.1f} L{b[0]:.1f},{b[1]:.1f} h{(26 if dx >= 0 else -26)}" stroke="{INK}" stroke-width="1" fill="none"/>')
        tx = b[0] + (32 if dx >= 0 else -32)
        out.append(f'<text x="{tx:.1f}" y="{b[1]+7:.1f}" font-family="Noto Sans Arabic" font-size="21" font-weight="600" fill="{INK}" text-anchor="{"end" if dx >= 0 else "start"}" direction="rtl">{esc(text)}</text>')

    # sheet furniture
    head = [f'<rect width="{W}" height="{H}" fill="{PAPER}"/>',
            f'<text x="80" y="92" font-family="Be Vietnam Pro" font-weight="600" font-size="17" letter-spacing="7" fill="{GREY}">WATHBA · CALISTHENICS</text>',
            f'<text x="76" y="196" font-family="Anton" font-size="104" fill="{INK}" letter-spacing="1">{esc(model)}</text>',
            f'<text x="{W-80}" y="132" font-family="Noto Kufi Arabic" font-weight="800" font-size="40" fill="{INK}" text-anchor="start" direction="rtl">{esc(ar)}</text>',
            f'<text x="{W-80}" y="172" font-family="Be Vietnam Pro" font-weight="500" font-size="16" letter-spacing="4" fill="{GREY}" text-anchor="end">{esc(en)}</text>']
    by = H - 214
    foot = [f'<path d="M80 {by} H{W-80}" stroke="{RULE}" stroke-width="1.5"/>']
    n = len(specs); cw = (W - 160) / n
    for i, (num, unit, lab) in enumerate(specs):
        cx = W - 80 - cw*i - cw/2   # right to left, Arabic reading order
        if i: foot.append(f'<path d="M{W-80-cw*i:.1f} {by+28} V{by+128}" stroke="{RULE}" stroke-width="1.5"/>')
        foot.append(f'<text x="{cx:.1f}" y="{by+92}" font-family="Anton" font-size="58" fill="{INK}" text-anchor="middle">{esc(num)}<tspan font-family="Be Vietnam Pro" font-size="16" font-weight="600" fill="{GREY}" dx="6">{esc(unit)}</tspan></text>')
        foot.append(f'<text x="{cx:.1f}" y="{by+126}" font-family="Noto Sans Arabic" font-size="19" font-weight="500" fill="{GREY}" text-anchor="middle" direction="rtl">{esc(lab)}</text>')
    foot += [f'<text x="{W-80}" y="{H-46}" font-family="Noto Sans Arabic" font-size="17" fill="{GREY}" text-anchor="start" direction="rtl">مخطط توضيحي للعميل · القياسات المنشورة بالسنتيمتر · ليس للتصنيع</text>',
             f'<text x="80" y="{H-46}" font-family="Anton" font-size="22" fill="{GREY}" letter-spacing="2">{esc(idx)}</text>']
    defs = '<defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter></defs>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{defs}'
            + ''.join(head) + ''.join(out) + ''.join(foot) + '</svg>')

SHEETS = {}

# ---------------- wall pull-up bar ----------------
def pullup(name, model, arm, proj, vert, grip, gtxt, idx):
    sc = Scene(az=-34, el=20, front=True)
    s = 42                         # bracket spacing: illustrative only, not published
    sc.box(-grip/2-14, grip/2+14, -6, 0, -10, vert+12, WALL, layer=0)
    for x in (-s, s):
        sc.box(x-3, x+3, 0, 3, 0, vert)                                  # wall member 6 x 3
        sc.box(x-1.5, x+1.5, 3, proj+4, vert-6, vert)                    # arm 6 x 3 (standing)
        sc.tube((x, 3, vert*.18), (x, 3+arm*.52, vert-6), 3, 3, up=(1, 0, 0))   # brace, no position given
    sc.cyl((-grip/2, proj, vert-3), (grip/2, proj, vert-3), 1.6, up=(0, 1, 0))
    sc.dim((-s-1.5, 0, vert), (-s-1.5, proj, vert), (0, 0, 14), str(proj), 'البروز من الحائط')
    sc.dim((s+3, 3, 0), (s+3, 3, vert), (12, 0, 0), str(vert), 'الارتفاع على الحائط')
    sc.dim((-grip/2, proj, vert-3), (grip/2, proj, vert-3), (0, 10, -10), gtxt, 'طول المسكة', pos=.35)
    SHEETS[name] = render(sc, 1600, 1600, model, 'عقلة الحائط', 'WALL PULL-UP BAR', [
        (str(arm), 'CM', 'طول الذراع'), (str(proj), 'CM', 'البروز'), (str(vert), 'CM', 'الجزء العمودي'),
        (gtxt, 'CM', 'طول المسكة'), ('3.2', 'CM', 'قطر المسكة'), ('6×3', 'CM', 'مقطع الحديد')], idx)

pullup('home60', 'HOME 60', 60, 63, 50, 120, '120', '01')
pullup('skill90', 'SKILL 90', 90, 93, 70, 130, '120–130', '02')

# ---------------- steel parallettes (three sizes) ----------------
sc = Scene(az=28, el=22)
def plt(x0, L, D, H):
    for fx in (x0, x0 + L - 4):
        sc.box(fx, fx+4, -D/2, D/2, 0, 2)                      # foot 4 x 2 across the depth
        cx = fx + 2
        sc.box(cx-1, cx+1, -2, 2, 2, H-2)                     # upright: 2 towards the handle, 4 along the base
        sc.cyl((cx-2.4, 0, H-2), (cx+2.4, 0, H-2), 2.2, up=(0, 1, 0))   # socket
    sc.cyl((x0+4.4, 0, H-2), (x0+L-4.4, 0, H-2), 2, WOOD, up=(0, 1, 0))
    sc.shadow(x0 + L/2, 0, L/2 + 4, D/2 + 6)
    sc.dim((x0, -D/2, 0), (x0+L, -D/2, 0), (0, -9, 0), str(L), 'الطول')
    sc.dim((x0+L, D/2, 0), (x0+L, D/2, H), (9, 0, 0), str(H), 'الارتفاع')
    if H > 20: sc.dim((x0, -D/2, 0), (x0, D/2, 0), (-8, 0, 0), str(D), 'عمق القاعدة', pos=.5)
plt(0, 25, 16, 10)
plt(48, 50, 25, 10)
plt(124, 50, 35, 30)
sc.note((124+25, 0, 30), 30, -150, 'مقبض زان بقطر 4 سم')
SHEETS['parallettes'] = render(sc, 1600, 1200, 'PARALLETTES', 'باراليتس حديد ومقبض زان', 'STEEL · BEECH · THREE SIZES', [
    ('25×16×10', '', 'الصغير'), ('50×25×10', '', 'الوسط'), ('50×35×30', '', 'المرتفع'), ('4', 'CM', 'قطر المقبض'), ('4×2', 'CM', 'مقطع القاعدة')], '03',
    area=(110, 250, 1490, 930))

# ---------------- wooden parallettes ----------------
sc = Scene(az=30, el=22)
side = [(-8, 0), (8, 0), (4, 12), (-4, 12)]
for y0 in (0, 34):
    shifted = [(y + y0, z) for y, z in side]
    sc.extrude_x(shifted, 0, 3.5, WOOD); sc.extrude_x(shifted, 26.5, 30, WOOD)
    sc.cyl((3.5, y0, 9), (26.5, y0, 9), 2, (226, 190, 140), up=(0, 1, 0))
    sc.shadow(15, y0, 17, 10)
sc.dim((0, -8, 0), (30, -8, 0), (0, -8, 0), '30', 'الطول')
sc.dim((30, -8, 0), (30, 8, 0), (8, 0, 0), '16', 'العمق السفلي')
sc.dim((0, -4, 12), (0, -4, 0), (-6, -4, 0), '12', 'الارتفاع')
sc.dim((3.5, 0, 11), (26.5, 0, 11), (0, 0, 9), '23', 'المقبض الظاهر')
SHEETS['wood_parallettes'] = render(sc, 1600, 1200, 'WOOD PARALLETTES', 'باراليتس خشب زان', 'SOLID BEECH · PAIR', [
    ('30×16×12', 'CM', 'المقاس'), ('8', 'CM', 'العمق العلوي'), ('3.5', 'CM', 'سماكة الجانب'), ('4', 'CM', 'قطر المقبض'), ('2', 'PCS', 'زوج')], '04',
    area=(160, 250, 1440, 930))

# ---------------- floor parallel bars ----------------
sc = Scene(az=30, el=16)
def bars(cx, cy, span, base_len, H):
    legc = span - 4; R = 9; top = H - 2
    for x in (cx - legc/2, cx + legc/2):
        sc.box(x-3, x+3, cy-base_len/2, cy+base_len/2, 0, 3)
    path = [(cx - legc/2, cy, 3)]
    path.append((cx - legc/2, cy, top - R))
    for i in range(1, 9):
        a = math.pi - i*math.pi/2/8
        path.append((cx - legc/2 + R + R*math.cos(a), cy, top - R + R*math.sin(a)))
    for i in range(1, 9):
        a = math.pi/2 - i*math.pi/2/8
        path.append((cx + legc/2 - R + R*math.cos(a), cy, top - R + R*math.sin(a)))
    path.append((cx + legc/2, cy, 3))
    sc.pipe(path, 2, up=(0, 1, 0))
    sc.shadow(cx, cy, span/2 + 4, base_len/2 + 4)
    sc.dim((cx - span/2, cy - base_len/2, 0), (cx + span/2, cy - base_len/2, 0), (0, -10, 0), str(span), 'العرض الخارجي')
    sc.dim((cx + legc/2 + 3, cy + base_len/2, 0), (cx + legc/2 + 3, cy + base_len/2, H), (10, 0, 0), ('%g' % H), 'الارتفاع')
bars(0, 0, 84, 55, 103.6)
bars(112, -10, 69, 50, 43.6)
sc.note((-40, 0, 60), -40, -60, 'ماسورة بقطر 4 سم')
SHEETS['floor_bars'] = render(sc, 1600, 1200, 'FLOOR BARS', 'المتوازي الأرضي', 'LARGE · SMALL · DETACHABLE', [
    ('103.6', 'CM', 'ارتفاع الكبير'), ('43.6', 'CM', 'ارتفاع الصغير'), ('55 / 50', 'CM', 'طول القاعدة'), ('4', 'CM', 'قطر الماسورة'), ('6×3', 'CM', 'مقطع القاعدة')], '05',
    area=(150, 250, 1450, 930))

# ---------------- wall dip bars ----------------
sc = Scene(az=-38, el=20, front=True)
sp = 53.5
sc.box(-14, sp+14, -6, 0, -10, 62, WALL, layer=0)
for x in (0, sp):
    sc.box(x-3, x+3, 0, 3, 0, 50)
    sc.cyl((x, 3, 52), (x, 73, 52), 2, up=(1, 0, 0))
    sc.tube((x, 3, 10), (x, 34, 50), 3, 3, up=(1, 0, 0))
sc.dim((0, 0, 54), (0, 73, 54), (0, 0, 12), '73', 'البروز من الحائط')
sc.dim((0, 73, 54), (sp, 73, 54), (0, 0, 10), '52–55', 'بين المسكتين', pos=.5)
sc.dim((sp+3, 3, 0), (sp+3, 3, 50), (12, 0, 0), '50', 'الارتفاع تقريبًا')
SHEETS['wall_dips'] = render(sc, 1600, 1200, 'WALL DIPS', 'متوازي الحائط', 'WALL DIP BARS · TWO SIDES', [
    ('73', 'CM', 'البروز'), ('70', 'CM', 'طول المسكة'), ('4', 'CM', 'قطر المسكة'), ('52–55', 'CM', 'المسافة'), ('6×3', 'CM', 'مقطع الحديد')], '06',
    area=(150, 250, 1450, 930))

# ---------------- gymnastic rings ----------------
sc = Scene(az=18, el=6)
R, r = (18 + 2.8)/2, 1.4
for x0 in (0, 34):
    ring = [(x0 + R*math.sin(2*math.pi*i/48), 0, 40 + R*math.cos(2*math.pi*i/48)) for i in range(48)]
    sc.pipe(ring, r, WOOD, seg=18, up=(0, 1, 0), closed=True)
    sc.box(x0-2, x0+2, -0.4, 0.4, 40 + R + r, 92, STRAP)
    sc.box(x0-2.6, x0+2.6, -1.2, 1.2, 66, 71, BUCKLE)
sc.dim((-R - r, 0, 40), (R + r, 0, 40), (0, 0, -20), '23.6', 'القطر الخارجي')
sc.dim((34 - R + r, 0, 40), (34 + R - r, 0, 40), (0, 0, 0.01), '18', 'القطر الداخلي')
sc.note((34 + R, 0, 40 + 1), 60, 30, 'قبضة بقطر 2.8 سم')
sc.note((-2, 0, 84), -90, -10, 'حزام 5 م بعرض 4 سم')
SHEETS['rings_sheet'] = render(sc, 1600, 1200, 'RINGS', 'حلقات الجمباز', 'BIRCH PLYWOOD · STRAPS', [
    ('18', 'CM', 'القطر الداخلي'), ('23.6', 'CM', 'القطر الخارجي'), ('2.8', 'CM', 'قطر القبضة'), ('5', 'M', 'طول الحزام'), ('2', 'PCS', 'حلقتان')], '07',
    area=(260, 250, 1340, 930))

FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Be+Vietnam+Pro:wght@500;600&family=Noto+Kufi+Arabic:wght@800&family=Noto+Sans+Arabic:wght@500;600&display=block">'
for n, svg in SHEETS.items():
    with open(os.path.join(OUT, n + '.html'), 'w', encoding='utf8') as f:
        f.write(f'<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>body{{margin:0}}</style></head><body>{svg}</body></html>')
print(' '.join(SHEETS))
