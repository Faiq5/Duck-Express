"""Checks the background music: when it plays, the on/off button, and that the tune is soft and clean."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent/"public"; shots=Path("/tmp/duck-express-shots"); problems=[]; errors=[]
def check(c,w):
    if not c: problems.append(w)
def playing(pg): pg.wait_for_timeout(150); return pg.evaluate("Music.playing()")
def apart(pg,where):
    boxes=pg.evaluate("""[...document.querySelectorAll('.top>*,#levels>*')].filter(e=>e.getClientRects().length&&e.id!=='levels')
        .map(e=>{const r=e.getBoundingClientRect();return {id:e.id||e.className,x:r.x,y:r.y,r:r.right,b:r.bottom}})""")
    for i,a in enumerate(boxes):
        for c in boxes[i+1:]:
            check(a['r']<=c['x']+.5 or c['r']<=a['x']+.5 or a['b']<=c['y']+.5 or c['b']<=a['y']+.5,f"{where}: {a['id']} overlaps {c['id']}")
    check(not pg.evaluate("document.documentElement.scrollWidth>innerWidth"),f"{where}: sideways scroll")
OPEN="""localStorage.setItem('verbtrain-s1',JSON.stringify({open:1,exam:{best:[5,5,5],used:[]}}))"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get("CHROME"))
    for w,h in ((360,640),(320,640),(1280,800)):
        ctx=b.new_context(viewport={"width":w,"height":h}); pg=ctx.new_page(); at=f"{w} wide"
        pg.on("pageerror",lambda e:errors.append(str(e)))
        pg.goto((root/"index.html").as_uri())
        check(not playing(pg),at+": music before any tap")
        pg.click("#skip",force=True); check(playing(pg),at+": no music after the first tap")
        check(pg.locator("#sound").is_visible() and pg.get_attribute("#sound","aria-pressed")=="true",at+": button on the first page")
        apart(pg,at+" first page"); pg.screenshot(path=str(shots/f"music-first-{w}.png"))
        pg.click("#sound"); check(not playing(pg),at+": did not turn off")
        check(pg.get_attribute("#sound","aria-pressed")=="false",at+": button still says on")
        pg.reload(); pg.click("#skip",force=True); check(not playing(pg),at+": 'off' was forgotten")
        pg.click("#sound"); check(playing(pg),at+": did not turn on again")
        pg.click("#teach"); check(pg.locator(".top #sound").is_visible() and playing(pg),at+": lesson")
        apart(pg,at+" lesson"); pg.screenshot(path=str(shots/f"music-lesson-{w}.png"))
        pg.click("#skiptut"); pg.wait_for_timeout(300); apart(pg,at+" levels")
        pg.click("#lvl0"); pg.wait_for_timeout(600)
        check(pg.locator("#levels #sound").is_visible() and playing(pg),at+": practice")
        apart(pg,at+" practice"); pg.screenshot(path=str(shots/f"music-practice-{w}.png"))
        # the unlock test and Exam practice are quiet
        pg.click("#stop",force=True); pg.click("#back"); pg.click("#exam")
        check(not playing(pg) and pg.locator("#sound").is_hidden(),at+": the unlock test is not quiet")
        pg.click("#stop",force=True); check(playing(pg),at+": music did not come back")
        pg.evaluate(OPEN); pg.reload(); pg.click("#skip",force=True); pg.click("#exam")
        check(playing(pg),at+": list of exam levels")
        pg.click("#ex3"); check(not playing(pg) and pg.locator("#sound").is_hidden(),at+": the paper is not quiet")
        apart(pg,at+" paper")
        pg.click("#stop",force=True); pg.click("#stop",force=True); check(playing(pg),at+": music did not come back after the paper")
        ctx.close()
    pg=b.new_page(); pg.on("pageerror",lambda e:errors.append(str(e))); pg.goto((root/"index.html").as_uri())
    peak,loud,secs=pg.evaluate("""async()=>{const half=Music.BEAT/2,secs=Music.STEPS*half+1.5,ctx=new OfflineAudioContext(1,Math.ceil(secs*32000),32000),out=Music.bus(ctx);
        for(let i=0;i<Music.STEPS;i++)Music.note(ctx,out,i,.05+i*half);
        const d=(await ctx.startRendering()).getChannelData(0);let peak=0,sum=0;for(const v of d){peak=Math.max(peak,Math.abs(v));sum+=v*v}
        const whole=new Int16Array(d.length);d.forEach((v,i)=>whole[i]=Math.max(-1,Math.min(1,v))*32767);
        window.sample=whole;return [peak,Math.sqrt(sum/d.length),secs]}""")
    print(f"peak {peak:.2f}, average {loud:.3f}, {secs:.0f} seconds")
    check(.05<peak<.9 and loud>.01,"the tune is silent or distorted")
    if os.environ.get("SAMPLE"):
        import base64,wave
        data=base64.b64decode(pg.evaluate("()=>{const u=new Uint8Array(sample.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)}"))
        with wave.open(os.environ["SAMPLE"],"wb") as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(32000); f.writeframes(data)
    b.close()
print("errors:",errors); print("problems:",problems)
