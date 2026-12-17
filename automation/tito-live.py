#!/usr/bin/env python3
"""Telegram "post is live" message for Tito AI (Jeff, Dec 1, 2026).

Runs from cron every 15 minutes. For each approved Studio post whose slot time has passed
(within the last 3 hours), sends one Telegram message via the Tito bot, once per post.
Plain Python: no Claude usage. Reads studio/posts.json + studio/data/posts-state.json directly.

  python3 tito-live.py            # normal run
  python3 tito-live.py --dry-run  # print what would be sent, send nothing, record nothing
"""

import json, os, sys, urllib.request, urllib.parse
from datetime import datetime, timezone, timedelta

CHAT_ID = "8325608814"
REPO_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SENT_FILE = os.path.join(REPO_DIR, "automation", ".live-sent.json")   # gitignored
WINDOW = timedelta(hours=3)
PHT = timezone(timedelta(hours=8))
DRY = "--dry-run" in sys.argv


def bot_token():
    if os.environ.get("TITO_TELEGRAM_TOKEN"):
        return os.environ["TITO_TELEGRAM_TOKEN"]
    with open(os.path.join(REPO_DIR, ".telegram-token")) as f:   # gitignored
        return f.read().strip()


def send_telegram(text):
    payload = urllib.parse.urlencode({"chat_id": CHAT_ID, "text": text, "parse_mode": "HTML",
                                      "disable_web_page_preview": "1"}).encode()
    req = urllib.request.Request(f"https://api.telegram.org/bot{bot_token()}/sendMessage", data=payload, method="POST")
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read())


def esc(t):
    return str(t).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def load(path, default):
    try:
        with open(path) as f:
            return json.load(f)
    except FileNotFoundError:
        return default


posts = load(os.path.join(REPO_DIR, "studio", "posts.json"), [])
posts = posts.get("posts", posts) if isinstance(posts, dict) else posts
state = load(os.path.join(REPO_DIR, "studio", "data", "posts-state.json"), {})
sent = load(SENT_FILE, {})
now = datetime.fromisoformat(os.environ["TITO_LIVE_NOW"]).replace(tzinfo=PHT) if os.environ.get("TITO_LIVE_NOW") else datetime.now(PHT)

for p in posts:
    pid, slot = p.get("id"), p.get("slot")
    if not slot or pid in sent or not (state.get(pid) or {}).get("approved"):
        continue
    when = datetime.fromisoformat(slot).replace(tzinfo=PHT)
    if not (when <= now <= when + WINDOW):
        continue
    links = (state.get(pid) or {}).get("posted") or {}
    lines = ["✅ <b>LIVE NA — TITO AI</b>", "",
             f"🎬 <b>{esc(p.get('title', pid))}</b>",
             f"🕖 {when.strftime('%a %b')} {when.day}, {when.strftime('%I:%M %p').lstrip('0')} Manila", ""]
    for name, key, prof in (("TikTok", "tiktok", "https://www.tiktok.com/@tito.aiph"),
                            ("Instagram", "instagram", "https://www.instagram.com/tito.aiph/"),
                            ("Facebook", "facebook", None)):
        link = (links.get(key) or {}).get("link") or prof
        lines.append(f"• {name}: {link}" if link else f"• {name}")
    lines += ["", "Scheduled post time reached. Open the app to confirm it went out."]
    text = "\n".join(lines)
    if DRY:
        print(text, "\n---")
        continue
    send_telegram(text)
    sent[pid] = now.isoformat(timespec="minutes")
    print(f"{now:%Y-%m-%d %H:%M} live message sent: {pid}")

if not DRY:
    with open(SENT_FILE, "w") as f:
        json.dump(sent, f, indent=1)
