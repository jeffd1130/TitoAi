import subprocess, os, sys
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
HERE=os.path.dirname(os.path.abspath(__file__))
HEAD='''<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>
@page{size:3.75in 2.25in;margin:0}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'DM Sans',sans-serif}
.card{position:relative;width:360px;height:216px;overflow:hidden;page-break-after:always}
.bb{font-family:'Bebas Neue';font-weight:400;line-height:.9;letter-spacing:.5px}
.badge{position:absolute;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 40%,#1c2a44,#0A0F1E 75%)}
.badge img{position:absolute;width:153.8%;left:-33.5%;top:2.2%}
.ring{position:absolute;border-radius:50%}
.gold{color:#F59E0B}.teal{color:#0D9488}
.k{font-size:5.6pt;font-weight:700;letter-spacing:1px;text-transform:uppercase}
%CSS%
</style></head><body>%BODY%</body></html>'''
def badge(x,y,d,ring='#F59E0B',w=3):
    return (f'<div class="ring" style="left:{x-w-2}px;top:{y-w-2}px;width:{d+2*w+4}px;height:{d+2*w+4}px;border:{w}px solid {ring}"></div>'
            f'<div class="badge" style="left:{x}px;top:{y}px;width:{d}px;height:{d}px"><img src="chibi.png"></div>')
CONTACT=[('Mobile','0998 537 0573','Viber · WhatsApp'),('Email','jeffdelasarmas@gmail.com',''),('IG · TikTok','@tito.aiph',''),('Facebook','Tito AI PH',''),('Website','tito-ai-ph.web.app','')]
def rows(kc,vc,sc):
    out='<div class="rows">'
    for k,v,s in CONTACT:
        out+=f'<span class="k" style="color:{kc}">{k}</span><span class="v" style="color:{vc}">{v}'+(f' <small style="color:{sc}">{s}</small>' if s else '')+'</span>'
    return out+'</div>'
def qr(x,y,size,bg,cap):
    return (f'<div style="position:absolute;left:{x}px;top:{y}px;width:{size+8}px;text-align:center"><div style="background:{bg};padding:4px;border-radius:4px"><img src="qr-navy.svg" style="display:block;width:{size}px;height:{size}px"></div>'
            f'<p style="font-size:5.2pt;line-height:1.2;margin-top:3px;color:{cap}">Scan for the free<br>AI prompt pack</p></div>')
ROWS_CSS='.rows{display:grid;grid-template-columns:auto 1fr;column-gap:8px;row-gap:3px;align-items:baseline}.v{font-size:7.4pt;font-weight:500}.v small{font-size:6pt;font-weight:400}'

D={}
# A — Navy classic
D['a-navy']=('''
.front{background:radial-gradient(220px 160px at 95% 5%,rgba(13,148,136,.38),transparent 70%),radial-gradient(200px 140px at 0% 100%,rgba(245,158,11,.2),transparent 70%),#0A0F1E}
.front .wm{position:absolute;left:132px;top:70px;font-size:44pt;color:#fff}
.front .tl{position:absolute;left:134px;top:128px;font-size:7.4pt;color:#C9D1E0;font-style:italic}
.front .foot{position:absolute;left:30px;right:30px;bottom:26px;display:flex;justify-content:space-between;font-size:6pt;letter-spacing:1.2px;text-transform:uppercase;font-weight:700}
.back{background:#FBF6EC;color:#0A0F1E}
.back .bar{position:absolute;left:0;top:0;bottom:0;width:22px;background:#F59E0B}
.back .info{position:absolute;left:44px;top:30px;width:210px}
.back h1{font-size:28pt}
.back .role{font-size:6.6pt;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;margin-top:3px}
.back .what{font-size:7pt;color:#3A4256;margin:4px 0 10px}
.back .pack{position:absolute;left:44px;bottom:24px;font-size:6.4pt;color:#3A4256}
.back .chibi{position:absolute;right:-6px;bottom:-62px;width:118px}
'''+ROWS_CSS,
'<div class="card front">'+badge(30,64,84)+'<div class="wm bb">TITO <span class="gold">AI PH</span></div><div class="tl">AI Para Sa Ating Lahat</div><div class="foot"><span class="gold">AI consulting · coaching · workshops</span><span style="color:#C9D1E0">@tito.aiph</span></div></div>'
'<div class="card back"><div class="bar"></div><div class="info"><h1 class="bb">Jeff</h1><p class="role teal">Founder · Tito AI PH</p><p class="what">AI for Filipino businesses, in Taglish.</p>'+rows('#B45309','#0A0F1E','#3A4256')+'</div>'+qr(262,62,60,'#FFFFFF','#3A4256')+'</div>')

# B — Cream with waving chibi
D['b-cream']=('''
.front{background:#FBF6EC}
.front .blob{position:absolute;right:-40px;top:-30px;width:230px;height:290px;border-radius:50%;background:#F59E0B}
.front .chibi{position:absolute;right:4px;top:12px;width:150px}
.front .wm{position:absolute;left:30px;top:30px;font-size:46pt;color:#0A0F1E}
.front .wm2{color:#0D9488}
.front .tl{position:absolute;left:31px;top:152px;font-size:7.4pt;font-weight:700;color:#0A0F1E;letter-spacing:1px;text-transform:uppercase}
.front .tl2{position:absolute;left:31px;top:166px;font-size:7pt;color:#3A4256}
.back{background:#0A0F1E;color:#FBF6EC}
.back .info{position:absolute;left:30px;top:28px;right:30px}
.back h1{font-size:28pt}
.back .role{font-size:6.6pt;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;margin:3px 0 12px;color:#F59E0B}
.back .rule{position:absolute;left:30px;right:30px;bottom:44px;height:1px;background:#26304A}
.back .pack{position:absolute;left:30px;bottom:26px;font-size:6.4pt;color:#C9D1E0}
.back .badgewrap{position:absolute;right:30px;top:28px}
'''+ROWS_CSS,
'<div class="card front"><div class="blob"></div><img class="chibi" src="chibi.png"><div class="wm bb">TITO<br><span class="wm2">AI PH</span></div><div class="tl">AI para sa negosyo</div><div class="tl2">Consulting · Coaching · Workshops</div></div>'
'<div class="card back">'+badge(270,28,58)+'<div class="info"><h1 class="bb">Jeff</h1><p class="role">Founder · Tito AI PH</p>'+rows('#2DD4BF','#FBF6EC','#C9D1E0')+'</div>'+qr(263,100,56,'#FBF6EC','#C9D1E0')+'</div>')

# C — Marigold bold
D['c-gold']=('''
.front{background:#F59E0B}
.front .wm{position:absolute;left:0;right:0;top:118px;text-align:center;font-size:40pt;color:#0A0F1E}
.front .tl{position:absolute;left:0;right:0;top:162px;text-align:center;font-size:6.4pt;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#0A0F1E}
.back{background:#fff;color:#0A0F1E}
.back .top{position:absolute;left:0;right:0;top:0;height:12px;background:#0D9488}
.back .bot{position:absolute;left:0;right:0;bottom:0;height:12px;background:#F59E0B}
.back .info{position:absolute;left:30px;top:34px;width:220px}
.back h1{font-size:28pt}
.back .role{font-size:6.6pt;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;margin:3px 0 10px;color:#0D9488}
.back .pack{position:absolute;left:30px;bottom:24px;font-size:6.4pt;color:#3A4256}
.back .side{position:absolute;right:30px;top:34px;bottom:36px;width:1px;background:#E5E7EB}
'''+ROWS_CSS,
'<div class="card front">'+badge(143,30,74,'#0A0F1E',4)+'<div class="wm bb">TITO AI PH</div><div class="tl">AI consulting · coaching · workshops</div></div>'
'<div class="card back"><div class="top"></div><div class="bot"></div>'+badge(272,38,52,'#F59E0B',3)+'<div class="info"><h1 class="bb">Jeff</h1><p class="role">Founder · Tito AI PH</p>'+rows('#B45309','#0A0F1E','#3A4256')+'</div>'+qr(266,100,50,'#FFFFFF','#3A4256')+'</div>')

def run(*a): subprocess.run([C,'--headless=new','--disable-gpu','--hide-scrollbars','--virtual-time-budget=5000',*a],capture_output=True)
for name,(css,body) in D.items():
    html=HEAD.replace('%CSS%',css).replace('%BODY%',body)
    p=f'{HERE}/design-{name}.html'; open(p,'w').write(html)
    run('--no-pdf-header-footer',f'--print-to-pdf={HERE}/tito-ai-card-{name}-print.pdf',f'file://{p}')
    for side,other in (('front','back'),('back','front')):
        t=f'{HERE}/_tmp.html'; open(t,'w').write(html.replace('</style>',f'.{other}{{display:none}}</style>'))
        run('--force-device-scale-factor=3.125','--window-size=360,216',f'--screenshot={HERE}/tito-ai-card-{name}-{side}.png',f'file://{t}')
    os.remove(f'{HERE}/_tmp.html')
print('done')
