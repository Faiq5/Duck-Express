"""Checks Exam practice: the lock, the paper, the clock, the marking and the levels."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent / "public"
shots = Path("/tmp/duck-express-shots")
shots.mkdir(exist_ok=True)
problems, errors = [], []


def check(cond, what):
    if not cond:
        problems.append(what)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROME"))

    def new(width=360, height=640, **kw):
        page = browser.new_page(viewport={"width": width, "height": height}, **kw)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto((root / "index.html").as_uri())
        page.click("#skip", force=True)
        return page

    page = new()
    text = lambda s: page.inner_text(s)
    on_screen = lambda s: page.evaluate("s => document.querySelector(s).getBoundingClientRect().bottom <= innerHeight + 1", s)
    right = lambda: page.evaluate("state.qs.map(q => q.right)")

    # locked until the 5-of-5 test is passed
    check("Locked" in text("#exam"), "not locked at first")
    page.click("#exam")
    for _ in range(5):
        q = page.evaluate("state.list[state.i]")
        page.click(f"#v-{q[1] if q[2] else q[1] + 's'}")
        page.click("#next", force=True)
    page.click("#toExam", force=True)
    check("Exam practice" in text("#rule") and "7 minutes 30" in text("#rule"), "no level page")
    check(page.locator("#ex0").is_enabled() and page.locator("#ex1").is_disabled() and page.locator("#ex2").is_disabled(), "wrong levels open")
    page.screenshot(path=shots / "exam-levels.png", full_page=True)

    def paper(level):
        page.click(f"#ex{level}")
        check(page.locator(".opt").count() == 4, "not four choices")
        check(page.locator("#clock").is_visible() and text("#clock") in ("7:30", "7:29"), f"clock {text('#clock')}")
        for hidden in ["#machine", "#train", "#bubble", "#say", "header", "#home", "#back"]:
            check(not page.locator(hidden).is_visible(), f"{hidden} shows on the paper")

    def answer(marks):
        """answer them all, getting `marks` of them right, and hand in"""
        keys = right()
        for n, key in enumerate(keys):
            page.click(f"#q{n}")
            page.click(f"#opt{key if n < marks else (key + 1) % 4}")
        page.click("#finish")

    # a failed paper: nothing marked until the end, answers can be changed
    paper(0)
    keys = right()
    page.click(f"#opt{(keys[0] + 1) % 4}")
    page.click(f"#opt{keys[0]}")
    check(page.locator(".opt[aria-pressed=true]").count() == 1, "two choices selected")
    check(page.locator(".yes, .no").count() == 0, "marked before the end")
    check(page.locator("#prev").is_disabled() and page.locator("#finish").count() == 0, "first question buttons")
    page.screenshot(path=shots / "exam-paper.png")
    page.click("#next")
    check("Q.2" in text("#rule h2"), "Next did not move on")
    page.click("#prev")
    check(page.evaluate("state.picks[0]") == keys[0] and page.locator(f"#opt{keys[0]}[aria-pressed=true]").count() == 1, "answer lost")
    page.click("#q4")
    page.click("#finish")
    check("4 questions have no answer" in text("#rule .warn"), "no warning about gaps")
    page.click("#finish")
    check(text("#rule h2") == "1 of 5 marks", f"score {text('#rule h2')}")
    check("You need 4 marks to open Level 2." in text("#rule"), "no pass mark note")
    check(page.locator(".answers li").count() == 5 and page.locator(".answers li.no").count() == 4, "result list")
    check(page.locator("#up").count() == 0 and page.locator("#toPlay").count() == 1, "buttons after failing")
    check(page.locator("#clock").is_hidden(), "clock still showing")
    page.screenshot(path=shots / "exam-fail.png", full_page=True)

    # three is not enough, four opens the next level
    page.click("#again", force=True)
    for n, key in enumerate(right()):
        page.click(f"#q{n}")
        page.click(f"#opt{key if n < 3 else (key + 1) % 4}")
    page.click("#finish")
    check(text("#rule h2") == "3 of 5 marks" and page.locator("#up").count() == 0, "three marks opened a level")
    page.click("#again", force=True)
    answer(4)
    check(text("#rule h2") == "4 of 5 marks" and "Level 2 is open." in text("#rule"), "four marks did not open Level 2")
    page.click("#up", force=True)
    check(text("#chip") == "Level 2", "not on Level 2")
    answer(5)
    check("Level 3 is open." in text("#rule"), "Level 3 not open")
    page.click("#up", force=True)
    answer(3)
    check("Level 4." in text("#rule") and page.locator("#up").count() == 0, "three marks opened Level 4")
    page.click("#again", force=True)
    answer(4)
    check("Level 4 is open." in text("#rule"), "Level 4 not open")

    # Level 4: ten questions, ten minutes, all the rules
    page.click("#up", force=True)
    check(text("#chip") == "Level 4" and text("#clock") in ("10:00", "9:59"), f"Level 4 starts with {text('#clock')}")
    check(page.locator(".qnav button").count() == 10, "not ten questions")
    check(on_screen(".qnav") and not page.evaluate("document.documentElement.scrollWidth > innerWidth"), "ten numbers do not fit")
    page.screenshot(path=shots / "exam-full.png")
    page.click("#next")
    check(page.locator("#finish").count() == 0, "Finish shows too early")
    page.click("#q9")
    check(page.locator("#next").count() == 0 and page.locator("#finish").count() == 1, "last question buttons")
    page.click("#finish")
    check("10 questions have no answer" in text("#rule .warn"), "no warning about ten gaps")
    answer(7)
    check(text("#rule h2") == "7 of 10 marks" and "Read the rules" in text("#rule"), f"7 of 10: {text('#rule h2')}")
    check(page.locator("#toPlay").count() == 1 and page.locator(".answers li").count() == 10, "7 of 10 should not pass")
    page.screenshot(path=shots / "exam-full-fail.png", full_page=True)
    page.click("#again", force=True)
    answer(8)
    check("top level" in text("#rule") and page.locator("#up").count() == 0 and page.locator("#toPlay").count() == 0, "top level")
    page.screenshot(path=shots / "exam-pass.png", full_page=True)

    # "To practise again" names the station whose verb was wrong, and the button goes there
    page.click("#again", force=True)
    n = page.evaluate("state.qs.findIndex(q => q.stations.includes(2) && q.stations.includes(1))")
    for i, key in enumerate(right()):
        page.click(f"#q{i}")
        pick = page.evaluate("i => state.qs[i].order.findIndex(([x, y]) => state.qs[i].stations[0] === 2 ? x && !y : y && !x)", i) if i == n else key
        page.click(f"#opt{pick}")
    page.click("#finish")
    check("To practise again: Station 3 (is / am / are)." in text("#rule"), f"wrong station: {text('#rule')[-200:]}")

    # the back arrow: results -> levels -> first page
    page.click("#back")
    check("Best: 4 of 5" in text("#ex0") and "Best: 4 of 5" in text("#ex2") and "Best: 9 of 10" in text("#ex3"), "best scores")
    page.click("#back")
    check("Open for you" in text("#exam"), "first page")

    # one tap on the arrow only warns; two leave, and the clock stops
    page.click("#exam")
    page.click("#ex0")
    page.click("#stop")
    check("Tap the arrow again" in text("#rule .warn"), "no leave warning")
    page.click("#opt0")
    page.click("#stop")
    check("Tap the arrow again" in text("#rule .warn"), "warning should start again after answering")
    page.evaluate("state.deadline = Date.now() + 700")
    page.click("#stop")
    page.wait_for_timeout(1500)
    check("Exam practice" in text("#rule h2") or "7 minutes" in text("#rule"), "did not stay on the level page")
    check(page.locator("#clock").is_hidden() and page.locator("#controls button").count() == 0, "left something behind")

    # time up: the paper is marked by itself
    page.click("#ex0")
    page.click(f"#opt{right()[0]}")
    page.evaluate("state.deadline = Date.now() + 61000")
    page.wait_for_timeout(1600)
    check(page.locator("#clock.low").count() == 1, "clock does not warn in the last minute")
    page.evaluate("state.deadline = Date.now() + 700")
    page.wait_for_timeout(1600)
    check(text("#rule h2") == "1 of 5 marks" and "Time is up." in text("#rule"), "time up")

    # levels and best scores are remembered
    page.reload()
    page.click("#skip", force=True)
    page.click("#exam")
    check(page.locator("#ex3").is_enabled(), "levels forgotten after a reload")

    # the button under a failed paper: an open station goes to its levels, a locked one to the first page
    pg = new()
    pg.evaluate("save.open = 1; keep(); startExam(0); finishExam(false)")
    check(pg.inner_text("#toPlay") == "Practise Station 1" or pg.inner_text("#toPlay").startswith("See Station"), "button label")
    pg.evaluate("state.qs.forEach(q => { q.stations = [2, 2] }); examResults()")
    check(pg.inner_text("#toPlay") == "See Station 3", "locked station label")
    pg.click("#toPlay")
    check("Station 2 (has / have)" in pg.inner_text("#rule"), "locked station does not say how to open it")

    # papers: one correct choice each, every verb type on every paper, and no repeats until a group runs out
    page.evaluate("localStorage.clear()")
    page.reload()
    page.click("#skip", force=True)
    check(page.evaluate("EXAM.map(l => l.length)") == [80, 80, 80, 60], "bank sizes")
    for level in range(4):
        seen, early = [], []
        for turn in range(60):
            qs = page.evaluate("level => examPaper(level)", level)
            check(len(qs) == (10 if level == 3 else 5), f"level {level + 1}: {len(qs)} questions")
            check({k for q in qs for k in q["stations"]} == {0, 1, 2}, f"level {level + 1}: a paper without all three")
            for q in qs:
                correct = q["shown"].replace("<b>", "").replace("</b>", "")
                check(len(set(q["options"])) == 4 and q["options"][q["right"]] == correct, f"choices: {q['options']}")
                seen.append(correct)
            if turn == 11:
                early = list(seen)
        check(len(set(early)) == len(early), f"level {level + 1}: a repeat inside twelve papers")
        if level < 3:
            check(len(set(seen)) == 80, f"level {level + 1}: {len(set(seen))} of 80 used")
        page.evaluate("save.exam.used = []")

    # every question fits on a small phone, buttons included
    page = new(reduced_motion="reduce")
    tall = []
    for level in range(4):
        page.evaluate("level => startExam(level)", level)
        for n in range(page.evaluate("level => EXAM[level].length", level)):
            page.evaluate("""([level, n]) => { const last = state.qs.length - 1;
              state.qs[last] = examItem(EXAM[level][n]); state.i = last; examQuestion(); scrollTo(0, 0) }""", [level, n])
            bottom = page.evaluate("document.querySelector('#finish').getBoundingClientRect().bottom")
            if bottom > 640:
                tall.append((level + 1, n, round(bottom)))
            check(not page.evaluate("document.documentElement.scrollWidth > innerWidth"), f"sideways scroll {level}/{n}")
    check(not tall, f"Finish is below a 360x640 screen for {len(tall)} questions, e.g. {sorted(tall, key=lambda t: -t[2])}")

    wide = new(1100, 900)
    wide.evaluate("save.open = 1; keep(); go(4)")
    wide.click("#ex0")
    wide.screenshot(path=shots / "exam-wide.png")
    check(wide.locator("#duck").is_visible() and wide.locator("#bubble").is_hidden(), "quiet duck on a tall screen")
    browser.close()

print("errors:", errors)
print("problems:", problems[:20])
