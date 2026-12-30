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
        """answer all five, getting `marks` of them right, and hand in"""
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
    answer(5)
    check("top level" in text("#rule") and page.locator("#up").count() == 0, "top level")
    page.screenshot(path=shots / "exam-pass.png", full_page=True)

    # the back arrow: results -> levels -> first page
    page.click("#back")
    check("Best: 4 of 5" in text("#ex0") and "Best: 5 of 5" in text("#ex2"), "best scores")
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
    check(page.locator("#ex2").is_enabled(), "levels forgotten after a reload")

    # papers: one correct choice each, and no question twice until all 40 have been used
    page.evaluate("localStorage.clear()")
    page.reload()
    page.click("#skip", force=True)
    for level in range(3):
        seen = []
        for _ in range(8):
            qs = page.evaluate("level => examPaper(level)", level)
            for q in qs:
                correct = q["shown"].replace("<b>", "").replace("</b>", "")
                check(len(set(q["options"])) == 4 and q["options"][q["right"]] == correct, f"choices: {q['options']}")
                seen.append(correct)
        check(len(set(seen)) == 40, f"level {level + 1}: {len(set(seen))} of 40 used in eight papers")

    # every question fits on a small phone, buttons included
    page = new(reduced_motion="reduce")
    tall = []
    for level in range(3):
        for n in range(40):
            page.evaluate("""([level, n]) => { EXAM[level] = EXAM[level]; const keep = shuffle, q = EXAM[level][n];
              startExam(level); const [t, a, b, why] = q, A = a.split('|'), B = b.split('|'), f = (x, y) => t.replace('{0}', x).replace('{1}', y);
              state.qs[4] = {options: [f(A[0], B[0]), f(A[0], B[1]), f(A[1], B[0]), f(A[1], B[1])], right: 0, shown: f(A[0], B[0]), why};
              state.i = 4; examQuestion(); scrollTo(0, 0) }""", [level, n])
            bottom = page.evaluate("document.querySelector('#finish').getBoundingClientRect().bottom")
            if bottom > 640:
                tall.append((level + 1, n, round(bottom)))
            check(not page.evaluate("document.documentElement.scrollWidth > innerWidth"), f"sideways scroll {level}/{n}")
            if level == 2 and n == 27:
                page.screenshot(path=shots / "exam-long.png")
    check(not tall, f"Finish is below a 360x640 screen for {len(tall)} questions, e.g. {sorted(tall, key=lambda t: -t[2])[:5]}")

    wide = new(1100, 900)
    wide.evaluate("save.open = 1; keep(); go(4)")
    wide.click("#ex0")
    wide.screenshot(path=shots / "exam-wide.png")
    check(wide.locator("#duck").is_visible() and wide.locator("#bubble").is_hidden(), "quiet duck on a tall screen")
    browser.close()

print("errors:", errors)
print("problems:", problems[:20])
