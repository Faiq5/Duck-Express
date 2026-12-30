"""Checks the question bank: the mix in each set of 8, that sentences rarely repeat,
and that every sentence fits on a small phone."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent / "public"
problems, errors = [], []


def check(cond, what):
    if not cond:
        problems.append(what)


# what one set of 8 must hold: kind -> how many
WANT = [{"plain": 6, "trick": 2}, {"plain": 3, "trick": 4, "new": 1}, {"plain": 5, "new": 3}]
DRAW = """level => { const d = drawSet(level), bank = BANK[KEYS[level]];
  return d.set.map(q => { const n = bank.findIndex(b => b.sentence === q[0] && b.verb === q[1]);
    return [n, sortOf(bank[n]), !!bank[n].many] }) }"""
DRAW2 = DRAW.replace("BANK[", "BANK2[")
DRAW3 = DRAW.replace("BANK[", "BANK3[")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROME"))
    page = browser.new_page(viewport={"width": 360, "height": 640})
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto((root / "index.html").as_uri())
    page.click("#skip", force=True)
    sizes = page.evaluate("KEYS.map(k => BANK[k].length)")
    check(sizes == [40, 40, 40], f"bank sizes {sizes}")
    check(page.evaluate("[...BANK.easy, ...BANK.medium].every(q => PICS[q.picture])"), "a picture is missing")

    seen = [[], [], []]
    for level in range(3):
        for turn in range(300):
            got = page.evaluate(DRAW, level)
            ids = [n for n, _, _ in got]
            kinds = {k: sum(1 for _, s, _ in got if s == k) for k in {s for _, s, _ in got}}
            many = "".join("1" if m else "0" for _, _, m in got)
            check(len(set(ids)) == 8, f"level {level}: a sentence twice in one set")
            check(kinds == WANT[level], f"level {level}: mix {kinds}")
            check(many.count("1") == 4, f"level {level}: one/many {many}")
            check("0000" not in many and "1111" not in many, f"level {level}: four in a row {many}")
            check(got[0][1] != "new", f"level {level}: starts with a new idea")
            seen[level].append(ids)
    # Easy uses all 40 in five games; no level repeats a sentence in its first four games
    check(len({n for s in seen[0][:5] for n in s}) == 40, "Easy: five games should use all 40")
    for level in range(3):
        first = [n for s in seen[level][:4] for n in s]
        check(len(set(first)) == len(first), f"level {level}: repeat inside the first four games")

    # Station 2 (has / have)
    sizes = page.evaluate("KEYS.map(k => BANK2[k].length)")
    check(sizes == [40, 40, 40], f"station 2 bank sizes {sizes}")
    check(page.evaluate("[...BANK2.easy, ...BANK2.medium].every(q => PICS[q.picture])"), "station 2: a picture is missing")
    check(page.evaluate("Object.values(BANK2).flat().every(q => q.verb === 'have' && q.sentence.includes('___'))"), "station 2: a sentence has no gap")
    page.evaluate("state.station = 1")
    seen2 = [[], [], []]
    for level in range(3):
        for turn in range(300):
            got = page.evaluate(DRAW2, level)
            ids = [n for n, _, _ in got]
            kinds = {k: sum(1 for _, s, _ in got if s == k) for k in {s for _, s, _ in got}}
            many = "".join("1" if m else "0" for _, _, m in got)
            check(len(set(ids)) == 8, f"station 2 level {level}: a sentence twice in one set")
            check(kinds == WANT[level], f"station 2 level {level}: mix {kinds}")
            check(many.count("1") == 4, f"station 2 level {level}: one/many {many}")
            check("0000" not in many and "1111" not in many, f"station 2 level {level}: four in a row {many}")
            check(got[0][1] != "new", f"station 2 level {level}: starts with a new idea")
            seen2[level].append(ids)
        first = [n for s in seen2[level][:4] for n in s]
        check(len(set(first)) == len(first), f"station 2 level {level}: repeat inside the first four games")

    # Station 3 (is / am / are)
    sizes = page.evaluate("KEYS.map(k => BANK3[k].length)")
    check(sizes == [40, 40, 40], f"station 3 bank sizes {sizes}")
    check(page.evaluate("[...BANK3.easy, ...BANK3.medium].every(q => PICS[q.picture])"), "station 3: a picture is missing")
    check(page.evaluate("Object.values(BANK3).flat().every(q => ['is','am','are'].includes(q.verb) && q.many === (q.verb === 'are') && q.sentence.includes('___') && /\\{[^}]+\\}/.test(q.sentence))"), "station 3: a sentence is wrong")
    check(page.evaluate("Object.values(BANK3).flat().every(q => (q.verb === 'am') === /\\{I\\}/.test(q.sentence))"), "station 3: am goes only with I")
    page.evaluate("state.station = 2")
    seen3 = [[], [], []]
    for level in range(3):
        for turn in range(300):
            got = page.evaluate(DRAW3, level)
            ids = [n for n, _, _ in got]
            kinds = {k: sum(1 for _, s, _ in got if s == k) for k in {s for _, s, _ in got}}
            many = "".join("1" if m else "0" for _, _, m in got)
            check(len(set(ids)) == 8, f"station 3 level {level}: a sentence twice in one set")
            check(kinds == WANT[level], f"station 3 level {level}: mix {kinds}")
            check(many.count("1") == 4, f"station 3 level {level}: one/many {many}")
            check("0000" not in many and "1111" not in many, f"station 3 level {level}: four in a row {many}")
            check(got[0][1] != "new", f"station 3 level {level}: starts with a new idea")
            seen3[level].append(ids)
        first = [n for s in seen3[level][:4] for n in s]
        check(len(set(first)) == len(first), f"station 3 level {level}: repeat inside the first four games")
    page.evaluate("state.station = 0")

    # what has been seen is remembered after closing the page
    page.evaluate("localStorage.clear()")
    page.reload()
    page.click("#skip", force=True)
    one = {n for n, _, _ in page.evaluate(DRAW, 0)}
    page.reload()
    page.click("#skip", force=True)
    two = {n for n, _, _ in page.evaluate(DRAW, 0)}
    check(not one & two, "seen sentences came back after a reload")

    # the unlock test never uses a new idea, and always has both one and many
    for _ in range(100):
        page.evaluate("startTest()")
        t = page.evaluate("state.list.map(q => [q[0], q[2], q.length])")
        check(len({s for s, _, _ in t}) == 5 and all(n == 5 for _, _, n in t), "unlock test list")
        check(sum(m for _, m, _ in t) in (2, 3), "unlock test one/many")

    # every sentence, unanswered and answered, on a small phone (animations off, so nothing is mid-slide)
    page = browser.new_page(viewport={"width": 360, "height": 640}, reduced_motion="reduce")
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto((root / "index.html").as_uri())
    page.click("#skip", force=True)
    fits = "() => [...document.querySelectorAll('#controls button')].every(b => b.getBoundingClientRect().bottom <= innerHeight + 4)"
    show = """([level, n, solved]) => { const q = BANK[KEYS[level]][n];
      Object.assign(state, {stage: 2, level, i: 0, solved, end: false, missed: [], set: Array(8).fill(short(q)), riders: Array(8).fill(q.riders)});
      render(); scrollTo(0, 0) }"""
    low = []
    for station, bank in enumerate(["BANK[", "BANK2[", "BANK3["]):
        page.evaluate("s => { state.station = s }", station)
        for level in range(3):
            for n in range(40):
                for solved in (False, True):
                    page.evaluate(show.replace("BANK[", bank), [level, n, solved])
                    if not page.evaluate(fits):
                        low.append((station + 1, level, n, solved))
                    check(not page.evaluate("document.documentElement.scrollWidth > innerWidth"), f"sideways scroll {station + 1}/{level}/{n}")
    check(not low, f"buttons below the screen (station, level, sentence, answered): {low}")
    browser.close()

print("errors:", errors)
print("problems:", problems[:20])
