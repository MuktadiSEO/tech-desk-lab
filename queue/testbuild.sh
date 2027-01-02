#!/bin/bash
# testbuild.sh slug...: test build queued guides in a new temp folder, full-page picture in /tmp/tb_<slug>.png
T=$(mktemp -d); Q=$(mktemp -d); cd /home/claude/tech-desk-lab; tar cf - --exclude=./node_modules --exclude=./dist --exclude=./.git . | tar xf - -C $T; ln -s $PWD/node_modules $T/node_modules; cp -r /home/claude/tdl-queue/. $Q/; sed -i "s#R='/home/claude/tech-desk-lab'#R='$T'#" $Q/publish.py
(cd $Q; python3 -W ignore publish.py 2027-01-18 "$@"); cd $T; npm run build > /tmp/tb.log 2>&1 && tail -2 /tmp/tb.log || { grep -i -B2 -A8 "error" /tmp/tb.log | head -30; exit 1; }
cd dist; python3 -m http.server 8123 >/dev/null 2>&1 & H=$!; sleep 1
python3 - "$@" <<'E'
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1100,'height':900})
    for s in sys.argv[1:]:g.goto(f'http://localhost:8123/guides/{s}.html');g.wait_for_timeout(900);g.screenshot(path=f'/tmp/tb_{s}.png',full_page=True);print(s,g.inner_html('body').count('tag=mrmzone08-20'))
    b.close()
E
kill $H
