"""Checks the sounds: which tune plays where, the clicks and result sounds, the speaker button, the listening page."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent/"public"; shots=Path("/tmp/duck-express-shots"); problems=[]; errors=[]
def check(c,w):
    if not c: problems.append(w)
def playing(pg): pg.wait_for_timeout(150); return pg.evaluate("Music.playing()")
def heard(pg): h=pg.evaluate("Music.heard.splice(0)"); return h
def apart(pg,where):
    boxes=pg.evaluate("""[...document.querySelectorAll('.top>*,#levels>*')].filter(e=>e.getClientRects().length)
        .map(e=>{const r=e.getBoundingClientRect();return {id:e.id||e.className,x:r.x,y:r.y,r:r.right,b:r.bottom}})""")
    for i,a in enumerate(boxes):
        for c in boxes[i+1:]:
            check(a['r']<=c['x']+.5 or c['r']<=a['x']+.5 or a['b']<=c['y']+.5 or c['b']<=a['y']+.5,f"{where}: {a['id']} overlaps {c['id']}")
    check(not pg.evaluate("document.documentElement.scrollWidth>innerWidth"),f"{where}: sideways scroll")
OPEN="""localStorage.setItem('verbtrain-s1',JSON.stringify({open:1,exam:{best:[5,5,5],used:[]}}))"""
def new(b,w=360,h=640):
    pg=b.new_context(viewport={"width":w,"height":h},reduced_motion="reduce").new_page()
    pg.on("pageerror",lambda e:errors.append(str(e))); pg.goto((root/"index.html").as_uri()); return pg
def answer(pg,right):
    q=pg.evaluate("state.set[state.i]"); good=q[1] if q[2] else q[1]+'s'; bad=q[1]+'s' if q[2] else q[1]
    pg.click(f"#v-{good if right else bad}",force=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get("CHROME"))
    for w in (360,320):
        pg=new(b,w); at=f"{w} wide"
        check(not playing(pg),at+": sound before any tap")
        pg.click("#skip",force=True); check(playing(pg)=="home",at+": no first-page tune")
        apart(pg,at+" first page")
        pg.click("#sound"); check(not playing(pg),at+": did not turn off")
        check(pg.get_attribute("#sound","aria-pressed")=="false",at+": button still says on")
        heard(pg); pg.click("#st0"); check(heard(pg)==[],at+": clicks while off")
        pg.reload(); pg.click("#skip",force=True); check(not playing(pg),at+": 'off' was forgotten")
        pg.click("#sound"); check(playing(pg)=="home",at+": did not turn on again")
        heard(pg); pg.click("#teach"); check(heard(pg)==["click"],at+": no click"); check(playing(pg)=="play",at+": lesson tune")
        apart(pg,at+" lesson"); pg.screenshot(path=str(shots/f"music-lesson-{w}.png"))
        pg.click("#skiptut"); pg.wait_for_timeout(200); apart(pg,at+" levels")
        pg.click("#lvl0"); pg.wait_for_timeout(300); check(playing(pg)=="play",at+": practice tune"); apart(pg,at+" practice")
        if w==360:
            # a whole set, all right: an answer sound each time and the success sound at the end
            heard(pg)
            for i in range(8):
                answer(pg,True); pg.wait_for_selector("#controls button.main",timeout=15000); pg.click("#controls button.main",force=True); pg.wait_for_timeout(100)
            h=heard(pg); check(h.count("right")==8 and h[-1]=="win" and "wrong" not in h,f"sounds in a good set: {h}")
            # a set with mistakes: wrong sounds and the try-again sound
            pg.click("#again",force=True); pg.wait_for_timeout(300); heard(pg)
            for i in range(8):
                if i<5:
                    answer(pg,False); pg.wait_for_selector(f"#controls button.word",timeout=15000); pg.wait_for_timeout(1300)
                answer(pg,True); pg.wait_for_selector("#controls button.main",timeout=15000); pg.click("#controls button.main",force=True); pg.wait_for_timeout(100)
            h=heard(pg); check(h.count("wrong")==5 and h[-1]=="lose",f"sounds in a poor set: {h}")
            pg.click("#choose",force=True); pg.click("#back")
        else:
            pg.click("#stop",force=True); pg.click("#back")
        # the unlock test and Exam practice papers are silent, and the result sound comes after them
        check(playing(pg)=="home",at+": back on the first page")
        pg.click("#exam"); check(not playing(pg) and pg.locator("#sound").is_hidden(),at+": the unlock test is not silent")
        heard(pg)
        for i in range(5):
            pg.click("#controls button.word >> nth=0",force=True); pg.click("#next",force=True)
        h=heard(pg); check(len(h)==1 and h[0] in ("win","lose"),f"{at}: sounds in the unlock test {h}")
        pg.evaluate(OPEN); pg.reload(); pg.click("#skip",force=True); pg.click("#exam")
        check(playing(pg)=="play",at+": list of exam levels")
        pg.click("#ex3"); check(not playing(pg) and pg.locator("#sound").is_hidden(),at+": the paper is not silent")
        apart(pg,at+" paper"); pg.click("#q9"); heard(pg); pg.click("#finish"); pg.click("#finish")
        check(heard(pg)==["lose"],at+": empty paper should give only the try-again sound")
        check(playing(pg)=="play",at+": tune did not come back")
        pg.context.close()
    # the listening page, and the game using what was chosen there
    pg=new(b); pg.goto((root/"sounds.html").as_uri())
    for code in ["A1","A2","A3","B1","B2","B3","C1","C2","C3","D1","D2","D3","E1","E2","E3"]: pg.click("#l"+code); pg.wait_for_timeout(120)
    for code in ["A2","B3","C2","D3","E1"]: pg.click("#u"+code)
    check(pg.inner_text("#codes")=="A2 · B3 · C2 · D3 · E1","codes "+pg.inner_text("#codes"))
    check(not pg.evaluate("document.documentElement.scrollWidth>innerWidth"),"listening page scrolls sideways")
    pg.screenshot(path=str(shots/"sounds-page.png"))
    pg.click("a.go"); pg.wait_for_load_state()
    check(pg.evaluate("JSON.stringify(Music.picks)")=='{"home":1,"play":2,"click":1,"win":2,"lose":0}',"the game did not take the choices")
    # every sound is audible and never distorts
    levels=pg.evaluate("""async()=>{const S=SOUNDS,out={};
        const run=async(name,secs,fill)=>{const ctx=new OfflineAudioContext(1,Math.ceil(secs*32000),32000),bus=S.bus(ctx,1.1);fill(ctx,bus);
            const d=(await ctx.startRendering()).getChannelData(0);let peak=0;for(const v of d)peak=Math.max(peak,Math.abs(v));out[name]=+peak.toFixed(2)};
        for(const k of ['HOME','PLAY'])for(const t of S[k])await run(t.name,t.steps*30/t.bpm+3,(c,o)=>{for(let i=0;i<t.steps;i++)t.at(c,o,i,.05+i*30/t.bpm)});
        for(const e of [...S.CLICK,S.RIGHT,S.WRONG,...S.WIN,...S.LOSE])await run(e.name,3,(c,o)=>e.at(c,o,.05));
        return out}""")
    print(levels)
    for name,peak in levels.items(): check(.03<peak<.95,f"{name}: peak {peak}")
    b.close()
print("errors:",errors); print("problems:",problems)
