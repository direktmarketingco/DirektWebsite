"""Render Direkt Marketing brand mockups (HTML -> PNG -> WebP) with headless Chrome.

Usage (from the repo root):  python3 scripts/mockups/build.py public/mockups
Needs: pip install playwright pillow, and Chrome/Chromium (set CHROME to its path).
The laptop mockup uses site-shot.png in this folder: a 1440x900 screenshot of the homepage.
"""
import asyncio, os, pathlib, shutil, sys
from playwright.async_api import async_playwright
from PIL import Image

HERE = pathlib.Path(__file__).parent
REPO = HERE.parents[1]
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / "out"
OUT.mkdir(parents=True, exist_ok=True)
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")

# Brand assets from the site itself, plus white versions for red and black surfaces.
shutil.copy(REPO / "src/app/fonts/mona-sans-latin-wdth.woff2", HERE / "mona.woff2")
for name in ("direkt-logo.svg", "direkt-mark.svg"):
    svg = (REPO / "public/brand" / name).read_text()
    (HERE / name).write_text(svg)
    (HERE / name.replace(".svg", "-white.svg")).write_text(
        svg.replace('fill="url(#g)"', 'fill="#ffffff"').replace('fill="#121316"', 'fill="#ffffff"')
    )

RED, RED2, INK, MUTED, LINE, S2 = "#E4002B", "#A80020", "#121316", "#6A6464", "#E6E2E2", "#F4F2F2"

BASE = f"""
<style>
@font-face {{ font-family: Mona; src: url(mona.woff2) format('woff2'); font-weight: 200 900; font-stretch: 75% 125%; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{ width: 100%; height: 100%; }}
body {{ font-family: Mona, sans-serif; color: {INK}; -webkit-font-smoothing: antialiased; overflow: hidden; }}
.scene {{ position: relative; width: 100%; height: 100%; overflow: hidden;
  background: radial-gradient(120% 90% at 50% 25%, #F6F5F4 0%, #ECEAE9 60%, #E3E0DF 100%); }}
.scene.hero {{ background: radial-gradient(100% 80% at 50% 35%, #FDFDFD 0%, #F9F9F9 55%, #F1F1F2 100%); }}
.floor {{ position: absolute; inset: auto 0 0 0; height: 30%; background: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,.035)); }}
.shadow {{ box-shadow: 0 2px 4px rgba(20,10,10,.08), 0 30px 60px -20px rgba(20,10,10,.35), 0 60px 120px -40px rgba(20,10,10,.25); }}
.phone {{ position: absolute; width: 360px; height: 740px; border-radius: 56px; background: #141416; padding: 14px; }}
.phone .screen {{ position: relative; width: 100%; height: 100%; border-radius: 44px; overflow: hidden; background: #fff; }}
.phone .island {{ position: absolute; top: 12px; left: 50%; width: 104px; height: 30px; margin-left: -52px; border-radius: 20px; background: #141416; z-index: 5; }}
.status {{ height: 52px; display: flex; align-items: flex-end; justify-content: space-between; padding: 0 28px 6px; font-size: 15px; font-weight: 650; }}
.status i {{ display: inline-block; width: 24px; height: 11px; border: 1.6px solid {INK}; border-radius: 3px; position: relative; }}
.status i::after {{ content: ""; position: absolute; inset: 1.5px 6px 1.5px 1.5px; background: {INK}; border-radius: 1px; }}
.bar {{ display: flex; align-items: center; gap: 10px; padding: 10px 16px; font-size: 15px; }}
.av {{ width: 34px; height: 34px; border-radius: 50%; border: 1px solid {LINE}; display: flex; align-items: center; justify-content: center; background: #fff; flex: none; }}
.av img {{ width: 62%; }}
.av.ring {{ border: 2px solid {RED}; padding: 2px; }}
.av.ring span {{ width: 100%; height: 100%; border-radius: 50%; border: 1px solid {LINE}; display: flex; align-items: center; justify-content: center; }}
.muted {{ color: {MUTED}; }}
b {{ font-weight: 700; }}
.dots {{ display: flex; gap: 5px; justify-content: center; padding: 10px; }}
.dots span {{ width: 6px; height: 6px; border-radius: 50%; background: #D5D0D0; }}
.dots span.on {{ background: {RED}; }}
.chip {{ display: inline-block; font-size: 12px; font-weight: 650; padding: 4px 10px; border-radius: 99px; background: {S2}; }}
.btn {{ display: flex; align-items: center; justify-content: center; height: 46px; border-radius: 99px; background: {RED}; color: #fff; font-weight: 680; font-size: 15px; }}
.disp {{ font-weight: 820; font-stretch: 120%; letter-spacing: -0.045em; line-height: .92; }}
</style>
"""

def phone(inner, x, y, rot=0, scale=1.0):
    return f'''<div class="phone shadow" style="left:{x}px;top:{y}px;transform:rotate({rot}deg) scale({scale});transform-origin:center">
<div class="island"></div><div class="screen"><div class="status"><span>9:41</span><i></i></div>{inner}</div></div>'''

POST_HEAD = f'''<div class="bar"><div class="av ring"><span><img src="direkt-mark.svg"></span></div><b>direktmarketing</b><span class="muted" style="margin-left:auto">•••</span></div>'''

def screen_post():
    return POST_HEAD + f'''
<div style="height:332px;background:{RED};color:#fff;padding:26px 24px;display:flex;flex-direction:column;justify-content:space-between">
  <img src="direkt-logo-white.svg" style="height:26px;align-self:flex-start">
  <div class="disp" style="font-size:44px">3 gabime që ju kushtojnë klientë</div>
  <div style="font-size:14px;font-weight:600;opacity:.9">Rrëshqisni për t'i parë</div>
</div>
<div class="dots"><span class="on"></span><span></span><span></span></div>
<div style="padding:4px 16px;font-size:14.5px;line-height:1.4"><b>direktmarketing</b> Boost pa qëllim, foto stock dhe mesazhe pa përgjigje. Si t'i rregulloni sot.</div>
<div style="padding:8px 16px;font-size:13px" class="muted">Shiko të 12 komentet</div>'''

def screen_carousel():
    return POST_HEAD + f'''
<div style="height:332px;background:#fff;border-top:1px solid {LINE};border-bottom:1px solid {LINE};padding:22px 24px;display:flex;flex-direction:column;justify-content:space-between">
  <div style="display:flex;justify-content:space-between;align-items:center"><img src="direkt-mark.svg" style="height:28px"><span class="chip">1/5</span></div>
  <div>
    <div class="disp" style="font-size:40px">Profili në Google:</div>
    <div class="disp" style="font-size:40px;color:{RED}">8 hapa që sjellin telefonata</div>
  </div>
  <div style="height:6px;border-radius:6px;background:{S2};overflow:hidden"><div style="width:20%;height:100%;background:{RED}"></div></div>
</div>
<div class="dots"><span class="on"></span><span></span><span></span><span></span><span></span></div>
<div style="padding:4px 16px;font-size:14.5px;line-height:1.4"><b>direktmarketing</b> Ruajeni për më vonë. Hapi 3 është ai që harrohet më shpesh.</div>'''

def screen_ad():
    return f'''<div class="bar"><div class="av"><img src="direkt-mark.svg"></div><div style="display:flex;flex-direction:column;line-height:1.15"><b>Direkt Marketing</b><span class="muted" style="font-size:12.5px">Sponsorizuar</span></div></div>
<div style="padding:4px 16px 12px;font-size:14.5px;line-height:1.4">Na dërgoni Instagramin tuaj. Ju kthejmë tri ndryshimet që sjellin më shumë mesazhe.</div>
<div style="height:300px;background:#111;color:#fff;padding:24px;display:flex;flex-direction:column;justify-content:flex-end;position:relative;overflow:hidden">
  <div style="position:absolute;right:-40px;top:-30px;width:240px;height:240px;border-radius:50%;background:{RED};opacity:.95"></div>
  <img src="direkt-mark-white.svg" style="position:absolute;right:38px;top:40px;height:90px">
  <div class="disp" style="font-size:40px;position:relative">Analizë falas e marketingut tuaj</div>
</div>
<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;background:{S2}">
  <div style="font-size:13px;line-height:1.25"><span class="muted">direktmarketing.co</span><br><b>Merrni analizën falas</b></div>
  <div class="btn" style="height:38px;padding:0 16px;font-size:13.5px;white-space:nowrap">Dërgo mesazh</div>
</div>'''

def screen_maps():
    rows = "".join(f'<div style="display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:{RED2}"><span style="width:44px;height:44px;border-radius:50%;border:1.5px solid {LINE};display:flex;align-items:center;justify-content:center"><span style="width:14px;height:14px;border-radius:4px;background:{RED}"></span></span>{t}</div>' for t in ["Telefono","Rruga","Website","Ruaj"])
    return f'''
<div style="height:250px;position:relative;background:
  linear-gradient(90deg, rgba(255,255,255,.0) 0 47%, #fff 47% 49%, rgba(255,255,255,0) 49%),
  linear-gradient(0deg, rgba(255,255,255,0) 0 38%, #fff 38% 41%, rgba(255,255,255,0) 41%),
  linear-gradient(25deg, rgba(255,255,255,0) 0 62%, #fff 62% 64%, rgba(255,255,255,0) 64%),
  #E9EEE9">
  <div style="position:absolute;left:20px;top:28px;width:90px;height:60px;border-radius:8px;background:#DCE7DA"></div>
  <div style="position:absolute;right:30px;bottom:30px;width:120px;height:70px;border-radius:8px;background:#DCE3EC"></div>
  <div style="position:absolute;left:50%;top:46%;transform:translate(-50%,-100%)">
    <div style="width:46px;height:46px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:{RED};display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(0,0,0,.25)"><img src="direkt-mark-white.svg" style="height:22px;transform:rotate(45deg)"></div>
  </div>
</div>
<div style="padding:18px 18px 10px">
  <div style="font-size:22px;font-weight:760;font-stretch:108%;letter-spacing:-.02em">Direkt Marketing</div>
  <div class="muted" style="font-size:14px;margin-top:4px">Agjenci marketingu dixhital</div>
  <div style="font-size:14px;margin-top:6px"><b style="color:#1E8A4C">Hapur</b> <span class="muted">· Mbyllet në 18:00</span></div>
</div>
<div style="display:flex;justify-content:space-between;padding:10px 18px 16px">{rows}</div>
<div style="height:1px;background:{LINE};margin:0 18px"></div>
<div style="padding:14px 18px;font-size:14px;line-height:1.5" class="muted">Rrjete sociale, reklama, foto, video dhe website për biznese në Shqipëri dhe Kosovë.</div>'''

def screen_editor():
    clips = "".join(f'<div style="height:44px;flex:{w};border-radius:6px;background:{c}"></div>' for w,c in [(3,RED),(2,"#3A3636"),(4,"#BDB6B6"),(2,RED2),(3,"#3A3636")])
    return f'''<div style="height:420px;background:#0F0F10;display:flex;align-items:center;justify-content:center">
  <div style="width:210px;height:374px;border-radius:14px;background:linear-gradient(160deg,#2a2626,#0f0f10);position:relative;overflow:hidden">
    <div style="position:absolute;left:16px;right:16px;bottom:24px;color:#fff" class="disp"><div style="font-size:30px">Produkti.</div><div style="font-size:30px">Çmimi.</div><div style="font-size:30px;color:{RED}">Porosit.</div></div>
    <div style="position:absolute;top:14px;left:14px;width:42px;height:42px;border-radius:50%;background:{RED};display:flex;align-items:center;justify-content:center"><img src="direkt-mark-white.svg" style="height:20px"></div>
  </div></div>
<div style="background:#18181A;color:#fff;padding:14px 14px 22px">
  <div style="display:flex;justify-content:space-between;font-size:12px;opacity:.7"><span>00:03</span><span>00:15</span></div>
  <div style="position:relative;margin-top:10px;display:flex;gap:4px">{clips}<div style="position:absolute;left:28%;top:-8px;bottom:-8px;width:2px;background:#fff"></div></div>
  <div style="margin-top:10px;display:flex;gap:4px">{"".join('<div style="height:20px;flex:1;border-radius:4px;background:#2E2C2C"></div>' for _ in range(6))}</div>
</div>'''

def card(front=True, x=0, y=0, rot=0, w=420):
    h = int(w * 0.6)
    if front:
        inner = f'<div style="width:100%;height:100%;background:#fff;display:flex;align-items:center;justify-content:center"><img src="direkt-logo.svg" style="width:62%"></div>'
    else:
        inner = f'''<div style="width:100%;height:100%;background:{RED};color:#fff;padding:{w*0.07}px;display:flex;flex-direction:column;justify-content:space-between">
<img src="direkt-mark-white.svg" style="height:{w*0.12}px;align-self:flex-start">
<div style="font-size:{w*0.04}px;line-height:1.45;font-weight:520">hello@direktmarketing.co<br>direktmarketing.co</div></div>'''
    return f'<div class="shadow" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:10px;overflow:hidden;transform:rotate({rot}deg)">{inner}</div>'

def box(x, y, s=1.0):
    """A real 3D box (orthographic): front with logo, right side, top. (x, y) = centre."""
    W, H, D = 380*s, 290*s, 200*s
    def face(w, h, tf, inner, bg):
        return f'<div style="position:absolute;left:{-w/2}px;top:{-h/2}px;width:{w}px;height:{h}px;background:{bg};transform:{tf};backface-visibility:hidden;overflow:hidden">{inner}</div>'
    stripe = lambda c: f'<div style="position:absolute;left:0;right:0;bottom:{40*s}px;height:{18*s}px;background:{c}"></div>'
    front = face(W, H, f"translateZ({D/2}px)", f'<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><img src="direkt-logo.svg" style="width:66%;margin-top:-{20*s}px"></div>'+stripe(RED), "#FBFAFA")
    side = face(D, H, f"rotateY(90deg) translateZ({W/2}px)", stripe(RED2), "linear-gradient(90deg,#DEDAD9,#D2CDCC)")
    top = face(W, D, f"rotateX(90deg) translateZ({H/2}px)", f'<div style="position:absolute;left:0;right:0;top:50%;height:{14*s}px;margin-top:-{7*s}px;background:rgba(0,0,0,.06)"></div>', "linear-gradient(#F4F2F1,#ECE9E8)")
    shadow = f'<div style="position:absolute;left:{-W*0.75}px;top:{H*0.42}px;width:{W*1.5}px;height:{D*0.7}px;border-radius:50%;background:radial-gradient(closest-side,rgba(20,10,10,.28),rgba(20,10,10,0));filter:blur(6px)"></div>'
    return f'<div style="position:absolute;left:{x}px;top:{y}px">{shadow}<div style="position:absolute;transform-style:preserve-3d;transform:rotateX(-24deg) rotateY(-34deg)">{front}{side}{top}</div></div>'

def report(x, y, rot=0, w=520):
    kpis = [("Mesazhe të marra","184","+23%"),("Kosto për mesazh","1,42 €","−12%"),("Telefonata nga Google","61","+9%"),("Rezervime të matura","47","+15%")]
    cells = "".join(f'<div style="border-top:1px solid {LINE};padding:14px 0"><div class="muted" style="font-size:13px">{a}</div><div style="display:flex;align-items:baseline;gap:10px"><span style="font-size:34px;font-weight:820;font-stretch:118%;letter-spacing:-.03em">{b}</span><span style="font-size:13px;font-weight:650;color:#1E8A4C">{c}</span></div></div>' for a,b,c in kpis)
    bars = "".join(f'<div style="flex:1;background:{RED if i==5 else "#D9D3D3"};height:{h}%;border-radius:3px 3px 0 0"></div>' for i,h in enumerate([35,48,44,60,58,82]))
    return f'''<div class="shadow" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;background:#fff;border-radius:6px;padding:34px;transform:rotate({rot}deg)">
<div style="display:flex;justify-content:space-between;align-items:center"><img src="direkt-logo.svg" style="height:34px"><span class="chip">Shembull</span></div>
<div style="margin-top:22px;font-size:26px;font-weight:780;font-stretch:110%;letter-spacing:-.025em">Raporti mujor · Nëntor</div>
<div class="muted" style="font-size:14px;margin-top:4px">Numra ilustrues</div>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:24px;margin-top:16px">{cells}</div>
<div style="margin-top:14px;height:110px;display:flex;align-items:flex-end;gap:10px;border-bottom:1px solid {LINE}">{bars}</div>
<div style="margin-top:16px;font-size:14px;line-height:1.5"><b>Çfarë ndryshojmë:</b> buxheti kalon te dy videot më të mira.</div>
</div>'''

def flyer(x, y, rot=0, w=380):
    h = int(w*1.414)
    return f'''<div class="shadow" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:#fff;transform:rotate({rot}deg);overflow:hidden;display:flex;flex-direction:column">
<div style="height:58%;background:{RED};color:#fff;padding:{w*0.08}px;display:flex;flex-direction:column;justify-content:space-between">
<img src="direkt-logo-white.svg" style="width:58%">
<div class="disp" style="font-size:{w*0.115}px">Direkt te klienti juaj i radhës.</div></div>
<div style="padding:{w*0.08}px;display:flex;flex-direction:column;gap:{w*0.03}px;font-size:{w*0.042}px;line-height:1.35">
<b style="font-size:{w*0.05}px">Analizë falas e marketingut</b><span class="muted">Rrjete sociale, reklama, foto, video dhe website.</span>
<div class="btn" style="height:{w*0.11}px;font-size:{w*0.042}px;margin-top:{w*0.02}px">direktmarketing.co</div></div></div>'''

def laptop(x, y, w=1000, shot="site-shot.png"):
    h = int(w*0.625)
    return f'''<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px">
<div class="shadow" style="width:100%;height:{h}px;border-radius:18px;background:#141416;padding:{w*0.018}px {w*0.018}px {w*0.03}px">
<div style="width:100%;height:100%;border-radius:6px;overflow:hidden;background:#fff url({shot}) top center/cover no-repeat"></div></div>
<div style="margin:0 -{w*0.06}px;height:{w*0.028}px;border-radius:0 0 {w*0.03}px {w*0.03}px;background:linear-gradient(#D8D6D6,#BDB9B9)"></div></div>'''

def swatches(x, y):
    items = "".join(f'<div style="display:flex;flex-direction:column;gap:8px;font-size:13px;font-weight:600"><div class="shadow" style="width:110px;height:110px;border-radius:14px;background:{c}"></div>{c}</div>' for c in [RED, RED2, INK])
    return f'<div style="position:absolute;left:{x}px;top:{y}px;display:flex;gap:18px">{items}</div>'

SCENES = {
    # 4:5 feed and service visuals (1200x1500)
    "mock-social": (1200, 1500, "", phone(screen_post(), 420, 380, -4, 1.42)),
    "mock-carousel": (1200, 1500, "", phone(screen_carousel(), 420, 380, 3, 1.42)),
    "mock-ads": (1200, 1500, "", phone(screen_ad(), 420, 380, -3, 1.42)),
    "mock-seo": (1200, 1500, "", phone(screen_maps(), 420, 380, 2, 1.42)),
    "mock-content": (1200, 1500, "", phone(screen_editor(), 420, 380, -2, 1.42)),
    "mock-branding": (1200, 1500, "", card(False, 260, 360, -8, 520) + card(True, 420, 640, 6, 520) + swatches(330, 1110)),
    "mock-product": (1200, 1500, "", box(600, 700, 1.35) + card(True, 640, 1090, 8, 340)),
    "mock-report": (1200, 1500, "", report(330, 240, -3, 560)),
    "mock-flyer": (1200, 1500, "", flyer(250, 300, -6, 380) + flyer(600, 380, 5, 380)),
    "mock-web": (1200, 1500, "", laptop(100, 420, 1000) + phone(screen_post(), 830, 560, 0, 0.62)),
    # 16:9 hero segments (1920x1080), objects kept in the upper middle
    "hero-box": (1920, 1080, "hero", box(960, 330, 1.15) + card(False, 1230, 300, 12, 330) + card(True, 400, 330, -10, 330)),
    "hero-phones": (1920, 1080, "hero", phone(screen_ad(), 560, 90, -6, 0.8) + phone(screen_post(), 790, 40, 0, 0.88) + phone(screen_carousel(), 1020, 90, 6, 0.8)),
}

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME)
        for name, (w, h, cls, body) in SCENES.items():
            html = HERE / f"{name}.html"
            html.write_text(f"<!doctype html><html><head><meta charset='utf-8'>{BASE}</head><body><div class='scene {cls}'><div class='floor'></div>{body}</div></body></html>")
            pg = await b.new_page(viewport={"width": w, "height": h}, device_scale_factor=1.5 if w > 1500 else 1.34)
            await pg.goto(html.as_uri())
            await pg.evaluate("document.fonts.ready")
            await pg.wait_for_timeout(200)
            png = HERE / f"{name}.png"
            await pg.screenshot(path=str(png))
            await pg.close()
            im = Image.open(png).convert("RGB")
            target_w = 1920 if w > 1500 else 1200
            im = im.resize((target_w, int(im.height * target_w / im.width)), Image.LANCZOS)
            im.save(OUT / f"{name}.webp", "WEBP", quality=82, method=6)
            print(name, im.size, (OUT / f"{name}.webp").stat().st_size // 1024, "KB")
        await b.close()

asyncio.run(main())
