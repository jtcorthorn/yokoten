"""Offline release check. Run with python -B tests/check_kit.py."""
from html.parser import HTMLParser
from pathlib import Path
import re
import xml.etree.ElementTree as ET
import sys

root = Path(__file__).resolve().parents[1]
def check(cond, error):
    if not cond: raise SystemExit(error)
def content(rel):
    file = root / rel
    check(file.is_file(), "Missing file: " + rel)
    return file.read_text(encoding="utf-8")
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.refs = []
        self.demos = []
    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        check(tag not in ("form","iframe","object","embed"), "Unexpected network surface")
        if "id" in attrs:
            check(attrs["id"] not in self.ids, "Duplicate id: "+attrs["id"])
            self.ids.add(attrs["id"])
        if "data-example" in attrs: self.demos.append(attrs["data-example"])
        for a in ("src","href","for"):
            if a not in attrs: continue
            ref = attrs[a]
            if ref.startswith("https://"):
                check(tag=="a", "External page dependency: "+ref)
            elif ref.startswith("#") or a=="for": self.refs.append(ref.lstrip("#"))
            else: content(ref)
page = Page()
page.feed(content("index.html"))
for name in page.refs: check(name in page.ids, "Missing target: "+name)
check(page.demos==["bakery","costumes","plants"], "Demo selector mismatch")
for file in ["mark","print",*page.demos]:
    drawing=ET.fromstring(content(file+".svg"))
    check(drawing.tag.endswith("svg"), "Invalid artwork")
    for item in drawing.iter():
        check(not item.tag.endswith(("script","image","foreignObject")), "Embedded resource")
        check(not any("href" in key for key in item.attrib), "Drawing is not self-contained")
for f in ("logic.js","app.js"):
    script = content(f)
    check(not re.search(r"\b(fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage|sendBeacon|innerHTML|eval)\b",script), "Unexpected API: "+f)
    for key in re.findall(r'(?:el|put)\("([\w-]+)"',script): check(key in page.ids,"Unknown element: "+key)
for f in ("README.md","WORKSHEET.md"):
    body = content(f)
    for url in re.findall(r"\]\(([^)\s]+)\)",body):
        if not url.startswith("https://"): content(url)
skill=content("skill/yokoten/SKILL.md")
check(skill.startswith("---\nname: yokoten\n") and len(re.findall(r"^## [1-6]\.",skill,re.M))==6, "Skill structure")
check("allow_implicit_invocation: false" in content("skill/yokoten/agents/openai.yaml"),"Invocation policy")
check("MIT License" in content("LICENSE"), "License missing")
check("v1.0.0.zip" in content("index.html"),"Download destination")
print("Kit checks passed. Local links, examples, artwork, skill and license verified.")
