#!/usr/bin/env python3
# One-off reminders for Fri Dec 4, 2026 IG app posts (Jeff, Dec 4). Safe to delete after.
import sys, datetime, json, urllib.request, urllib.parse
if datetime.date.today() != datetime.date(2026, 12, 4): sys.exit(0)
B = '/Users/jeff/Documents/Claude/TItoAi/'
TOKEN = open(B + '.telegram-token').read().strip()
MSG = {
 'imf': "⏰ <b>15 min: IG post at 12:30 PM</b>\nIMF BPO slides, <b>usual post</b> from the IG app.\n+ → Post → slides 1–6 → Add music → paste IG caption → AI label on → Share.\nThen post the seed comment and pin it. Files and caption are above in this chat.",
 'ep6': "⏰ <b>15 min: IG post at 7:00 PM</b>\nEP6 cover letter, <b>Trial Reel</b> from the IG app.\n+ → Reel → video → Audio (music 10–20, voice 100) → paste IG caption → Trial on → AI label on → Share.\nThen seed comment + pin. TikTok and FB post on their own at 7 PM.\nAfter 7 PM: B3 in All about BPO + BPO Secret Files (as the page).",
}[sys.argv[1]]
data = urllib.parse.urlencode({'chat_id': '8325608814', 'text': MSG, 'parse_mode': 'HTML'}).encode()
urllib.request.urlopen('https://api.telegram.org/bot%s/sendMessage' % TOKEN, data=data, timeout=30)
