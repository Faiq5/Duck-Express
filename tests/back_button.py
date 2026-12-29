"""Checks the Back button at awkward moments and the one-carriage-per-level train."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent/"public"; problems=[]; errors=[]
def check(c,w):
    if not c: problems.append(w)
CARS="[...document.querySelectorAll('#rule .mytrain g[data-level]')].map(g=>({level:+g.dataset.level,x:g.getBoundingClientRect().x,fill:g.querySelector('rect').getAttribute('fill'),text:g.textContent}))"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get("CHROME"))
    def new(w=390,h=844,save=None):
        ctx=b.new_context(viewport={"width":w,"height":h}); pg=ctx.new_page()
        pg.on("pageerror",lambda e:errors.append(str(e)))
        if save: ctx.add_init_script(f"localStorage.setItem('verbtrain-s1','{save}')")
        pg.goto((root/"index.html").as_uri()); pg.click("#skip",force=True); pg.click("#play")
        return pg
    def right(pg,level,i,wrong=False):
        q=pg.evaluate(f"SETS[{level}][{i}]"); good=q[1] if q[2] else q[1]+'s'; bad=q[1]+'s' if q[2] else q[1]
        pg.click(f"#v-{bad if wrong else good}",force=True)
    def back_and_verify(pg,what):
        pg.click("#stop",force=True); pg.wait_for_timeout(6000)
        check(pg.inner_text("#rule h2")=="Choose your train",what+": not on the level choice")
        check(pg.locator("#controls button").count()==0,what+f": stray buttons {pg.inner_text('#controls')!r}")
        check(pg.locator("div.ghost, i.ghost, span.ghost, .hintfly").count()==0,what+": leftovers on screen")
        check(pg.locator("#todo").is_hidden(),what+": instruction left over")
        check(pg.locator("#machine").is_hidden() and pg.locator("#train").is_hidden(),what+": practice still showing")
    pg=new()
    check(pg.evaluate(CARS)==[],"new player has carriages")
    check("Finish Easy to add a pink carriage." in pg.inner_text("#rule"),"first note")
    # leave at awkward moments: hint flying, S flying, carriage dropping, passengers flying, wrong answer, mystery
    for what,level,i,wrong,delay in [("hint flying",0,0,False,None),("S flying",0,0,False,300),("carriage dropping",0,0,False,1000),
                                      ("passengers flying",0,0,False,1700),("after wrong answer",1,0,True,500),("clue flying",1,0,True,1200),("hard wrong",2,0,True,400)]:
        pg.click(f"#lvl{level}"); pg.wait_for_timeout(700)
        if delay is not None:
            right(pg,level,i,wrong); pg.wait_for_timeout(delay)
        back_and_verify(pg,what)
    # mystery sentence, wrong guess, leave straight away
    pg.click("#lvl1"); pg.wait_for_timeout(500)
    m=pg.evaluate("SETS[1].findIndex(q=>q.length>5)")
    for i in range(m):
        right(pg,1,i); pg.wait_for_selector("#next",timeout=15000); pg.click("#next",force=True); pg.wait_for_timeout(200)
    right(pg,1,m,True); pg.wait_for_timeout(300); back_and_verify(pg,"mystery wrong guess")
    # the game still works after leaving
    pg.click("#lvl0"); pg.wait_for_timeout(500)
    check(pg.locator("#train .car").count()==0,"level did not restart empty")
    right(pg,0,0); pg.wait_for_selector("#next",timeout=15000)
    check(pg.locator("#train .car").count()==1,"no carriage after restarting")
    pg.screenshot(path="/tmp/duck-express-shots/back-practice.png")
    pg.click("#stop",force=True); pg.wait_for_timeout(300)
    # one carriage per level, in the order finished
    def finish(pg,level):
        pg.click(f"#lvl{level}"); pg.wait_for_timeout(300)
        for i in range(8):
            right(pg,level,i); pg.wait_for_selector("#next",timeout=15000); pg.click("#next",force=True); pg.wait_for_timeout(150)
        pg.wait_for_timeout(2200)
    def choose(pg): pg.click("#choose",force=True); pg.wait_for_timeout(300)
    pg=new()
    for n,level in enumerate([0,1]):
        finish(pg,level); cars=pg.evaluate(CARS)
        check([c['level'] for c in cars]==[0,1][:n+1],f"cars after level {level}: {cars}")
        check(pg.locator("#rule .car1").count()==1,"new carriage not animated")
        pg.screenshot(path=f"/tmp/duck-express-shots/own{n}.png",full_page=True)
        if n==0:
            pg.click("#back"); pg.wait_for_timeout(300)
            check(pg.inner_text("#rule h2")=="Choose your train","back arrow on results does not go to the level choice")
        else: choose(pg)
    check(cars[0]['x']>cars[1]['x'],"newer carriage is not at the back")
    check([c['fill'] for c in cars]==['#ff4d8d','#2563eb'],f"colours {cars}")
    finish(pg,0); check(len(pg.evaluate(CARS))==2 and pg.locator("#rule .car1").count()==0,"replaying a level added a carriage")
    check("Finish Hard to add a red carriage." in pg.inner_text("#rule"),"next note")
    choose(pg); finish(pg,2); cars=pg.evaluate(CARS)
    check([c['level'] for c in cars]==[0,1,2],f"all three {cars}")
    check("all three carriages" in pg.inner_text("#rule"),"full note")
    pg.screenshot(path="/tmp/duck-express-shots/own2.png",full_page=True)
    # hard finished first goes right behind the engine
    pg=new(360,700); finish(pg,2); choose(pg); finish(pg,0); cars=pg.evaluate(CARS)
    check([c['level'] for c in cars]==[2,0] and cars[0]['x']>cars[1]['x'],f"order of finishing {cars}")
    # someone who played the earlier version keeps their carriages
    pg=new(360,700,'{"stamps":[1,0,1],"car":1}'); cars=pg.evaluate(CARS)
    check([c['level'] for c in cars]==[0,2],f"old save {cars}")
    pg.click("#lvl1"); pg.wait_for_timeout(1500); pg.screenshot(path="/tmp/duck-express-shots/back-small.png")
    check(not pg.evaluate("document.documentElement.scrollWidth>innerWidth"),"sideways scroll")
    b.close()
print("errors:",errors); print("problems:",problems)
