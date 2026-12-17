import subprocess, os
D=os.path.dirname(os.path.abspath(__file__)); S=D+'/src'; O=D+'/out'
CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
base='''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Bebas;src:url(BebasNeue-Regular.ttf)}
*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden}
body{background:#0A0F1E;color:#FFF7E8;font-family:Arial,Helvetica,sans-serif;position:relative}
.b{font-family:Bebas;letter-spacing:1px;line-height:.95}
.gold{color:#F59E0B}.teal{color:#2DD4BF}.cream{color:#FFF7E8}
.logo{position:absolute;left:70px;top:90px;display:flex;align-items:center;gap:18px;font:34px Bebas;letter-spacing:2px}
.logo img{width:70px}
.pill{display:inline-block;background:#F59E0B;color:#0A0F1E;border-radius:16px;padding:14px 30px 8px;font:64px Bebas}
</style></head><body>%s</body></html>'''
def cover(name, inner, ring):
    return base % f'''<div style="position:absolute;left:140px;top:560px;width:800px;height:800px;border-radius:50%;border:34px solid {ring};overflow:hidden;background:#0A0F1E;display:flex;align-items:center;justify-content:center;position:absolute">{inner}</div>'''
face=lambda img,dy: f'<img src="{img}" style="position:absolute;width:1200px;left:-314px;top:{dy}px">'
logo='<img src="logo-icon.png" style="width:560px">'
pages={
 'cover-1-libre-pack': cover('',f'{logo}','#F59E0B'),
 'cover-2-class-waitlist': cover('',f'{logo}','#0D9488'),
 'cover-3-guro': cover('',face('tito-ai-chibi-teach.png',20),'#F59E0B'),
 'cover-4-trabaho-bpo': cover('',face('tito-ai-chibi-wave.png',40),'#0D9488'),
 'story-pack-1': base % '''<div class="logo"><img src="logo-icon.png">TITO AI</div>
<div style="position:absolute;left:70px;right:70px;top:260px"><div class="pill">LIBRE</div>
<div class="b" style="font-size:190px;margin-top:40px">10 AI PROMPTS<br><span class="gold">PARA SA TRABAHO</span></div>
<div style="font-size:46px;line-height:1.35;margin-top:40px">Copy-paste lang sa libreng ChatGPT, Gemini o Claude.<br>Para sa guro, BPO, VA, nanay at negosyante.</div></div>
<img src="tito-ai-chibi-wave.png" style="position:absolute;right:-20px;bottom:-40px;width:470px">''',
 'story-pack-2': base % '''<div class="logo"><img src="logo-icon.png">TITO AI</div>
<div style="position:absolute;left:70px;right:70px;top:280px"><div class="b gold" style="font-size:130px">ANO ANG LAMAN?</div>
<div style="margin-top:50px;display:flex;flex-direction:column;gap:34px;font-size:44px;line-height:1.3">
<div><b class="teal">GURO</b><br>Quiz mula sa lesson mo · Lesson plan sa 1 minuto</div>
<div><b class="teal">BPO AT OFFICE</b><br>Sagot sa galit na customer · Notes → action items · Email sa boss · Weekly report</div>
<div><b class="teal">MALIIT NA NEGOSYO</b><br>Caption para sa paninda · Sagot sa Messenger</div>
<div><b class="teal">TRABAHO AT CAREER</b><br>Resume na hindi nag-iimbento · Interview practice</div></div>
<div style="margin-top:60px;font-size:40px;color:#ffffffb0">Kasama ang 3-step check bago mo gamitin ang sagot ng AI.</div></div>''',
 'story-pack-3': base % '''<div class="logo"><img src="logo-icon.png">TITO AI</div>
<div style="position:absolute;left:70px;right:70px;top:420px;text-align:center"><div class="b" style="font-size:170px">KUNIN MO NA</div>
<div class="b gold" style="font-size:120px;margin-top:20px">LIBRE 'TO</div>
<div style="margin:90px auto 0;width:820px;height:230px;border:6px dashed #F59E0B;border-radius:30px;display:flex;align-items:center;justify-content:center;font:bold 64px Arial">bit.ly/titoaipack</div>
<div style="font-size:46px;margin-top:70px;line-height:1.4">I-tap ang link sa bio<br>o i-comment ang <b class="gold">PACK</b> sa kahit anong post 👇</div></div>''',
 'story-class-1': base % '''<div class="logo"><img src="logo-icon.png">TITO AI</div>
<div style="position:absolute;left:70px;right:70px;top:320px"><div class="pill" style="background:#0D9488;color:#fff">PAPARATING</div>
<div class="b" style="font-size:200px;margin-top:40px">ONLINE CLASS<br><span class="gold">SA JANUARY</span></div>
<div style="font-size:48px;line-height:1.4;margin-top:50px">AI para sa totoong trabaho, sa Taglish.<br>Step by step, kasama si Tito AI.</div></div>
<img src="tito-ai-chibi-teach.png" style="position:absolute;right:-20px;bottom:-40px;width:470px">''',
 'story-class-2': base % '''<div class="logo"><img src="logo-icon.png">TITO AI</div>
<div style="position:absolute;left:70px;right:70px;top:420px;text-align:center"><div class="b" style="font-size:170px">SUMALI SA<br><span class="teal">WAITLIST</span></div>
<div style="font-size:46px;margin-top:50px;line-height:1.4">Ikaw ang unang makakaalam ng petsa.<br>Nasa parehong form ng libreng prompt pack.</div>
<div style="margin:80px auto 0;width:820px;height:230px;border:6px dashed #2DD4BF;border-radius:30px;display:flex;align-items:center;justify-content:center;font:bold 64px Arial">bit.ly/titoaipack</div></div>''',
}
for n,h in pages.items():
    p=f'{S}/{n}.html'; open(p,'w').write(h)
    subprocess.run([CH,'--headless','--disable-gpu','--hide-scrollbars','--window-size=1080,1920',f'--screenshot={O}/{n}.png',p],capture_output=True)
print(sorted(os.listdir(O)))
