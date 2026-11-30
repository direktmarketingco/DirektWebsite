"""Render looping brand animations (HTML + CSS keyframes) to MP4, frame by frame."""
import asyncio, pathlib, subprocess, sys, shutil
from playwright.async_api import async_playwright
sys.argv = sys.argv[:1]
import build as B

HERE = pathlib.Path(__file__).parent
OUT = HERE / "anim"; OUT.mkdir(exist_ok=True)  # copy the .mp4/.jpg results to public/videos
FPS, SECONDS = 30, 8

ANIM_CSS = """
<style>
@keyframes floatA { 0%,100% { transform: translateY(0) rotate(-6deg) scale(.74) } 50% { transform: translateY(-18px) rotate(-4.5deg) scale(.74) } }
@keyframes floatB { 0%,100% { transform: translateY(-10px) rotate(0deg) scale(.8) } 50% { transform: translateY(10px) rotate(1deg) scale(.8) } }
@keyframes floatC { 0%,100% { transform: translateY(-6px) rotate(6deg) scale(.74) } 50% { transform: translateY(14px) rotate(4.5deg) scale(.74) } }
@keyframes spin { 0%,100% { transform: rotateX(-24deg) rotateY(-40deg) } 50% { transform: rotateX(-20deg) rotateY(-24deg) } }
@keyframes cardL { 0%,100% { transform: translate(0,0) rotate(-10deg) } 50% { transform: translate(-26px,-18px) rotate(-6deg) } }
@keyframes cardR { 0%,100% { transform: translate(0,0) rotate(12deg) } 50% { transform: translate(24px,16px) rotate(8deg) } }
@keyframes sweep { 0% { transform: translateX(-140%) skewX(-20deg) } 60%,100% { transform: translateX(260%) skewX(-20deg) } }
@keyframes beam { 0%,100% { transform: rotate(-14deg); opacity:.55 } 50% { transform: rotate(10deg); opacity:.85 } }
.a-float-a { animation: floatA 8s ease-in-out infinite }
.a-float-b { animation: floatB 8s ease-in-out infinite }
.a-float-c { animation: floatC 8s ease-in-out infinite }
.a-spin { animation: spin 8s ease-in-out infinite }
.a-card-l { animation: cardL 8s ease-in-out infinite }
.a-card-r { animation: cardR 8s ease-in-out infinite }
.sweep { position:absolute; inset:0; overflow:hidden; pointer-events:none }
.sweep::after { content:""; position:absolute; top:-10%; bottom:-10%; width:30%; background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent); animation: sweep 8s ease-in-out infinite }
</style>
"""

def phone_anim(inner, x, y, cls):
    return f'<div class="phone shadow {cls}" style="left:{x}px;top:{y}px;transform-origin:center"><div class="island"></div><div class="screen"><div class="status"><span>9:41</span><i></i></div>{inner}</div></div>'

def box3d(x, y, s, dark=False):
    W, H, D = 380*s, 290*s, 200*s
    R, R2 = B.RED, B.RED2
    def face(w, h, tf, inner, bg):
        return f'<div style="position:absolute;left:{-w/2}px;top:{-h/2}px;width:{w}px;height:{h}px;background:{bg};transform:{tf};backface-visibility:hidden;overflow:hidden">{inner}</div>'
    stripe = lambda c: f'<div style="position:absolute;left:0;right:0;bottom:{40*s}px;height:{18*s}px;background:{c}"></div>'
    front = face(W, H, f"translateZ({D/2}px)", f'<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><img src="direkt-logo.svg" style="width:66%;margin-top:-{20*s}px"></div>'+stripe(R)+'<div class="sweep"></div>', "#FBFAFA")
    side = face(D, H, f"rotateY(90deg) translateZ({W/2}px)", stripe(R2), "linear-gradient(90deg,#DEDAD9,#D2CDCC)")
    back = face(D, H, f"rotateY(-90deg) translateZ({W/2}px)", stripe(R2), "linear-gradient(90deg,#D2CDCC,#DEDAD9)")
    top = face(W, D, f"rotateX(90deg) translateZ({H/2}px)", f'<div style="position:absolute;left:0;right:0;top:50%;height:{14*s}px;margin-top:-{7*s}px;background:rgba(0,0,0,.06)"></div>', "linear-gradient(#F4F2F1,#ECE9E8)")
    sh = "rgba(0,0,0,.6)" if dark else "rgba(20,10,10,.28)"
    shadow = f'<div style="position:absolute;left:{-W*0.75}px;top:{H*0.42}px;width:{W*1.5}px;height:{D*0.7}px;border-radius:50%;background:radial-gradient(closest-side,{sh},rgba(0,0,0,0));filter:blur(6px)"></div>'
    return f'<div style="position:absolute;left:{x}px;top:{y}px">{shadow}<div class="a-spin" style="position:absolute;transform-style:preserve-3d">{front}{side}{back}{top}</div></div>'

def card_anim(front, x, y, w, cls):
    c = B.card(front, 0, 0, 0, w).replace("position:absolute;left:0px;top:0px;", "position:relative;").replace("transform:rotate(0deg)", "")
    return f'<div class="{cls}" style="position:absolute;left:{x}px;top:{y}px">{c}</div>'

SCENES = {
    "hero-phones": ("hero", "",
        phone_anim(B.screen_ad(), 560, 175, "a-float-a") + phone_anim(B.screen_post(), 780, 120, "a-float-b") + phone_anim(B.screen_carousel(), 1000, 175, "a-float-c")),
    "hero-box": ("hero", "",
        box3d(960, 360, 1.1) + card_anim(False, 1220, 290, 330, "a-card-r") + card_anim(True, 380, 330, 330, "a-card-l")),
    "studio": ("", "background:radial-gradient(60% 70% at 50% 40%,#2a2424 0%,#0b0a0a 70%,#050505 100%)",
        '<div style="position:absolute;left:50%;top:-200px;width:900px;height:1100px;margin-left:-450px;transform-origin:50% 0;background:conic-gradient(from 160deg at 50% 0,transparent 0deg,rgba(255,240,220,.16) 14deg,rgba(255,240,220,.05) 26deg,transparent 40deg);" class="beam"></div>'
        + '<style>.beam{animation:beam 8s ease-in-out infinite}</style>'
        + box3d(1180, 520, 1.25, dark=True) + card_anim(False, 1450, 440, 300, "a-card-r")
        + '<div style="position:absolute;left:0;right:0;bottom:0;height:35%;background:linear-gradient(transparent,rgba(0,0,0,.6))"></div>'),
}

async def render(name, cls, style, body):
    frames = OUT / name; shutil.rmtree(frames, ignore_errors=True); frames.mkdir()
    html = HERE / f"anim-{name}.html"
    html.write_text(f"<!doctype html><html><head><meta charset='utf-8'>{B.BASE}{ANIM_CSS}</head><body><div class='scene {cls}' style='{style}'><div class='floor'></div>{body}</div></body></html>")
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=B.CHROME)
        pg = await b.new_page(viewport={"width": 1920, "height": 1080})
        await pg.goto(html.as_uri()); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
        for i in range(FPS * SECONDS):
            t = i * 1000 / FPS
            await pg.evaluate(f"document.getAnimations().forEach(a => {{ a.pause(); a.currentTime = {t}; }})")
            await pg.screenshot(path=str(frames / f"f{i:04d}.png"))
        await b.close()
    mp4 = OUT / f"{name}.mp4"
    subprocess.run(["ffmpeg","-v","error","-y","-framerate",str(FPS),"-i",str(frames/"f%04d.png"),"-an","-c:v","libx264","-preset","veryfast","-crf","26","-pix_fmt","yuv420p","-movflags","+faststart",str(mp4)],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-i",str(frames/"f0000.png"),"-q:v","5",str(OUT/f"{name}.jpg")],check=True)
    print(name, mp4.stat().st_size//1024, "KB")

async def main():
    for name,(cls,style,body) in SCENES.items():
        await render(name, cls, style, body)
asyncio.run(main())
