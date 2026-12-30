"""Plays one set of 8 at every level in headless Chrome, checks behaviour and saves screenshots."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent / "public"
shots = Path("/tmp/duck-express-shots")
shots.mkdir(exist_ok=True)
errors, problems = [], []


def check(cond, what):
    if not cond:
        problems.append(what)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROME"))
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" and "font" not in m.text.lower() and "Failed to load" not in m.text else None)
    page.goto((root / "index.html").as_uri())
    for n, t in enumerate([900, 1600, 1700]):
        page.wait_for_timeout(t)
        page.screenshot(path=shots / f"intro{n}.png")
    check(page.locator("#intro").count() == 1, "intro missing")
    page.wait_for_timeout(4500)
    check(page.locator("#intro").count() == 0, "intro did not leave by itself")
    page.screenshot(path=shots / "start.png")
    seen = lambda pg: [s for s in ["#home", "#back", "#skiptut", "#dots"] if pg.locator(s).is_visible()]
    check("Where to?" in page.inner_text("#rule"), "no start screen")
    check(seen(page) == ["#home"], f"start screen top: {seen(page)}")
    check(page.locator("#exam").is_enabled() and "Locked" in page.inner_text("#exam"), "exam practice not locked")
    page.click("#play")
    check("Choose your train" in page.inner_text("#rule") and seen(page) == ["#back"], f"play screen: {seen(page)}")
    page.click("#back")
    check("Where to?" in page.inner_text("#rule"), "back from play")
    page.click("#teach")
    page.wait_for_timeout(600)
    check(seen(page) == ["#back", "#skiptut", "#dots"], f"tutorial top: {seen(page)}")
    page.screenshot(path=shots / "watch.png")
    check("Add a boy" in page.inner_text("#todo"), "no first instruction")
    shown = lambda: page.locator("#controls button").all_inner_texts()
    check(shown() == ["Add a boy"] and page.inner_text("#title").lower() == "watch the s", f"first step: {shown()}")

    page.click("#add", force=True)
    page.wait_for_timeout(1800)
    check("Take one out" in page.inner_text("#todo"), "take instruction")
    page.click("#take", force=True)
    page.wait_for_timeout(1800)
    check("Girl or Cat" in page.inner_text("#todo"), "toy instruction")
    page.screenshot(path=shots / "watch2.png")
    check(shown() == ["Girl", "Cat"], f"toy step: {shown()}")
    page.click("#toy-girl", force=True)
    page.wait_for_timeout(900)
    check(shown() == ["Add a girl"] and "on the verb" in page.inner_text("#msg"), f"girl step: {shown()}")
    page.click("#add", force=True)
    page.wait_for_timeout(2400)
    check(shown() == ["Add a girl", "Find the rule"], f"last watch step: {shown()}")
    page.screenshot(path=shots / "watch-end.png")
    page.click("#toRule", force=True)
    page.screenshot(path=shots / "rule-ask.png")
    page.click("#back")
    check(page.inner_text("#title").lower() == "watch the s", "back from Find the rule should show Watch")
    for sel, pause in [("#add", 1900), ("#take", 1900), ("#toy-cat", 900), ("#add", 2400), ("#toRule", 300)]:
        page.click(sel, force=True)
        page.wait_for_timeout(pause)
    check("Tap the word" in page.inner_text("#todo"), "rule instruction")
    page.click("#wV", force=True)
    page.wait_for_timeout(2400)
    page.click("#wN", force=True)
    page.wait_for_timeout(2400)
    check("You found the rule" in page.inner_text("#rule"), "rule screen missing")
    check(shown() == ["Try it yourself"] and page.locator("#box").is_hidden() and page.locator("header").is_hidden(), "rule card has extras")
    page.screenshot(path=shots / "rule-card.png")

    page.click("#toTurn", force=True)
    page.wait_for_timeout(400)
    page.screenshot(path=shots / "choose.png")
    for leave_by, after in [("#skiptut", "Choose your train"), ("#back", "Where to?")]:
        for wait_ms in [100, 500]:
            if page.locator("#home").is_hidden():
                page.click("#back")
            page.click("#teach")
            page.click("#add", force=True)
            page.wait_for_timeout(wait_ms)
            page.click(leave_by)
            page.wait_for_timeout(1800)
            check(after in page.inner_text("#rule"), f"{leave_by} mid-animation")
            check(page.locator("#controls button").count() == 0 and page.locator("div.ghost").count() == 0, f"{leave_by} left something behind")
    if page.locator("#home").is_hidden():
        page.click("#back")
    page.click("#play")

    for level, name in enumerate(["easy", "medium", "hard"]):
        if level:
            page.click("#choose", force=True)
        page.click(f"#lvl{level}")
        # one wrong answer per level, on a sentence that is not a new idea
        slip = page.evaluate("state.set.findIndex((q, i) => i > 0 && q.length === 5)")
        for i in range(8):
            q = page.evaluate(f"state.set[{i}]")
            verb, many, mystery = q[1], q[2], len(q) > 5
            right = verb if many else verb + "s"
            wrong = verb + "s" if many else verb
            if level == 0 and i == 0:
                page.wait_for_timeout(900)
                page.screenshot(path=shots / "hint-centre.png")
                check(page.locator(".hintfly").count() == 1, "easy hint not in centre")
                page.wait_for_timeout(1700)
                check("Who is doing it?" in page.inner_text("#box") and "Choose the correct verb." in page.inner_text("#box"), "easy hint and instruction not in box")
                check(page.inner_text("#bubble") == "Hint!", "no Hint! bubble")
            else:
                page.wait_for_timeout(900)
            page.screenshot(path=shots / f"{name}{i + 1}.png")
            if i == slip:
                page.click(f"#v-{wrong}")
                page.wait_for_timeout(1000)
                bubble = page.inner_text("#bubble")
                check(bubble == ("Oops!" if level == 2 else "Hint!"), f"{name} bubble: {bubble}")
                if level == 1:
                    page.screenshot(path=shots / "clue-centre.png")
                    check(page.locator(".hintfly").count() == 1, "medium clue not in centre")
                page.wait_for_timeout(2200)
                msg = page.inner_text("#box")
                want = ["so the verb has no S" if many else "so the verb takes S", "How many are doing it?", "Try again"][level]
                check(want in msg, f"{name} wrong message: {msg}")
                page.screenshot(path=shots / f"{name}-wrong.png")
            page.click(f"#v-{wrong if mystery else right}")
            if i == 3:
                page.wait_for_timeout(2200 if mystery else 1500)
                page.screenshot(path=shots / f"{name}-boarding.png")
                page.wait_for_timeout(2500)
            else:
                page.wait_for_timeout(5000 if mystery else 3800)
            xs = page.evaluate("[...document.querySelectorAll('#train .car')].map(e=>e.getBoundingClientRect().x)")
            check(xs == sorted(xs, reverse=True) and len(set(round(x) for x in xs)) == i + 1, f"{name}{i + 1} order {xs}")
            loco = page.evaluate("document.querySelector('#train .loco').getBoundingClientRect().x")
            check(loco > max(xs), f"{name}{i + 1} engine not in front")
            colour = page.evaluate("[...document.querySelectorAll('#train .seats')].map(e=>getComputedStyle(e).backgroundColor)")
            check(set(colour) == {["rgb(255, 77, 141)", "rgb(37, 99, 235)", "rgb(226, 59, 63)"][level]}, f"{name}{i + 1} colours {colour}")
            check(page.locator("#box.waiting").count() == 0, f"{name}{i + 1} hint box still blank")
            check(page.locator("#train .car").count() == i + 1, f"{name}{i + 1}: {page.locator('#train .car').count()} carriages")
            check(page.locator("#train .car").nth(i).locator(".seats svg").count() >= 1, f"{name}{i + 1}: carriage empty")
            check(page.locator("div.ghost").count() == 0, f"{name}{i + 1}: ghost left behind")
            if i == 7:
                page.wait_for_timeout(1500)
                page.screenshot(path=shots / f"{name}-full.png")
            check(page.locator("#next").count() == 1, f"{name}{i + 1}: no next button")
            msg = page.inner_text("#msg")
            check(msg.startswith("Good guess!" if mystery else "Correct!"), f"{name}{i + 1}: {msg}")
            shown = page.inner_text("#bl").replace("\n", "")
            check(shown == right, f"{name}{i + 1}: blank shows {shown}, wanted {right}")
            if i == 4:
                page.screenshot(path=shots / f"{name}-answered.png")
            page.click("#next", force=True)
            page.wait_for_timeout(200)
        page.wait_for_timeout(2000)
        page.screenshot(path=shots / f"{name}-results.png", full_page=True)
        colour = page.evaluate("[...document.querySelectorAll('#full .seats')].map(e=>getComputedStyle(e).backgroundColor)")
        check(colour == [["rgb(255, 77, 141)", "rgb(37, 99, 235)", "rgb(226, 59, 63)"][level]] * 8, f"{name} result colours {colour}")
        own = page.evaluate("document.querySelector('.mytrain .car1 rect').getAttribute('fill')")
        check(own == ["#ff4d8d", "#2563eb", "#e23b3f"][level], f"{name} own carriage {own}")
        xs = page.evaluate("[...document.querySelectorAll('#full .car')].map(e=>e.getBoundingClientRect().x)")
        check(xs == sorted(xs, reverse=True), f"{name} result order {xs}")
        head = page.inner_text("#rule h2")
        check(head == "7 of 8 right first time", f"{name} score: {head}")

    # the unlock test: one wrong keeps it locked, all five right opens it
    def take(pg, wrong_at=None):
        for i in range(5):
            q = pg.evaluate("state.list[state.i]")
            right = q[1] if q[2] else q[1] + "s"
            wrong = q[1] + "s" if q[2] else q[1]
            check(pg.locator("#next").count() == 0, "next shown before an answer")
            if i == 0:
                pg.click(f"#v-{wrong}")  # a student can change their answer before moving on
            pg.click(f"#v-{wrong if i == wrong_at else right}")
            if i == 2:
                pg.screenshot(path=shots / "test-question.png")
            pg.click("#next", force=True)
    page.click("#back")
    page.click("#back")
    page.click("#exam")
    check("Unlock test · 1 of 5" in page.inner_text("#chip"), "test did not start")
    check(page.locator("#train").is_hidden() and page.locator("#home").is_hidden(), "test screen has extras")
    page.click("#stop")
    check("Locked" in page.inner_text("#exam"), "back from the test")
    page.click("#exam")
    take(page, wrong_at=3)
    check(page.inner_text("#rule h2") == "4 of 5 right", "score after one wrong")
    check(page.locator(".answers li").count() == 5 and page.locator(".answers li.no").count() == 1, "answer list")
    page.screenshot(path=shots / "test-fail.png", full_page=True)
    page.click("#back")
    check("Locked" in page.inner_text("#exam"), "opened with one wrong")
    page.click("#exam")
    take(page, wrong_at=0)
    page.click("#retry", force=True)
    take(page)
    check("Exam practice is open" in page.inner_text("#rule"), "not opened with all right")
    page.screenshot(path=shots / "test-pass.png", full_page=True)
    page.click("#done", force=True)
    check("Open for you" in page.inner_text("#exam") and page.locator("#exam").is_enabled(), "first page after passing")
    page.screenshot(path=shots / "start-open.png")
    page.reload()
    page.click("#skip", force=True)
    check("Open for you" in page.inner_text("#exam"), "unlock not remembered")

    page.click("#duck")
    check(page.inner_text("#bubble") == "Ha ha! That tickles!", "tickle line")
    for _ in range(3):
        page.click("#duck")
    check(page.inner_text("#bubble") == "Back to work!", "back to work line")

    wide = browser.new_page(viewport={"width": 1100, "height": 800})
    wide.on("pageerror", lambda e: errors.append(str(e)))
    wide.goto((root / "index.html").as_uri())
    wide.click("#skip")
    wide.click("#play")
    wide.click("#lvl1")
    wide.wait_for_timeout(1200)
    wide.screenshot(path=shots / "wide.png")
    sideways = page.evaluate("document.documentElement.scrollWidth > innerWidth")
    check(not sideways, "page scrolls sideways on phone")

    # on a small phone, the buttons a student needs next are on the screen
    small = browser.new_page(viewport={"width": 360, "height": 700})
    small.on("pageerror", lambda e: errors.append(str(e)))
    small.goto((root / "index.html").as_uri())
    on_screen = lambda sel: small.evaluate("s => document.querySelector(s).getBoundingClientRect().bottom <= innerHeight + 4", sel)  # +4: the button pulses
    small.click("#skip", force=True)
    small.wait_for_timeout(300)
    small.screenshot(path=shots / "small-start.png")
    check(on_screen("#exam"), "start buttons off a small screen")
    small.click("#exam")
    small.click("#v-" + small.evaluate("state.list[0][1]"))
    small.screenshot(path=shots / "small-test.png")
    check(on_screen("#next"), "test Next is off a small screen")
    small.click("#stop")
    small.click("#teach")
    for sel, pause in [("#add", 1900), ("#take", 1900), ("#toy-girl", 900), ("#add", 2400)]:
        small.click(sel, force=True)
        small.wait_for_timeout(pause)
    check(on_screen("#toRule"), "Find the rule is off a small screen")
    small.screenshot(path=shots / "small-watch.png")
    small.click("#skiptut")
    small.screenshot(path=shots / "small-play.png")
    small.click("#lvl0")
    small.wait_for_timeout(3200)
    verb = small.evaluate("state.set[0][2] ? state.set[0][1] : state.set[0][1] + 's'")
    check(on_screen("#v-" + verb) and on_screen("#box"), "answers or hint off a small screen")
    small.click("#v-" + verb, force=True)
    small.wait_for_selector("#next", timeout=15000)
    check(on_screen("#next"), "Next sentence is off a small screen")
    small.screenshot(path=shots / "small-practice.png")
    check(small.locator("#home").is_hidden(), "Kairos Home shows in practice")
    browser.close()

print("errors:", errors)
print("problems:", problems)
