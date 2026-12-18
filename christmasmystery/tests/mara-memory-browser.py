"""Optional native-browser check: python tests/mara-memory-browser.py.
Requires Playwright, Chromium and installed image add-on; no server needed.
"""
from pathlib import Path
from os import environ
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / "assets/props/memory/mara-christmas-comparison.png"
assert ART.is_file(), "Install the memory image add-on first."
with sync_playwright() as p:
    args = {"headless": True}
    if environ.get("CHROMIUM_PATH"):
        args["executable_path"] = environ["CHROMIUM_PATH"]
    browser = p.chromium.launch(**args)
    for size in [{"width":1920,"height":1080},{"width":1024,"height":768},{"width":768,"height":1024}]:
        page = browser.new_page(viewport=size)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto((ROOT / "index.html").as_uri())
        page.evaluate("act('gmtest:v5_consent')")
        page.locator("#maraMemory").wait_for()
        assert page.locator(".maraTarget").count() == 10
        assert page.locator(".maraBoard").bounding_box()["height"] > 200
        def tap_target(id):
            target = page.locator("#mara-target-"+id)
            box = target.bounding_box()
            page.mouse.click(box["x"]+box["width"]/2,box["y"]+box["height"]/2)
        tap_target("owl")
        assert "1 / 10 found" in page.locator(".maraHeading").inner_text()
        page.locator("#mara-target-moon").focus()
        page.keyboard.press("Enter")
        assert "2 / 10 found" in page.locator(".maraHeading").inner_text()
        page.reload()
        assert "2 / 10 found" in page.locator(".maraHeading").inner_text()
        for id in ["stocking","bauble","spell","gift","chess","lantern","brooch","book"]:
            tap_target(id)
        assert page.locator(".maraMark").count() == 10
        page.get_by_role("button",name="Continue",exact=True).click()
        page.get_by_role("button",name="Test A",exact=True).click()
        assert page.locator(".maraReview").is_visible()
        page.get_by_role("button",name="Test B",exact=True).click()
        assert page.evaluate("!!s.journal.C14 && s.next==='v5_memoryIntro'")
        assert not errors, errors
        page.close()
    browser.close()
print("PASS: native mouse, keyboard, responsive board, reload and conclusion at three viewport sizes.")
