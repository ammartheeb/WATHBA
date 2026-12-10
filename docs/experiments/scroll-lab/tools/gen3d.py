"""WATHBA customer drawings, v2: shaded 3/4 views of the products on warm paper.
Only overall sizes published in content/product-facts.json are labelled. No welds, bolts, plates,
holes or brace positions: the brace and joints are drawn as generic shapes without numbers.
Usage: python3 gen3d.py OUTDIR  -> OUTDIR/<name>.html (rendered by render.js)
       python3 gen3d.py OUTDIR --cards  -> square 1200 x 1200 card versions: the product and its
       dimension lines only (no title, specs strip, notes or insets), used as product-card images.
       Add --en (with or without --cards) for the English pages: every Arabic text in English, Latin fonts,
       left-to-right specs strip. Untranslated Arabic stops the script.
       python3 gen3d.py OUTDIR --plain  -> square 1200 x 1200, the product only: no dimensions or text
       (the homepage hero, 2026-12-10)."""
import math, os, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else 'svg3'
PLAIN = '--plain' in sys.argv[2:]
CARD = '--cards' in sys.argv[2:] or PLAIN
EN = '--en' in sys.argv[2:]
EN_TEXT = {
    'ارتفاع الصغير': 'Small height', 'ارتفاع الكبير': 'Large height', 'الارتفاع': 'Height',
    'الارتفاع تقريبًا': 'Height, approx.', 'الارتفاع على الحائط': 'Height on wall', 'البروز': 'Projection',
    'البروز من الحائط': 'Wall projection', 'الجزء العمودي': 'Wall upright',
    'الرقم الكبير: Skill 90   ·   الرقم الصغير: Home 60': 'Large number: Skill 90   ·   small number: Home 60',
    'الصغير': 'Small', 'الوسط': 'Medium', 'المرتفع': 'Tall', 'الطول': 'Length', 'العرض الخارجي': 'Outer width',
    'العمق السفلي': 'Base depth', 'العمق العلوي': 'Top depth', 'القطر الخارجي': 'Outer diameter',
    'القطر الداخلي': 'Inner diameter', 'المتوازي الأرضي': 'Floor parallel bars', 'المقاس': 'Size',
    'المقبض الظاهر': 'Exposed handle', 'باراليتس حديد ومقبض زان': 'Steel parallettes, beech handle',
    'باراليتس خشب زان': 'Beech wood parallettes', 'بين المسكتين': 'Between grips',
    'تثبيت المسكة: صفيحتان وبرغيان': 'Grip fixing: two plates, two bolts', 'جهتان منفصلتان': 'Separate sides',
    'حزام 5 م بعرض 4 سم': '5 m strap, 4 cm wide', 'حلقات الجمباز': 'Gymnastic rings',
    'حلقات جمباز معلّقة للمقارنة': 'Rings for scale', 'حلقتان': 'Rings', 'زوج': 'Pair',
    'سماكة الجانب': 'Side thickness', 'طول الحزام': 'Strap length', 'طول الذراع': 'Arm length',
    'طول القاعدة': 'Base length', 'طول المسكة': 'Grip length', 'عقلة الحائط': 'Wall pull-up bar',
    'عمق القاعدة': 'Base depth', 'قبضة بقطر 2.8 سم': '2.8 cm grip diameter', 'قطر القبضة': 'Grip diameter',
    'قطر الماسورة': 'Tube diameter', 'قطر المسكة': 'Grip diameter', 'قطر المقبض': 'Handle diameter',
    'ماسورة بقطر 4 سم': '4 cm diameter tube', 'متوازي الحائط للديبس': 'Wall dip bars',
    'مقبض زان بقطر 4 سم': '4 cm beech handle', 'مقطع الحديد': 'Steel section', 'مقطع القاعدة': 'Base section',
    'تمرين الديبس بين المسكتين': 'Dips between the grips',
    'مخطط توضيحي للعميل · القياسات المنشورة بالسنتيمتر · ليس للتصنيع': 'Illustrative customer drawing · published sizes in cm · not for manufacturing',
}
def tr(t): return EN_TEXT.get(t, t) if EN else t

def english_svg(svg):
    """English sheet: translate each text node, Latin fonts, and turn right-to-left text into left-to-right."""
    import re
    def node(m):
        t = m.group(1)
        if re.search('[\u0600-\u06FF]', t):
            if t not in EN_TEXT: raise SystemExit('No English for: ' + t)
            t = EN_TEXT[t]
        return '>' + t + '<'
    svg = re.sub('>([^<>]*)<', node, svg)
    def tag(m):
        t = m.group(0)
        if 'direction="rtl"' not in t: return t
        t = t.replace(' direction="rtl"', '')
        return re.sub('text-anchor="(start|end)"', lambda a: 'text-anchor="%s"' % ('end' if a.group(1) == 'start' else 'start'), t)
    svg = re.sub('<text\\b[^>]*>', tag, svg)
    svg = svg.replace('font-family="Noto Kufi Arabic" font-weight="800" font-size="40"', 'font-family="Be Vietnam Pro" font-weight="600" font-size="34"')
    return svg.replace('font-family="Noto Sans Arabic"', 'font-family="Be Vietnam Pro"')
CARD_AREA = (200, 140, 1000, 1060)   # wide side margins: dimension labels sit outside the fitted box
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
        s.faces = []; s.dims = []; s.notes = []; s.shadows = []; s.logos = []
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
    def tube(s, p0, p1, w, h, color=STEEL, up=(0, 0, 1), caps=True):
        sec = [(-w/2, -h/2), (w/2, -h/2), (w/2, h/2), (-w/2, h/2)]
        s.sweep([p0, p1], sec, color, up, caps=caps)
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
    def logo(s, o, u, v, h, text='WATHBA', color='#4a2a12', op=.78, shift=0, fixed=False, top=False):
        """Put `text` (h cm tall) on the surface at o; u runs along the text, v points down the letters.
        Brown = burnt into wood, white = printed on steel. `shift` moves it along u (cm)."""
        if not fixed and s.proj(add(o, u))[0] < s.proj(o)[0]: u = mul(u, -1)
        o = add(o, mul(u, shift))
        s.logos.append(((2 if top else 1, -s.depth(o) + 1.2), o, u, v, h, text, color, op))
    def shadow(s, cx, cy, rx, ry):
        s.shadows.append((cx, cy, rx, ry))

def esc(t): return t.replace('&', '&amp;').replace('<', '&lt;')

def render(sc, W, H, model, ar, en, specs, idx, area=None, legend=None, extra=''):
    if CARD: W, H, area, legend, extra = 1200, 1200, CARD_AREA, None, ''
    if PLAIN: sc.dims, area = [], (90, 90, 1110, 1110)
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
    items = [('f',) + f for f in sc.faces] + [('l',) + g for g in sc.logos]
    for it in sorted(items, key=lambda f: f[1]):
        if it[0] == 'l':
            _, _, o, u, v, h, text, lc, lop = it
            O = T(o); U = T(add(o, u)); V = T(add(o, v))
            mtx = f'{U[0]-O[0]:.3f},{U[1]-O[1]:.3f},{V[0]-O[0]:.3f},{V[1]-O[1]:.3f},{O[0]:.1f},{O[1]:.1f}'
            out.append(f'<text transform="matrix({mtx})" font-family="Anton" font-size="{h}" letter-spacing="{h*.06:.2f}" fill="{lc}" opacity="{lop}" text-anchor="middle" dominant-baseline="central">{esc(text)}</text>')
            continue
        _, _, ps, col, smooth, edge = it
        d = ' '.join(f'{x:.1f},{y:.1f}' for x, y in map(T, ps))
        fill = '#%02x%02x%02x' % col
        stroke = fill if smooth else '#%02x%02x%02x' % tuple(max(0, int(v*.72)) for v in col)
        sw = .9 if smooth else 1.1
        out.append(f'<polygon points="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>')
    # dimensions: thin ink lines with 45° slashes, number in Anton with a small Arabic label
    for p0, p1, off, num, label, pos in sc.dims:
        label = tr(label)   # before the width estimate that places the label
        a, b = T(p0), T(p1); A, B = T(add(p0, off)), T(add(p1, off))
        for e0, e1 in ((a, A), (b, B)):
            dx, dy = e1[0]-e0[0], e1[1]-e0[1]; L = math.hypot(dx, dy) or 1
            s0 = (e0[0]+dx/L*8, e0[1]+dy/L*8); s1 = (e1[0]+dx/L*10, e1[1]+dy/L*10)
            out.append(f'<path d="M{s0[0]:.1f},{s0[1]:.1f} L{s1[0]:.1f},{s1[1]:.1f}" stroke="{GREY}" stroke-width="1" fill="none"/>')
        out.append(f'<path d="M{A[0]:.1f},{A[1]:.1f} L{B[0]:.1f},{B[1]:.1f}" stroke="{INK}" stroke-width="1.3" fill="none"/>')
        for P in (A, B):
            out.append(f'<path d="M{P[0]-7:.1f},{P[1]+7:.1f} L{P[0]+7:.1f},{P[1]-7:.1f}" stroke="{INK}" stroke-width="2.4"/>')
        m = (A[0] + (B[0]-A[0])*pos, A[1] + (B[1]-A[1])*pos)
        alt = None
        if isinstance(num, tuple): num, alt = num
        # No box behind the text: the label sits outside the dimension line, on the side away from the
        # object, with a thin paper-coloured halo around the letters only.
        ux, uy = A[0]-a[0], A[1]-a[1]; L = math.hypot(ux, uy)
        inside = L <= 4
        ux, uy = (ux/L, uy/L) if not inside else (0, -1)
        w = max(len(num)*24 + (len(alt)*14 + 18 if alt else 0), len(label)*11)
        d = -12 if inside else abs(ux)*(w/2 + 16) + abs(uy)*44
        c = (m[0] + ux*d, m[1] + uy*d)
        halo = f'stroke="{PAPER}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"'
        alt_t = f'<tspan font-size="30" fill="{GREY}" dx="8">/ {esc(alt)}</tspan>' if alt else ''
        out.append(f'<text x="{c[0]:.1f}" y="{c[1]+6:.1f}" font-family="Anton" font-size="50" fill="{INK}" text-anchor="middle" {halo}>{esc(num)}{alt_t}</text>')
        out.append(f'<text x="{c[0]:.1f}" y="{c[1]+33:.1f}" font-family="Noto Sans Arabic" font-size="20" font-weight="600" fill="{GREY}" text-anchor="middle" direction="rtl" {halo}>{esc(label)}</text>')
    for p, dx, dy, text in ([] if CARD else sc.notes):
        a = T(p); b = (a[0]+dx, a[1]+dy)
        out.append(f'<circle cx="{a[0]:.1f}" cy="{a[1]:.1f}" r="3.5" fill="{INK}"/><path d="M{a[0]:.1f},{a[1]:.1f} L{b[0]:.1f},{b[1]:.1f} h{(26 if dx >= 0 else -26)}" stroke="{INK}" stroke-width="1" fill="none"/>')
        tx = b[0] + (32 if dx >= 0 else -32)
        out.append(f'<text x="{tx:.1f}" y="{b[1]+7:.1f}" font-family="Noto Sans Arabic" font-size="22" font-weight="600" fill="{INK}" text-anchor="{"end" if dx >= 0 else "start"}" direction="rtl" stroke="{PAPER}" stroke-width="8" stroke-linejoin="round" paint-order="stroke">{esc(text)}</text>')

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
        cx = (80 + cw*i + cw/2) if EN else (W - 80 - cw*i - cw/2)   # reading order: Arabic right to left
        if i: foot.append(f'<path d="M{W-80-cw*i:.1f} {by+28} V{by+128}" stroke="{RULE}" stroke-width="1.5"/>')
        foot.append(f'<text x="{cx:.1f}" y="{by+92}" font-family="Anton" font-size="58" fill="{INK}" text-anchor="middle">{esc(num)}<tspan font-family="Be Vietnam Pro" font-size="16" font-weight="600" fill="{GREY}" dx="6">{esc(unit)}</tspan></text>')
        foot.append(f'<text x="{cx:.1f}" y="{by+126}" font-family="Noto Sans Arabic" font-size="19" font-weight="500" fill="{GREY}" text-anchor="middle" direction="rtl">{esc(lab)}</text>')
    foot += [f'<text x="{W-80}" y="{H-46}" font-family="Noto Sans Arabic" font-size="17" fill="{GREY}" text-anchor="start" direction="rtl">مخطط توضيحي للعميل · القياسات المنشورة بالسنتيمتر · ليس للتصنيع</text>',
             f'<text x="80" y="{H-46}" font-family="Anton" font-size="22" fill="{GREY}" letter-spacing="2">{esc(idx)}</text>']
    if legend: head.append(f'<text x="80" y="236" font-family="Noto Sans Arabic" font-size="20" font-weight="600" fill="{GREY}" text-anchor="end" direction="rtl">{esc(legend)}</text>')
    defs = '<defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter></defs>'
    if CARD: head, foot = head[:1], []
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{defs}'
            + ''.join(head) + ''.join(out) + extra + ''.join(foot) + '</svg>')

SHEETS = {}

def brace(sc, x, a, b, w, t, ycut, zcut):
    """Flat brace in the y-z plane, w wide in that plane and t thick across x. The lower end is cut square
    against the wall tube (y = ycut), the upper end flat under the arm or grip (z = zcut), like the real joint."""
    dy, dz = b[0]-a[0], b[1]-a[1]; L = math.hypot(dy, dz); dy, dz = dy/L, dz/L
    ny, nz = -dz, dy
    pts = []
    for o, cut in ((-w/2, 'y'), (w/2, 'y'), (w/2, 'z'), (-w/2, 'z')):
        py, pz = a[0] + ny*o, a[1] + nz*o
        k = (ycut - py)/dy if cut == 'y' else (zcut - pz)/dz
        pts.append((py + dy*k, pz + dz*k))
    sc.extrude_x(pts, x - t/2, x + t/2, STEEL)
    return (dy, dz)


def inset_svg(sc, cx, cy, R, title):
    """Faces of `sc` fitted inside a circle: a close-up detail."""
    pts = [sc.proj(p) for _, ps, *_ in sc.faces for p in ps]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    k = 1.85*R / max(max(xs)-min(xs), max(ys)-min(ys))
    ox = cx - k*(max(xs)+min(xs))/2; oy = cy - k*(max(ys)+min(ys))/2
    out = [f'<defs><clipPath id="ins"><circle cx="{cx}" cy="{cy}" r="{R}"/></clipPath></defs>',
           f'<circle cx="{cx}" cy="{cy}" r="{R+6}" fill="{PAPER}" stroke="{INK}" stroke-width="2"/><g clip-path="url(#ins)">']
    for _, ps, col, smooth, edge in sorted(sc.faces, key=lambda f: f[0]):
        d = ' '.join(f'{ox+k*sc.proj(p)[0]:.1f},{oy+k*sc.proj(p)[1]:.1f}' for p in ps)
        fill = '#%02x%02x%02x' % col
        stroke = fill if smooth else '#%02x%02x%02x' % tuple(max(0, int(v*.72)) for v in col)
        out.append(f'<polygon points="{d}" fill="{fill}" stroke="{stroke}" stroke-width="1" stroke-linejoin="round"/>')
    out.append('</g>')
    out.append(f'<text x="{cx}" y="{cy+R+40}" font-family="Noto Sans Arabic" font-size="21" font-weight="600" fill="{INK}" text-anchor="middle" direction="rtl">{esc(title)}</text>')
    return ''.join(out)

def sandwich(sc, x, sgn, hy, hz, vert, stub=True):
    PLATE = (92, 92, 98); ZINC = (176, 178, 182)
    xi0, xi1 = sorted((x - sgn*1.5, x - sgn*2.1)); xo0, xo1 = sorted((x + sgn*1.5, x + sgn*2.1))
    sc.box(xi0, xi1, hy-6, hy+6, vert-6, vert, PLATE)            # 12 x 6 plates, flush with the arm
    sc.box(xo0, xo1, hy-6, hy+6, vert-6, vert, PLATE)
    # bolt heads/nuts: keep only those on the faces the camera sees, drawn over their plate
    for by in (hy-4.2, hy+4.2):
        for side in (1, -1):                       # 1 = outer plate (head), -1 = inner plate (nut)
            d = sgn*side
            if dot((d, 0, 0), sc.fwd) >= 0: continue
            xf = x + d*2.1
            n0 = len(sc.faces)
            sc.cyl((xf, by, hz), (xf + d*0.25, by, hz), 0.95, ZINC, seg=20, up=(0, 1, 0))
            sc.cyl((xf + d*0.25, by, hz), (xf + d*(0.95 if side == 1 else 1.05), by, hz), 0.75, ZINC, seg=6, up=(0, 1, 0))
            sc.faces[n0:] = [((2, f[0][1]),) + f[1:] for f in sc.faces[n0:]]


# ---------------- wall pull-up bar ----------------
# Layout as built: the grip sits BETWEEN the two arms at their outer ends (it does not pass through or
# stick out past them); each arm has a diagonal brace underneath from the wall tube. Joint hardware is
# left out on purpose. Brace points are approximate.
def pullup(name, model, arm, proj, vert, grip, gtxt, idx, brace_low, brace_top, alt=None, legend=None, bw=6):
    sc = Scene(az=-44, el=14, front=True)
    xa = grip/2 + 0.6 + 1.5             # arm centre: inner faces sit 0.6 cm (one plate) past the grip ends
    sc.box(-xa-17, xa+17, -6, 0, -40, vert+12, WALL, layer=0)
    hy = proj - 6; hz = vert - 3          # plates end flush with the arm end
    for sgn in (-1, 1):
        x = sgn*xa
        sc.box(x-3, x+3, 0, 3, 0, vert)                                  # wall tube 6 x 3
        sc.box(x-1.5, x+1.5, 3, proj, vert-6, vert)                      # arm 6 x 3 standing
        brace(sc, x, (3, brace_low), (brace_top, vert-6), bw, 3, 3, vert-6)
        sandwich(sc, x, sgn, hy, hz, vert)
    near = min((-xa, xa), key=lambda x: sc.depth((x, proj/2, vert)))
    sc.logo((near+1.52, (3 + proj - 12)/2, vert-3), (0, 1, 0), (0, 0, -1), 3.6, color='#ffffff', op=.92)
    sc.cyl((-xa+2.1, hy, hz), (xa-2.1, hy, hz), 1.6, up=(0, 1, 0))
    # gymnastic rings hanging from the grip, for scale (outer diameter 23.6 cm)
    R, r = (18 + 2.8)/2, 1.4
    for rx in (-46, 46):
        cz = hz - 52
        ring = [(rx + R*math.sin(2*math.pi*i/48), hy, cz + R*math.cos(2*math.pi*i/48)) for i in range(48)]
        sc.pipe(ring, r, WOOD, seg=16, up=(0, 1, 0), closed=True)
        sc.box(rx-1.9, rx+1.9, hy-0.3, hy+0.3, cz + R + r, hz - 1.6, STRAP)
        sc.box(rx-2.4, rx+2.4, hy-1, hy+1, hz-22, hz-18, BUCKLE)
        sc.logo((rx, hy - r - 0.02, cz - R), (1, 0, 0), (0, 0, -1), 1.15)
    A = alt or {}
    n = lambda k, v: (v, A[k]) if k in A else v
    sc.dim((-xa-1.5, 0, vert), (-xa-1.5, proj, vert), (0, 0, 16), n('proj', str(proj)), 'البروز من الحائط')
    sc.dim((xa+3, 3, 0), (xa+3, 3, vert), (14, 0, 0), n('vert', str(vert)), 'الارتفاع على الحائط')
    sc.dim((-xa+2.1, hy, hz), (xa-2.1, hy, hz), (0, 0, -12), n('grip', gtxt), 'طول المسكة', pos=.5)
    if alt: sc.note((-46, hy, hz-52-R-1), -40, 60, 'حلقات جمباز معلّقة للمقارنة')
    specs = [(str(arm), 'CM', 'طول الذراع'), (str(proj), 'CM', 'البروز'), (str(vert), 'CM', 'الجزء العمودي'),
             (gtxt, 'CM', 'طول المسكة'), ('3.2', 'CM', 'قطر المسكة'), ('6×3', 'CM', 'مقطع الحديد')]
    if alt:
        specs = [('90 / 60', 'CM', 'طول الذراع'), ('93 / 63', 'CM', 'البروز'), ('70 / 50', 'CM', 'الجزء العمودي'),
                 ('3.2', 'CM', 'قطر المسكة'), ('6×3', 'CM', 'مقطع الحديد')]
    d = Scene(az=-68, el=14, front=True)
    d.box(xa-1.5, xa+1.5, hy-12, hy+6, vert-6, vert)
    sandwich(d, xa, 1, hy, hz, vert)
    d.cyl((xa-9, hy, hz), (xa-2.1, hy, hz), 1.6, up=(0, 1, 0))
    H = 1600 if not alt else 1200
    cx, cy, R = (1340, 360, 118) if alt else (290, 1130, 118)
    extra = inset_svg(d, cx, cy, R, 'تثبيت المسكة: صفيحتان وبرغيان')
    SHEETS[name] = render(sc, 1600, H, model, 'عقلة الحائط', 'WALL PULL-UP BAR', specs, idx,
                          area=(150, 310, 1180, 930) if alt else (110, 300, 1490, 1300), legend=legend, extra=extra)

pullup('home60', 'HOME 60', 60, 63, 50, 120, '120', '01', 10, 34, bw=3)
pullup('skill90', 'SKILL 90', 90, 93, 70, 130, '120–130', '02', 12.5, 55)
pullup('pullup', 'SKILL 90', 90, 93, 70, 130, '120–130', '04', 12.5, 55,
       alt={'proj': '63', 'vert': '50', 'grip': '120'}, legend='الرقم الكبير: Skill 90   ·   الرقم الصغير: Home 60')

# ---------------- steel parallettes (three sizes) ----------------
sc = Scene(az=28, el=22)
def plt(x0, L, D, H):
    for fx in (x0, x0 + L - 4):
        sc.box(fx, fx+4, -D/2, D/2, 0, 2)                      # foot 4 x 2 across the depth
        cx = fx + 2
        sc.box(cx-1, cx+1, -2, 2, 2, H-2)                     # upright: 2 towards the handle, 4 along the base
        sc.cyl((cx-2.4, 0, H-2), (cx+2.4, 0, H-2), 2.2, up=(0, 1, 0))   # socket
    sc.cyl((x0+4.4, 0, H-2), (x0+L-4.4, 0, H-2), 2, WOOD, up=(0, 1, 0))
    nv = norm((0, -sc.fwd[1], -sc.fwd[2])); vv = norm(cross((1, 0, 0), nv))
    if vv[2] > 0: vv = mul(vv, -1)
    sc.logo((x0 + L/2, nv[1]*2.02, H-2 + nv[2]*2.02), (1, 0, 0), vv, 2.0 if L > 30 else 1.4, shift=L*.2, top=True)
    sc.shadow(x0 + L/2, 0, L/2 + 4, D/2 + 6)
    sc.dim((x0, -D/2, 0), (x0+L, -D/2, 0), (0, -9, 0), str(L), 'الطول')
    sc.dim((x0, 0, 0), (x0, 0, H), (-7, 0, 0), str(H), 'الارتفاع')
    if H > 20: sc.dim((x0+L, -D/2, 0), (x0+L, D/2, 0), (9, 0, 0), str(D), 'عمق القاعدة', pos=.5)
plt(0, 25, 16, 10)
plt(48, 50, 25, 10)
plt(124, 50, 35, 30)
sc.note((124+25, 0, 30), 30, -150, 'مقبض زان بقطر 4 سم')
SHEETS['parallettes'] = render(sc, 1600, 1200, 'PARALLETTES', 'باراليتس حديد ومقبض زان', 'STEEL · BEECH · THREE SIZES', [
    ('25×16×10', '', 'الصغير'), ('50×25×10', '', 'الوسط'), ('50×35×30', '', 'المرتفع'), ('4', 'CM', 'قطر المقبض'), ('4×2', 'CM', 'مقطع القاعدة')], '02',
    area=(110, 250, 1490, 930))

# ---------------- wooden parallettes ----------------
sc = Scene(az=30, el=22)
side = [(-8, 0), (8, 0), (4, 12), (-4, 12)]
for y0 in (0, 34):
    shifted = [(y + y0, z) for y, z in side]
    sc.extrude_x(shifted, 0, 3.5, WOOD); sc.extrude_x(shifted, 26.5, 30, WOOD)
    sc.cyl((3.5, y0, 9), (26.5, y0, 9), 2, (226, 190, 140), up=(0, 1, 0))
    sc.logo((-0.02, y0, 5), (0, 1, 0), (0, 0, -1), 2.6)
    sc.shadow(15, y0, 17, 10)
sc.dim((0, -8, 0), (30, -8, 0), (0, -8, 0), '30', 'الطول')
sc.dim((30, -8, 0), (30, 8, 0), (8, 0, 0), '16', 'العمق السفلي')
sc.dim((0, -4, 0), (0, -4, 12), (0, -9, 0), '12', 'الارتفاع')
sc.dim((3.5, 0, 11), (26.5, 0, 11), (0, 0, 13), '23', 'المقبض الظاهر')
SHEETS['wood_parallettes'] = render(sc, 1600, 1200, 'WOOD PARALLETTES', 'باراليتس خشب زان', 'SOLID BEECH · PAIR', [
    ('30×16×12', 'CM', 'المقاس'), ('8', 'CM', 'العمق العلوي'), ('3.5', 'CM', 'سماكة الجانب'), ('4', 'CM', 'قطر المقبض'), ('2', 'PCS', 'زوج')], '03',
    area=(160, 250, 1440, 930))

# ---------------- floor parallel bars ----------------
sc = Scene(az=30, el=16)
def bars(cx, cy, span, base_len, H):
    legc = span - 4; R = 9; top = H - 2
    ZINC = (176, 178, 182)
    for x in (cx - legc/2, cx + legc/2):
        sc.box(x-3, x+3, cy-base_len/2, cy+base_len/2, 0, 3)
        sc.box(x-3, x+3, cy-6, cy+6, 3, 3.6, (92, 92, 98))           # 12 x 6 plate under the leg
        for by in (cy-4.3, cy+4.3):
            sc.cyl((x, by, 3.6), (x, by, 4.2), 0.75, ZINC, seg=6, up=(1, 0, 0))
    path = [(cx - legc/2, cy, 3.6)]
    path.append((cx - legc/2, cy, top - R))
    for i in range(1, 9):
        a = math.pi - i*math.pi/2/8
        path.append((cx - legc/2 + R + R*math.cos(a), cy, top - R + R*math.sin(a)))
    for i in range(1, 9):
        a = math.pi/2 - i*math.pi/2/8
        path.append((cx + legc/2 - R + R*math.cos(a), cy, top - R + R*math.sin(a)))
    path.append((cx + legc/2, cy, 3.6))
    nv = norm((-sc.fwd[0], -sc.fwd[1], 0)); vv = norm(cross((0, 0, 1), nv))
    if sc.proj(add((0, 0, 0), vv))[0] < sc.proj((0, 0, 0))[0]: vv = mul(vv, -1)
    lx = cx + legc/2
    sc.logo((lx + nv[0]*2.03, cy + nv[1]*2.03, min(H*.42, H - 22)), (0, 0, 1), vv, 2.3 if H > 60 else 1.9,
            color='#ffffff', op=.92, fixed=True)
    sc.pipe(path, 2, up=(0, 1, 0))
    sc.shadow(cx, cy, span/2 + 4, base_len/2 + 4)
    sc.dim((cx - span/2, cy - base_len/2, 0), (cx + span/2, cy - base_len/2, 0), (0, -10, 0), str(span), 'العرض الخارجي')
    sc.dim((cx + legc/2 + 3, cy, 0), (cx + legc/2 + 3, cy, H), (16, 0, 0), ('%g' % H), 'الارتفاع', pos=.55)
bars(0, 0, 84, 55, 103.6)
bars(112, -10, 69, 50, 43.6)
sc.note((-40, 0, 60), -40, -60, 'ماسورة بقطر 4 سم')
SHEETS['floor_bars'] = render(sc, 1600, 1200, 'FLOOR BARS', 'المتوازي الأرضي', 'LARGE · SMALL · DETACHABLE', [
    ('103.6', 'CM', 'ارتفاع الكبير'), ('43.6', 'CM', 'ارتفاع الصغير'), ('55 / 50', 'CM', 'طول القاعدة'), ('4', 'CM', 'قطر الماسورة'), ('6×3', 'CM', 'مقطع القاعدة')], '05',
    area=(150, 250, 1450, 930))

# Card versions show one size each, so the small and large product cards are not confused.
if CARD:
    for key, args in (('floor_bars_large', (0, 0, 84, 55, 103.6)), ('floor_bars_small', (0, 0, 69, 50, 43.6))):
        sc = Scene(az=30, el=16)
        bars(*args)
        SHEETS[key] = render(sc, 0, 0, '', '', '', [('', '', '')], '')

# ---------------- wall dip bars ----------------
# Two separate sides, each: wall tube 44 + a T tube on top, a Ø4 grip straight out from the wall
# (73 cm from the wall face) and a brace underneath. A small front-view pictogram shows the dip, so
# the sheet is not mistaken for the pull-up bar.
sc = Scene(az=-40, el=24, front=True)
sp = 53.5
sc.box(-20, sp+20, -6, 0, -10, 62, WALL, layer=0)
for x in (0, sp):
    sc.box(x-3, x+3, 0, 3, 0, 44)                       # wall tube
    sc.box(x-7.5, x+7.5, 0, 3, 44, 50)                  # T tube along the wall
    sc.cyl((x, 3, 47), (x, 73, 47), 2, up=(1, 0, 0))    # grip
    brace(sc, x, (3, 11), (40, 45.3), 6, 3, 3, 45.3)
near = min((0, sp), key=lambda x: sc.depth((x, 20, 30)))
t = norm((0, 37, 34.3)); vb = norm(cross(t, (1, 0, 0)))
if vb[2] > 0: vb = mul(vb, -1)
sc.logo((near + 1.52, 3 + 37*.5, 11 + 34.3*.5), t, vb, 3.6, color='#ffffff', op=.92)
sc.dim((0, 0, 49), (0, 73, 49), (0, 0, 14), '73', 'البروز من الحائط')
sc.dim((0, 73, 47), (sp, 73, 47), (0, 14, -6), '52–55', 'بين المسكتين', pos=.5)
sc.dim((sp+7.5, 3, 0), (sp+7.5, 3, 50), (12, 0, 0), '50', 'الارتفاع تقريبًا')
P = 'stroke="#151515" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"'
ox, oy = 150, 700
pict = (f'<g transform="translate({ox},{oy})">'
        f'<rect x="-30" y="-40" width="300" height="300" rx="18" fill="none" stroke="{RULE}" stroke-width="2"/>'
        f'<circle cx="120" cy="20" r="17" fill="#151515"/>'
        f'<path d="M120 42 V128 M120 52 L72 60 L66 118 M120 52 L168 60 L174 118 M120 128 L100 176 L132 206 M120 128 L142 174 L170 196" {P}/>'
        f'<circle cx="66" cy="124" r="9" fill="{PAPER}" stroke="#151515" stroke-width="5"/><circle cx="174" cy="124" r="9" fill="{PAPER}" stroke="#151515" stroke-width="5"/>'
        f'<path d="M66 133 V236 M174 133 V236" stroke="#7d7a74" stroke-width="3" stroke-dasharray="6 7"/>'
        f'<text x="120" y="250" font-family="Noto Sans Arabic" font-size="21" font-weight="600" fill="#7d7a74" text-anchor="middle" direction="rtl">تمرين الديبس بين المسكتين</text></g>')
SHEETS['wall_dips'] = render(sc, 1600, 1200, 'WALL DIPS', 'متوازي الحائط للديبس', 'TWO SEPARATE SIDES · DIPS', [
    ('73', 'CM', 'البروز'), ('70', 'CM', 'طول المسكة'), ('4', 'CM', 'قطر المسكة'), ('52–55', 'CM', 'بين المسكتين'), ('2', 'PCS', 'جهتان منفصلتان')], '06',
    area=(470, 260, 1390, 930), extra=pict)

# ---------------- gymnastic rings ----------------
sc = Scene(az=18, el=6)
R, r = (18 + 2.8)/2, 1.4
for x0 in (0, 34):
    ring = [(x0 + R*math.sin(2*math.pi*i/48), 0, 40 + R*math.cos(2*math.pi*i/48)) for i in range(48)]
    sc.pipe(ring, r, WOOD, seg=18, up=(0, 1, 0), closed=True)
    sc.logo((x0, -r - 0.02, 40 - R), (1, 0, 0), (0, 0, -1), 1.35)
    sc.box(x0-2, x0+2, -0.4, 0.4, 40 + R + r, 92, STRAP)
    sc.box(x0-2.6, x0+2.6, -1.2, 1.2, 66, 71, BUCKLE)
sc.dim((-R - r, 0, 40), (R + r, 0, 40), (0, 0, -20), '23.6', 'القطر الخارجي')
sc.dim((34 - R + r, 0, 40), (34 + R - r, 0, 40), (0, 0, 0.01), '18', 'القطر الداخلي')
sc.note((34 + R, 0, 40 + 1), 60, 30, 'قبضة بقطر 2.8 سم')
sc.note((-2, 0, 84), -90, -10, 'حزام 5 م بعرض 4 سم')
SHEETS['rings_sheet'] = render(sc, 1600, 1200, 'RINGS', 'حلقات الجمباز', 'BIRCH PLYWOOD · STRAPS', [
    ('18', 'CM', 'القطر الداخلي'), ('23.6', 'CM', 'القطر الخارجي'), ('2.8', 'CM', 'قطر القبضة'), ('5', 'M', 'طول الحزام'), ('2', 'PCS', 'حلقتان')], '01',
    area=(260, 250, 1340, 930))

FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Be+Vietnam+Pro:wght@500;600&family=Noto+Kufi+Arabic:wght@800&family=Noto+Sans+Arabic:wght@500;600&display=block">'
for n, svg in SHEETS.items():
    if EN: svg = english_svg(svg)
    with open(os.path.join(OUT, n + '.html'), 'w', encoding='utf8') as f:
        f.write(f'<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>body{{margin:0}}</style></head><body>{svg}</body></html>')
print(' '.join(SHEETS))
