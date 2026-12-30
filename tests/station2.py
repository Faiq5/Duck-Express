"""Station 2 (has / have): locking, the skip test, the lesson, all three levels and a small phone."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent / "public"
shots = Path("/tmp/duck-express-shots")
shots.mkdir(exist_ok=True)
errors, problems = [], []
COLOURS = ["rgb(255, 77, 141)", "rgb(37, 99, 235)", "rgb(226, 59, 63)"]


def check(cond, what):
    if not cond:
        problems.append(what)


def take(pg, right_count):
    """answers the 5 questions of the skip test, the first right_count of them correctly"""
    for i in range(5):
        q = pg.evaluate("state.list[state.i]")
        right = q[1] if q[2] else q[1] + "s"
        wrong = q[1] + "s" if q[2] else q[1]
        pg.click(f"#v-{right if i < right_count else wrong}")
        pg.click("#next", force=True)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROME"))

    def new(width=390, height=844, save=None, **kw):
        ctx = browser.new_context(viewport={"width": width, "height": height}, **kw)
        if save:
            ctx.add_init_script(f"if(!localStorage.getItem('verbtrain-s1'))localStorage.setItem('verbtrain-s1','{save}')")
        pg = ctx.new_page()
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.goto((root / "index.html").as_uri())
        pg.click("#skip", force=True)
        return pg

    # a new student: Station 2 is locked
    page = new()
    check("locked" in page.inner_text("#st1").lower(), "Station 2 not marked locked")
    page.click("#st1")
    check(page.locator("#teach, #play").count() == 0 and page.locator("#skiptest").count() == 1, "locked station buttons")
    check("Finish any level of play / plays" in page.inner_text("#rule"), "no way to open explained")
    page.screenshot(path=shots / "s2-locked.png")

    # 3 of 5 is not enough, 4 of 5 opens Station 2 but not Exam practice
    page.click("#skiptest")
    check("Skip test · 1 of 5" in page.inner_text("#chip"), "skip test did not start")
    take(page, 3)
    check("You need 4" in page.inner_text("#rule"), "3 of 5 passed")
    check(page.locator("#toTeach").count() == 1, "no way back to Station 1 lesson")
    page.click("#retry", force=True)
    check("Skip test" in page.inner_text("#chip"), "retry is not the skip test")
    take(page, 4)
    check("has / have is open" in page.inner_text("#rule"), "4 of 5 did not open Station 2")
    page.screenshot(path=shots / "s2-skip-pass.png", full_page=True)
    page.click("#done", force=True)
    check(page.locator("#teach").count() == 1 and "locked" not in page.inner_text("#st1").lower(), "Station 2 still locked")
    check("Locked" in page.inner_text("#exam"), "4 of 5 opened Exam practice")
    page.screenshot(path=shots / "s2-start.png")
    page.reload()
    page.click("#skip", force=True)
    check(page.locator("#st1[aria-pressed=true]").count() == 1 and page.locator("#teach").count() == 1, "station not remembered")

    # all 5 in the skip test opens Exam practice too
    other = new()
    other.click("#st1")
    other.click("#skiptest")
    take(other, 5)
    check("Exam practice is open too" in other.inner_text("#rule"), "5 of 5 message")
    other.click("#done", force=True)
    check("Open for you" in other.inner_text("#exam"), "5 of 5 did not open Exam practice")

    # finishing Station 1 Easy opens Station 2
    other = new()
    other.click("#play")
    other.click("#lvl0")
    for i in range(8):
        q = other.evaluate(f"state.set[{i}]")
        other.click(f"#v-{q[1] if q[2] else q[1] + 's'}", force=True)
        other.wait_for_selector("#next", timeout=15000)
        other.click("#next", force=True)
        other.wait_for_timeout(150)
    check("A new station is open: has / have" in other.inner_text("#say"), "no new-station message")
    other.screenshot(path=shots / "s2-opened.png", full_page=True)
    other.click("#newstation", force=True)
    other.wait_for_timeout(500)
    check(other.inner_text("#title").lower() == "watch the verb", "did not go to the Station 2 lesson")

    # the lesson: watch
    page.click("#teach")
    page.wait_for_timeout(600)
    shown = lambda: page.locator("#controls button").all_inner_texts()
    line = lambda: " ".join(page.inner_text("#screen").split())
    check(shown() == ["Add a boy"] and line() == "The boy has a ball.", f"first step: {shown()} {line()}")
    page.screenshot(path=shots / "s2-watch1.png")
    for sel, want, button in [("#add", "The boys have a ball.", "Take one out"), ("#take", "The boy has a ball.", "I"),
                              ("#who-I", "I have a ball.", "You"), ("#who-You", "You have a ball.", "Find the rule")]:
        page.click(sel, force=True)
        page.wait_for_timeout(2000)
        got = line().replace("boy s", "boys")
        check(got == want and shown() == [button], f"after {sel}: {got} {shown()}")
        page.screenshot(path=shots / f"s2-watch-{sel[1:]}.png")

    # find the rule, with one wrong tap
    page.click("#toRule", force=True)
    page.wait_for_timeout(300)
    check(shown() == ["has", "have"], f"rule choices: {shown()}")
    page.screenshot(path=shots / "s2-ask1.png")
    page.click("#v-have", force=True)
    page.wait_for_timeout(2200)
    check("only one boy" in page.inner_text("#msg"), "no message after a wrong tap")
    page.click("#v-has", force=True)
    page.wait_for_timeout(2600)
    page.click("#v-have", force=True)
    page.wait_for_timeout(2600)
    check(line() == "I a ball.", f"third question: {line()}")
    page.screenshot(path=shots / "s2-ask3.png")
    page.click("#v-has", force=True)
    page.wait_for_timeout(1000)
    check("special" in page.inner_text("#bubble"), "no I hint")
    page.wait_for_timeout(1200)
    page.click("#v-have", force=True)
    page.wait_for_timeout(2600)
    check("You found the rule" in page.inner_text("#rule"), "rule card missing")
    page.screenshot(path=shots / "s2-rule.png", full_page=True)
    page.click("#toTurn", force=True)
    page.wait_for_timeout(400)
    check("has / have: tap Easy" in page.inner_text("#rule"), "level choice does not name the station")
    page.screenshot(path=shots / "s2-choose.png", full_page=True)

    # the three levels
    for level, name in enumerate(["easy", "medium", "hard"]):
        if level:
            page.click("#choose", force=True)
        page.click(f"#lvl{level}")
        slip = page.evaluate("state.set.findIndex((q, i) => i > 0 && q.length === 5)")
        check(page.evaluate("state.set.every(q => q[1] === 'have')"), "not Station 2 sentences")
        for i in range(8):
            q = page.evaluate(f"state.set[{i}]")
            many, mystery = q[2], len(q) > 5
            right, wrong = ("have", "has") if many else ("has", "have")
            page.wait_for_timeout(2600 if level == 0 else 900)
            page.screenshot(path=shots / f"s2-{name}{i + 1}.png")
            if i == slip:
                page.click(f"#v-{wrong}")
                page.wait_for_timeout(3600)
                msg = page.inner_text("#box")
                want = [[q[4]], ["How many have it?", "is special"], ["Try again"]][level]
                check(any(w in msg for w in want), f"{name} wrong message: {msg}")
                page.screenshot(path=shots / f"s2-{name}-wrong.png")
            page.click(f"#v-{wrong if mystery else right}")
            if i == 3:
                page.wait_for_timeout(350)
                page.screenshot(path=shots / f"s2-{name}-flying.png")
            page.wait_for_selector("#next", timeout=20000)
            page.wait_for_timeout(300)
            check(page.inner_text("#bl").strip() == right, f"{name}{i + 1}: blank shows {page.inner_text('#bl')}")
            colour = page.evaluate("[...document.querySelectorAll('#train .seats')].map(e=>getComputedStyle(e).backgroundColor)")
            check(len(colour) == i + 1 and set(colour) == {COLOURS[level]}, f"{name}{i + 1} carriages {colour}")
            check(page.locator("#train .car").nth(i).locator(".seats svg").count() >= 1, f"{name}{i + 1}: carriage empty")
            check(page.locator("div.ghost, span.ghost").count() == 0, f"{name}{i + 1}: ghost left behind")
            if i == 4:
                page.screenshot(path=shots / f"s2-{name}-answered.png")
            page.click("#next", force=True)
            page.wait_for_timeout(200)
        page.wait_for_timeout(1800)
        page.screenshot(path=shots / f"s2-{name}-results.png", full_page=True)
        check(page.inner_text("#rule h2") == "7 of 8 right first time", f"{name}: {page.inner_text('#rule h2')}")
        cars = page.evaluate("[...document.querySelectorAll('#rule .mytrain g[data-level]')].map(g=>[+g.dataset.station,+g.dataset.level,g.textContent])")
        check(cars == [[1, k, "has" + ["Easy", "Medium", "Hard"][k]] for k in range(level + 1)], f"{name} my train {cars}")
        check("My ticket: has / have" in page.inner_text("#rule"), "ticket not for Station 2")

    # Station 1 keeps its own stamps and takes the next places on the train
    page.click("#choose", force=True)
    page.click("#back")
    page.click("#st0")
    page.click("#play")
    check(page.locator(".stamp.on").count() == 0, "Station 2 stamps show on Station 1")
    check(page.locator(".mytrain g[data-level]").count() == 3, "carriages lost on changing station")
    page.click("#lvl0")
    check(page.evaluate("state.set.every(q => q[1] !== 'have')"), "Station 1 shows Station 2 sentences")

    # a student from before this change: finished levels keep their place and Station 2 is open
    old = new(save='{"stamps":[1,0,1],"cars":[0,2],"used":[[1,2,3],[],[]]}')
    old.click("#st1")
    check(old.locator("#teach").count() == 1, "old progress does not open Station 2")
    old.click("#play")
    check(old.locator(".mytrain g[data-station='0']").count() == 2 and old.locator(".stamp.on").count() == 0, "old progress")

    # small phone: what a student needs is on the screen, nothing scrolls sideways
    small = new(360, 700, save='{"stamps":[1,0,0]}')
    on_screen = lambda sel: small.evaluate("s => document.querySelector(s).getBoundingClientRect().bottom <= innerHeight + 4", sel)
    sideways = lambda: small.evaluate("document.documentElement.scrollWidth > innerWidth")
    small.screenshot(path=shots / "s2-small-start.png")
    check(on_screen("#exam"), "start buttons off a small screen")
    small.click("#st1")
    small.click("#teach")
    small.wait_for_timeout(500)
    small.screenshot(path=shots / "s2-small-watch.png")
    check(on_screen("#add") and not sideways(), "watch on a small phone")
    for sel in ["#add", "#take", "#who-I", "#who-You"]:
        small.click(sel, force=True)
        small.wait_for_timeout(2000)
    check(on_screen("#toRule"), "Find the rule is off a small screen")
    small.click("#toRule", force=True)
    small.wait_for_timeout(300)
    small.screenshot(path=shots / "s2-small-ask.png")
    check(on_screen("#v-has") and not sideways(), "rule choices off a small screen")
    small.click("#skiptut")
    small.click("#lvl1")
    small.wait_for_timeout(1200)
    small.screenshot(path=shots / "s2-small-play.png")
    check(on_screen("#v-has") and not sideways(), "answers off a small screen")
    locked = new(360, 700)
    locked.click("#st1")
    locked.screenshot(path=shots / "s2-small-locked.png")
    check(locked.evaluate("document.querySelector('#exam').getBoundingClientRect().bottom <= innerHeight + 4"), "locked page off a small screen")

    # Exam practice stands outside the stations card, and only on the first page
    pg = new()
    check(pg.locator("#rule #exam").count() == 0 and pg.locator("#exambox #exam").is_visible(), "Exam practice is not in its own box")
    pg.click("#play")
    check(not pg.locator("#exam").is_visible(), "Exam practice box stayed on another page")

    # "Practise Station 1" after Exam practice goes to Station 1, even if Station 2 was chosen
    pg = new(save='{"stamps":[1,0,0],"station":1,"open":1}')
    pg.evaluate("startExam(0); finishExam(false)")
    pg.click("#toPlay")
    check("play / plays" in pg.inner_text("#rule"), "Practise Station 1 opened the wrong station")
    browser.close()

print("errors:", errors)
print("problems:", problems)
