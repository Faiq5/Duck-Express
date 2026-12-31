"""Station 3 (is / am / are): locking, the skip test, the lesson, all three levels and a small phone."""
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
    """answers the 5 questions of a skip test, the first right_count of them correctly"""
    for i in range(5):
        right = pg.evaluate("ST().right(state.list[state.i])")
        wrong = pg.evaluate("(r) => ST().options(state.list[state.i][1]).find(o => o !== r)", right)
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

    # a new student: Station 3 is locked and Station 2 comes first
    page = new()
    check(page.locator(".station").count() == 3 and page.locator("#st2 .lock").count() == 1, "Station 3 not marked locked")
    page.click("#st2")
    check(page.locator("#teach, #play, #skiptest").count() == 0, "Station 3 can be opened before Station 2")
    check("Open Station 2 (has / have) first" in page.inner_text("#rule"), "no way to open explained")
    page.screenshot(path=shots / "s3-locked-new.png")

    # Station 2 open: the skip test for Station 3 uses has / have sentences; 4 of 5 opens it
    page = new(save='{"stamps":[1,0,0],"station":2}')
    check("Finish any level of has / have" in page.inner_text("#rule") and page.locator("#skiptest").count() == 1, "locked page")
    page.screenshot(path=shots / "s3-locked.png")
    page.click("#skiptest")
    check(page.locator("#v-has").count() == 1 and page.locator("#v-have").count() == 1, "skip test is not has / have")
    take(page, 3)
    check("You need 4 to open is / am / are early" in page.inner_text("#rule"), "3 of 5 passed")
    page.click("#retry", force=True)
    check(page.locator("#v-have").count() == 1, "retry is not the same test")
    take(page, 5)
    check("is / am / are is open" in page.inner_text("#rule") and "Exam practice" not in page.inner_text("#rule"), "5 of 5 message")
    page.click("#done", force=True)
    check(page.locator("#teach").count() == 1 and page.locator("#st2 .lock").count() == 0, "Station 3 still locked")
    check("Locked" in page.inner_text("#exam"), "the Station 2 test opened Exam practice")
    page.screenshot(path=shots / "s3-start.png")

    # an old skip-test pass (Station 2) does not open Station 3
    other = new(save='{"stamps":[0,0,0],"skipped":1,"station":2}')
    check(other.locator("#teach").count() == 0 and other.locator("#skiptest").count() == 1, "old skip pass")

    # finishing Station 2 Easy opens Station 3
    other = new(save='{"stamps":[1,0,0],"station":1}')
    other.click("#play")
    other.click("#lvl0")
    for i in range(8):
        right = other.evaluate(f"ST().right(state.set[{i}])")
        other.click(f"#v-{right}", force=True)
        other.wait_for_selector("#next", timeout=15000)
        other.click("#next", force=True)
        other.wait_for_timeout(150)
    check("A new station is open: is / am / are" in other.inner_text("#say"), "no new-station message")
    other.click("#newstation", force=True)
    other.wait_for_timeout(500)
    check(other.inner_text("#title").lower() == "watch the verb", "did not go to the Station 3 lesson")

    # the lesson: watch. Only one button at a time
    page.click("#teach")
    page.wait_for_timeout(600)
    shown = lambda: page.locator("#controls button").all_inner_texts()
    line = lambda: " ".join(page.inner_text("#screen").split())
    check(shown() == ["You"] and line() == "I am happy.", f"first step: {shown()} {line()}")
    page.screenshot(path=shots / "s3-watch-I.png")
    steps = [("#who-You", "You are happy.", "He"), ("#who-He", "He is happy.", "She"), ("#who-She", "She is happy.", "We"),
             ("#who-We", "We are happy.", "They"), ("#who-They", "They are happy.", "Ali and Sara"),
             ("#who-Ali", "Ali and Sara are happy.", "Find the rule")]
    for sel, want, button in steps:
        page.click(sel, force=True)
        page.wait_for_timeout(1900)
        check(line() == want and shown() == [button], f"after {sel}: {line()} {shown()}")
        page.screenshot(path=shots / f"s3-watch-{sel[5:]}.png")

    # find the rule, with wrong taps
    page.click("#toRule", force=True)
    page.wait_for_timeout(300)
    check(shown() == ["is", "am", "are"], f"rule choices: {shown()}")
    page.screenshot(path=shots / "s3-ask1.png")
    for wrong, message, right, after in [("is", "takes only", "am", "The boy happy."),
                                         ("are", "only one boy", "is", "The boys happy."),
                                         ("am", "only for", "are", None)]:
        page.click(f"#v-{wrong}", force=True)
        page.wait_for_timeout(700)
        check(message in page.inner_text("#msg"), f"message after {wrong}: {page.inner_text('#msg')}")
        page.wait_for_timeout(1500)
        page.click(f"#v-{right}", force=True)
        page.wait_for_timeout(2600)
        if after:
            check(line() == after, f"next question: {line()}")
    check("You found the rule" in page.inner_text("#rule"), "rule card missing")
    page.wait_for_timeout(1500)
    check(page.locator("#rule .row .g").all_inner_texts() == ["am", "is", "are"], "rule card verbs")
    page.screenshot(path=shots / "s3-rule.png", full_page=True)
    page.click("#toTurn", force=True)
    page.wait_for_timeout(400)
    check("is / am / are: tap Easy" in page.inner_text("#rule"), "level choice does not name the station")

    # the three levels
    for level, name in enumerate(["easy", "medium", "hard"]):
        if level:
            page.click("#choose", force=True)
        page.click(f"#lvl{level}")
        slip = page.evaluate("state.set.findIndex((q, i) => i > 0 && q.length === 5)")
        check(page.evaluate("state.set.every(q => ['is','am','are'].includes(q[1]))"), "not Station 3 sentences")
        for i in range(8):
            q = page.evaluate(f"state.set[{i}]")
            right, mystery = q[1], len(q) > 5
            wrong = "are" if right != "are" else "is"
            page.wait_for_timeout(2600 if level == 0 else 900)
            page.screenshot(path=shots / f"s3-{name}{i + 1}.png")
            check(page.locator("#controls button").all_inner_texts() == ["is", "am", "are"], f"{name}{i + 1} buttons")
            if i == slip:
                page.click(f"#v-{wrong}")
                page.wait_for_timeout(3600)
                msg = page.inner_text("#box")
                want = [[q[4]], ["How many is it about?", "is special"], ["Try again"]][level]
                check(any(w in msg for w in want), f"{name} wrong message: {msg}")
                page.screenshot(path=shots / f"s3-{name}-wrong.png")
            page.click(f"#v-{wrong if mystery else right}")
            page.wait_for_selector("#next", timeout=20000)
            page.wait_for_timeout(300)
            check(page.inner_text("#bl").strip() == right, f"{name}{i + 1}: blank shows {page.inner_text('#bl')}")
            colour = page.evaluate("[...document.querySelectorAll('#train .seats')].map(e=>getComputedStyle(e).backgroundColor)")
            check(len(colour) == i + 1 and set(colour) == {COLOURS[level]}, f"{name}{i + 1} carriages {colour}")
            check(page.locator("#train .car").nth(i).locator(".seats svg").count() >= 1, f"{name}{i + 1}: carriage empty")
            check(page.locator("div.ghost, span.ghost").count() == 0, f"{name}{i + 1}: ghost left behind")
            if i == 4:
                page.screenshot(path=shots / f"s3-{name}-answered.png")
            page.click("#next", force=True)
            page.wait_for_timeout(200)
        page.wait_for_timeout(1800)
        page.screenshot(path=shots / f"s3-{name}-results.png", full_page=True)
        check(page.inner_text("#rule h2") == "7 of 8 right first time", f"{name}: {page.inner_text('#rule h2')}")
        cars = page.evaluate("[...document.querySelectorAll('#rule .mytrain g[data-level]')].map(g=>[+g.dataset.station,+g.dataset.level,g.textContent])")
        check(cars[1:] == [[2, k, "is" + ["Easy", "Medium", "Hard"][k]] for k in range(level + 1)], f"{name} my train {cars}")  # the first is the Station 1 carriage in the saved progress
        check("My ticket: is / am / are" in page.inner_text("#rule"), "ticket not for Station 3")

    # a full train: nine carriages, three to a row
    full = new(360, 700, save='{"stamps":[1,1,1,1,1,1,1,1,1],"cars":[0,1,2,3,4,5,6,7,8],"station":2}')
    full.click("#play")
    check(full.locator(".mytrain g[data-level]").count() == 9, "nine carriages")
    full.screenshot(path=shots / "s3-full-train.png", full_page=True)

    # small phone: what a student needs is on the screen, nothing scrolls sideways
    small = new(360, 640, save='{"stamps":[1,0,0,1],"station":2}')
    on_screen = lambda sel: small.evaluate("s => document.querySelector(s).getBoundingClientRect().bottom <= innerHeight + 4", sel)
    sideways = lambda: small.evaluate("document.documentElement.scrollWidth > innerWidth")
    one_line = lambda: small.evaluate("[...document.querySelectorAll('.station b')].every(b => b.scrollWidth <= b.clientWidth + 1 && b.getClientRects().length === 1)")
    small.screenshot(path=shots / "s3-small-start.png")
    check(on_screen("#exam") and not sideways() and one_line(), "start page on a small screen")
    small.click("#teach")
    small.wait_for_timeout(500)
    small.screenshot(path=shots / "s3-small-watch.png")
    check(on_screen("#who-You") and not sideways(), "watch on a small phone")
    for sel in ["#who-You", "#who-He", "#who-She", "#who-We", "#who-They", "#who-Ali"]:
        small.click(sel, force=True)
        small.wait_for_timeout(1900)
    small.screenshot(path=shots / "s3-small-watch-end.png")
    check(on_screen("#toRule"), "Find the rule is off a small screen")
    small.click("#toRule", force=True)
    small.wait_for_timeout(300)
    small.screenshot(path=shots / "s3-small-ask.png")
    check(on_screen("#v-are") and not sideways(), "rule choices off a small screen")
    small.click("#skiptut")
    small.click("#lvl1")
    small.wait_for_timeout(1200)
    small.screenshot(path=shots / "s3-small-play.png")
    check(on_screen("#v-are") and not sideways(), "answers off a small screen")
    tops = small.evaluate("[...document.querySelectorAll('#controls button.word')].map(b => b.getBoundingClientRect().top)")
    check(len(tops) == 3 and len(set(tops)) == 1, f"is / am / are are not on one line: {tops}")
    locked = new(360, 640)
    locked.click("#st2")
    locked.screenshot(path=shots / "s3-small-locked.png")
    check(locked.evaluate("document.querySelector('#exam').getBoundingClientRect().bottom <= innerHeight + 4"), "locked page off a small screen")
    browser.close()

print("errors:", errors)
print("problems:", problems)
