"""Customer-facing simplified drawings for the WATHBA scroll lab.
Only the overall dimensions already published in content/product-facts.json; no welds, bolts, holes,
plate sizes or brace points. Output: one HTML page per sheet, rendered to WebP by render.js."""
import os, math

OUT = os.path.join(os.path.dirname(__file__), 'svg')
os.makedirs(OUT, exist_ok=True)

INK = '#1d2b3a'      # steel outline
STEEL = '#e3e7ec'    # steel fill
WOOD = '#dcb98c'; WOOD_INK = '#8a5a2b'
DIM = '#e2571c'      # dimension orange
MUTED = '#6b7480'

def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;')

class Sheet:
    def __init__(s, w, h, title, sub):
        s.w, s.h, s.title, s.sub, s.parts = w, h, title, sub, []
    def add(s, x): s.parts.append(x)
    def rect(s, x, y, w, h, fill=STEEL, stroke=INK, sw=3, rx=0):
        s.add(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    def circle(s, cx, cy, r, fill=STEEL, stroke=INK, sw=3):
        s.add(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    def poly(s, pts, fill=STEEL, stroke=INK, sw=3):
        p = ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts)
        s.add(f'<polygon points="{p}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>')
    def path(s, d, fill='none', stroke=INK, sw=3, extra=''):
        s.add(f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" {extra}/>')
    def text(s, x, y, t, size=26, anchor='middle', color=INK, weight=600, family='body'):
        fam = {"body": "'Noto Sans Arabic',sans-serif", "kufi": "'Noto Kufi Arabic',sans-serif", "anton": "Anton,sans-serif"}[family]
        s.add(f'<text x="{x:.1f}" y="{y:.1f}" font-family="{fam}" font-size="{size}" font-weight="{weight}" fill="{color}" text-anchor="{anchor}" direction="rtl" unicode-bidi="plaintext">{esc(t)}</text>')
    def label(s, x, y, t, size=24, color=DIM):
        # dimension label on a white pill so lines never run through the text
        w = max(60, len(t) * size * .56 + 26)
        s.add(f'<rect x="{x - w/2:.1f}" y="{y - size*.85:.1f}" width="{w:.1f}" height="{size*1.5:.1f}" rx="{size*.4:.1f}" fill="#fff"/>')
        s.text(x, y + size * .3, t, size=size, color=color, weight=700)
    def dim(s, x1, y1, x2, y2, t, off=40, size=24):
        """Aligned dimension between two points, offset to one side (positive = left/up of the direction)."""
        dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy); nx, ny = -dy / L * off, dx / L * off
        a1, a2 = (x1 + nx, y1 + ny), (x2 + nx, y2 + ny)
        ext = 10 if off > 0 else -10
        ex, ey = -dy / L * ext, dx / L * ext
        s.add(f'<path d="M{x1:.1f},{y1:.1f} L{a1[0]+ex:.1f},{a1[1]+ey:.1f} M{x2:.1f},{y2:.1f} L{a2[0]+ex:.1f},{a2[1]+ey:.1f}" stroke="{DIM}" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/>')
        s.add(f'<path d="M{a1[0]:.1f},{a1[1]:.1f} L{a2[0]:.1f},{a2[1]:.1f}" stroke="{DIM}" stroke-width="2.2" marker-start="url(#ar)" marker-end="url(#ar)" fill="none"/>')
        s.label((a1[0] + a2[0]) / 2, (a1[1] + a2[1]) / 2, t, size)
    def call(s, x, y, tx, ty, t, anchor='end', size=24):
        """Leader line from a part to a short note."""
        s.add(f'<path d="M{x:.1f},{y:.1f} L{tx:.1f},{ty:.1f}" stroke="{MUTED}" stroke-width="1.5" fill="none"/><circle cx="{x:.1f}" cy="{y:.1f}" r="4" fill="{MUTED}"/>')
        right = anchor == 'start'
        s.text(tx + (8 if right else -8), ty + 8, t, size=size, anchor=('end' if right else 'start'), color=INK, weight=600)
    def wall(s, x, y1, y2, side='left', w=46):
        x0 = x - w if side == 'left' else x
        s.add(f'<rect x="{x0}" y="{y1}" width="{w}" height="{y2-y1}" fill="url(#hatch)" stroke="none"/>')
        s.add(f'<path d="M{x},{y1} L{x},{y2}" stroke="{INK}" stroke-width="3"/>')
    def svg(s):
        w, h = s.w, s.h
        head = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">
<defs>
 <marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="{DIM}"/></marker>
 <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#eef1f4" stroke-width="1"/></pattern>
 <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#f3f4f6"/><path d="M0 0V14" stroke="#9aa3ad" stroke-width="2"/></pattern>
</defs>
<rect width="{w}" height="{h}" fill="#fff"/><rect x="28" y="28" width="{w-56}" height="{h-56}" fill="url(#grid)" stroke="{INK}" stroke-width="2"/>
<path d="M28 150 H{w-28}" stroke="{INK}" stroke-width="1.2"/>'''
        title = (f'<text x="{w-64}" y="104" font-family="\'Noto Kufi Arabic\',sans-serif" font-size="46" font-weight="800" fill="{INK}" text-anchor="start" direction="rtl" unicode-bidi="plaintext">{esc(s.title)}</text>'
                 f'<text x="64" y="84" font-family="Anton,sans-serif" font-size="40" fill="{INK}" letter-spacing="2">WATHBA</text>'
                 f'<text x="64" y="120" font-family="\'Noto Sans Arabic\',sans-serif" font-size="20" fill="{MUTED}" text-anchor="start" direction="ltr">{esc(s.sub)}</text>')
        foot = (f'<path d="M28 {h-90} H{w-28}" stroke="{INK}" stroke-width="1.2"/>'
                f'<text x="{w-64}" y="{h-48}" font-family="\'Noto Sans Arabic\',sans-serif" font-size="22" fill="{MUTED}" text-anchor="start" direction="rtl">مخطط توضيحي للعميل. القياسات بالسنتيمتر ومنشورة على صفحة المنتج، والرسم ليس بمقياس تصنيع.</text>')
        return head + title + ''.join(s.parts) + foot + '</svg>'

SHEETS = {}

# ---------------- Wall pull-up bar (Home 60 / Skill 90) ----------------
def pullup(name, title, arm, proj, vert, grip):
    s = Sheet(1600, 1600, title, 'WALL PULL-UP BAR · SIDE AND FRONT VIEW')
    k = 1040 / (proj + 6)                     # px per cm, side view fits the width
    k = min(k, 640 / vert)
    wx, top = 300, 330                        # wall face x, top of the arm
    sec = 3 * k                                # 3 cm depth of the wall member against the wall
    s.wall(wx, top - 80, top + vert * k + 80)
    s.rect(wx, top, sec, vert * k)            # vertical member
    armh = 6 * k * .55
    end = wx + (proj + 2.5) * k
    s.rect(wx + sec, top, end - wx - sec, armh)   # arm
    # brace (illustrative only, no positions given)
    bx1, by1 = wx + sec, top + vert * k * .86
    bx2, by2 = wx + sec + (proj * .55) * k, top + armh
    t = 2.2 * k * .55
    s.poly([(bx1, by1 - t), (bx1, by1 + t), (bx2 + t * 1.6, by2), (bx2 - t * 1.6, by2)])
    gx, gy, gr = wx + proj * k, top + armh / 2, 1.6 * k * 1.15
    s.circle(gx, gy, gr, fill='#1d2b3a')
    s.dim(wx, top, gx, top, f'بروز {proj} سم من وجه الحائط', off=-90)
    s.dim(wx + sec, top + armh, gx, top + armh, f'ذراع {arm} سم', off=-46 - armh)
    s.dim(wx + sec, top, wx + sec, top + vert * k, f'{vert} سم', off=150)
    s.call(gx, gy + gr, gx + 40, gy + 150, 'مسكة بقطر 3.2 سم', anchor='start')
    s.call(wx + sec + 2, top + vert * k * .5, wx + 170, top + vert * k * .5 + 120, 'هيكل حديد 6 × 3 سم', anchor='start')
    s.text(wx - 23, top + vert * k + 130, 'الحائط', size=24, color=MUTED)
    s.text(800, top + vert * k + 140, 'منظر جانبي', size=26, color=MUTED, weight=600)
    # front view: grip and the two arm ends
    fy = 1300; fk = 980 / 130; L = grip[1] * fk; x0 = 800 - L / 2
    s.rect(x0, fy - 9, L, 18, fill='#1d2b3a', rx=9)
    for ax in (x0 + L * .18, x0 + L * .82):
        s.rect(ax - 12, fy - 60, 24, 60)
    lbl = f'طول المسكة {grip[0]} سم' if grip[0] == grip[1] else f'طول المسكة من {grip[0]} إلى {grip[1]} سم'
    s.dim(x0, fy, x0 + L, fy, lbl, off=-70)
    s.text(800, fy + 118, 'منظر أمامي', size=26, color=MUTED)
    SHEETS[name] = s

pullup('home60', 'عقلة الحائط Home 60', 60, 63, 50, (120, 120))
pullup('skill90', 'عقلة الحائط Skill 90', 90, 93, 70, (120, 130))

# ---------------- Steel + wood parallettes (three sizes) ----------------
s = Sheet(1600, 1200, 'باراليتس حديد بمقبض خشب', 'STEEL PARALLETTES · THREE SIZES · SIDE VIEW')
k = 9.2; base = 880
def plt(x0, L, H, depth, name):
    w, rail = 2 * k, 2 * k
    s.rect(x0, base - rail, L * k, rail)                       # base rail (4 × 2)
    hr = 2 * k                                                  # handle radius (Ø4)
    ux = (x0 + 3 * k, x0 + L * k - 5 * k)
    for u in ux: s.rect(u, base - H * k + hr, w, H * k - hr - rail)
    s.rect(ux[0] - k, base - H * k, ux[1] - ux[0] + w + 2 * k, 2 * hr, fill=WOOD, stroke=WOOD_INK, rx=hr)
    s.dim(x0, base, x0 + L * k, base, f'{L} سم', off=60)
    s.dim(x0 + L * k, base, x0 + L * k, base - H * k, f'{H} سم', off=56)
    s.text(x0 + L * k / 2, base + 150, name, size=30, weight=800, family='kufi')
    s.text(x0 + L * k / 2, base + 192, f'عمق القاعدة {depth} سم', size=22, color=MUTED)
plt(1170, 25, 10, 16, 'الصغير')
plt(620, 50, 10, 25, 'الوسط')
plt(110, 50, 30, 35, 'المرتفع')
s.call(110 + 25 * k, base - 30 * k + 18, 330, 330, 'مقبض زان بقطر 4 سم', anchor='start')
s.call(110 + 4 * k, base - 8, 160, 960, 'قاعدة حديد 4 × 2 سم', anchor='start')
s.text(1500, 270, 'المنتج زوج من قطعتين. الارتفاع حتى أعلى الخشب.', size=24, anchor='start', color=MUTED)
SHEETS['parallettes'] = s

# ---------------- Full wooden parallettes ----------------
s = Sheet(1600, 1200, 'باراليتس خشب زان', 'WOODEN PARALLETTES · FRONT AND SIDE VIEW')
k = 24; base = 860
x0 = 660
side = 3.5 * k
s.rect(x0, base - 12 * k, side, 12 * k, fill=WOOD, stroke=WOOD_INK)
s.rect(x0 + 30 * k - side, base - 12 * k, side, 12 * k, fill=WOOD, stroke=WOOD_INK)
s.rect(x0 + side, base - 12 * k + 1.2 * k, 23 * k, 4 * k, fill='#e8cfa8', stroke=WOOD_INK, rx=2 * k)
s.dim(x0, base, x0 + 30 * k, base, '30 سم', off=64)
s.dim(x0 + side, base - 12 * k, x0 + side + 23 * k, base - 12 * k, 'المقبض الظاهر 23 سم', off=-70)
s.dim(x0 + 30 * k, base, x0 + 30 * k, base - 12 * k, '12 سم', off=60)
s.dim(x0, base - 12 * k, x0 + side, base - 12 * k, '3.5', off=-150, size=20)
s.text(x0 + 15 * k, base + 150, 'منظر أمامي', size=26, color=MUTED)
# side profile: trapezoid 16 → 8, handle circle
sx, sw2 = 140, 16 * k
top_off = (16 - 8) / 2 * k
s.poly([(sx, base), (sx + sw2, base), (sx + sw2 - top_off, base - 12 * k), (sx + top_off, base - 12 * k)], fill=WOOD, stroke=WOOD_INK)
s.circle(sx + sw2 / 2, base - 12 * k + 3.2 * k, 2 * k, fill='#e8cfa8', stroke=WOOD_INK)
s.dim(sx, base, sx + sw2, base, 'عمق سفلي 16 سم', off=64)
s.dim(sx + top_off, base - 12 * k, sx + sw2 - top_off, base - 12 * k, '8 سم', off=-60)
s.text(sx + sw2 / 2, base + 150, 'منظر جانبي', size=26, color=MUTED)
s.text(1500, 270, 'خشب زان بالكامل، ومقبض بقطر 4 سم، والمنتج زوج.', size=24, anchor='start', color=MUTED)
SHEETS['wood_parallettes'] = s

# ---------------- Floor parallel bars (large and small) ----------------
s = Sheet(1600, 1200, 'المتوازي الأرضي', 'FLOOR PARALLEL BARS · LARGE AND SMALL · FRONT VIEW')
k = 6.6; base = 1000
def bars(cx, outer, H, name):
    r = 2 * k; L = outer * k; x0 = cx - L / 2; top = base - H * k
    s.rect(x0 - 2 * k, base - 3 * k, 6 * k, 3 * k)
    s.rect(x0 + L - 4 * k, base - 3 * k, 6 * k, 3 * k)
    rad = 7 * k
    d = (f'M{x0 + r:.1f},{base - 3*k:.1f} V{top + rad:.1f} Q{x0 + r:.1f},{top + r:.1f} {x0 + r + rad:.1f},{top + r:.1f} '
         f'H{x0 + L - r - rad:.1f} Q{x0 + L - r:.1f},{top + r:.1f} {x0 + L - r:.1f},{top + rad:.1f} V{base - 3*k:.1f}')
    s.path(d, stroke=INK, sw=4 * k)
    s.path(d, stroke=STEEL, sw=4 * k - 6)
    s.dim(x0, base, x0 + L, base, f'{outer} سم', off=54)
    s.dim(x0 + L + 2 * k, base, x0 + L + 2 * k, top, f'{H} سم', off=56)
    s.text(cx, top - 40, name, size=30, weight=800, family='kufi')
bars(1100, 84, 103.6, 'الكبير')
bars(420, 69, 43.6, 'الصغير')
s.call(420 - 69 * k / 2 + 2 * k, base - 25 * k, 130, 470, 'ماسورة بقطر 4 سم', anchor='start')
s.call(420 + 69 * k / 2, base - 1.5 * k, 560, 560, 'قاعدة حديد 6 × 3 سم', anchor='start')
s.text(1500, 205, 'الارتفاع مع القاعدة قبل الربل. الماسورة تنفك عن القاعدة للنقل.', size=22, anchor='start', color=MUTED)
SHEETS['floor_bars'] = s

# ---------------- Wall dip bars ----------------
s = Sheet(1600, 1200, 'متوازي الحائط', 'WALL DIP BARS · SIDE AND TOP VIEW')
k = 10.5; wx, top = 230, 420
s.wall(wx, top - 70, top + 50 * k + 60)
s.rect(wx, top, 3 * k, 50 * k)
s.rect(wx + 3 * k, top - 2 * k, 70 * k, 4 * k, rx=2 * k)
t = 1.3 * k
bx1, by1 = wx + 3 * k, top + 50 * k * .8
bx2, by2 = wx + 3 * k + 33 * k, top + 2 * k
s.poly([(bx1, by1 - t), (bx1, by1 + t), (bx2 + t * 1.6, by2), (bx2 - t * 1.6, by2)])
s.dim(wx, top - 2 * k, wx + 73 * k, top - 2 * k, 'بروز 73 سم من وجه الحائط', off=-70)
s.dim(wx + 3 * k, top, wx + 3 * k, top + 50 * k, 'نحو 50 سم', off=-64)
s.call(wx + 50 * k, top, wx + 56 * k, top + 170, 'مسكة بقطر 4 سم، طولها 70 سم', anchor='start')
s.text(wx + 36 * k, top + 50 * k + 110, 'منظر جانبي', size=26, color=MUTED)
# top view: two independent sides
tx, ty = 1180, 470; tk = 3.4
for i, cy in enumerate((ty, ty + 53 * tk)):
    s.rect(tx, cy - 2 * tk, 73 * tk, 4 * tk, rx=2 * tk)
s.wall(tx, ty - 60, ty + 53 * tk + 60, w=36)
s.dim(tx + 73 * tk, ty, tx + 73 * tk, ty + 53 * tk, '52 إلى 55 سم', off=70)
s.text(tx + 36 * tk, ty + 53 * tk + 120, 'منظر علوي: جهتان مستقلتان', size=24, color=MUTED)
SHEETS['wall_dips'] = s

# ---------------- Gymnastic rings ----------------
s = Sheet(1600, 1200, 'حلقات الجمباز', 'GYMNASTIC RINGS · RING AND STRAP')
k = 21; cx, cy = 560, 700
ro, ri = 23.6 / 2 * k, 18 / 2 * k
s.add(f'<circle cx="{cx}" cy="{cy}" r="{(ro+ri)/2:.1f}" fill="none" stroke="{WOOD_INK}" stroke-width="{ro-ri+6:.1f}"/>')
s.add(f'<circle cx="{cx}" cy="{cy}" r="{(ro+ri)/2:.1f}" fill="none" stroke="{WOOD}" stroke-width="{ro-ri:.1f}"/>')
s.dim(cx - ri, cy, cx + ri, cy, 'قطر داخلي 18 سم', off=0.001)
s.dim(cx - ro, cy + ro, cx + ro, cy + ro, 'قطر خارجي 23.6 سم', off=60)
s.path(f'M{cx - 2*k},{cy - ro + 4} V250 M{cx + 2*k},{cy - ro + 4} V250', stroke='#2b3440', sw=10)
s.rect(cx - 3 * k, 300, 6 * k, 46, fill='#c3c9d0', rx=6)
s.call(cx + 3 * k, 323, 900, 300, 'حزام بطول 5 م وعرض 3.8 إلى 4 سم', anchor='start')
s.circle(1180, 700, 1.4 * k * 3, fill=WOOD, stroke=WOOD_INK)
s.dim(1180 - 1.4 * k * 3, 700 + 1.4 * k * 3, 1180 + 1.4 * k * 3, 700 + 1.4 * k * 3, 'قبضة 2.8 سم', off=56)
s.text(1180, 900, 'مقطع القبضة، مكبّر 3 مرات', size=24, color=MUTED)
s.text(1500, 1040, 'أبلكاش بتولا كامل الطبقات. المنتج حلقتان مع الأحزمة.', size=24, anchor='start', color=MUTED)
SHEETS['rings'] = s

FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Noto+Kufi+Arabic:wght@800&family=Noto+Sans+Arabic:wght@400;600;700&display=block">'
for name, sh in SHEETS.items():
    with open(os.path.join(OUT, name + '.html'), 'w', encoding='utf8') as f:
        f.write(f'<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>body{{margin:0}}</style></head><body>{sh.svg()}</body></html>')
print(' '.join(SHEETS))
