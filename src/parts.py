import re
# Fill these in, then run build.py. While one is empty, the pages leave its sentence out.
COLLEGE=''   # shown in the footer of every page
CONTACT=''   # who a participant can turn to, such as a phone number or office
# The contact email is separate: public/js/contact-email.js
APPROVAL=''  # ethics approval number, shown on the consent page
T,A,R,S,L,G,W='#FFC229','#3B1040','#C92E1A','#CDD4D8','#EEF1F2','#1F6B45','#FFFFFF'
H="font-family: Gabarito, 'Trebuchet MS', sans-serif"
PAD="padding: clamp(52px, 7vw, 104px) max(5vw, 20px)"
BOX="max-width: 1240px; margin: 0 auto"
def grid(n,gap='32px'): return f"display: grid; grid-template-columns: repeat(auto-fit, minmax(min({n}px, 100%), 1fr)); gap: {gap}"
def h2(t,c=A,x=''): return f'<h2 style="margin: 0; {H}; font-weight: 700; font-size: clamp(32px, 3.7vw, 52px); line-height: 1.05; letter-spacing: -0.01em; color: {c}; text-wrap: balance; {x}">{t}</h2>'
def h3(t,c=A,s=24): return f'<h3 style="margin: 0; {H}; font-weight: 700; font-size: {s}px; line-height: 1.15; color: {c}">{t}</h3>'
def p(t,c=A,s=17,x=''): return f'<p style="margin: 0; font-size: {s}px; line-height: 1.55; color: {c}; max-width: 62ch; text-wrap: pretty; {x}">{t}</p>'
def btn(t,href,bg=A,fg=W,x=''): return f'<a href="{href}" style="display: inline-flex; align-items: center; justify-content: center; min-height: 52px; box-sizing: border-box; padding: 12px 26px; border-radius: 26px; background: {bg}; color: {fg}; font-weight: 700; font-size: 17px; text-decoration: none; {x}">{t}</a>'
def link(t,href,c=A): return f'<a href="{href}" style="display: inline-flex; align-items: center; min-height: 44px; color: {c}; font-weight: 700; font-size: 17px; text-decoration: underline; text-underline-offset: 5px; text-decoration-thickness: 2px">{t}</a>'
def src(t,c): return f'<p style="margin: 0; font-size: 14px; line-height: 1.45; color: {c}">{t}</p>'
def mark(c,k): return f'<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="16" fill="{c}"/><circle cx="17" cy="17" r="11" fill="none" stroke="{k}" stroke-width="1.5"/><rect x="13" y="9" width="8" height="16" rx="2" fill="{k}"/></svg>'
PAGES=[('Who it affects','people.html'),('The evidence','evidence.html'),('Meal check','meal-check.html'),('Seven meals','seven-meals.html'),('Survey','survey.html'),('Results','results.html')]
def nav(cur,fg=A,mk=(A,T)):
    ls=''.join(f'<a href="{u}" style="display: inline-flex; align-items: center; min-height: 44px; color: {fg}; font-weight: 600; font-size: clamp(14px, 1.2vw, 16px); text-decoration: {"underline" if u==cur else "none"}; text-underline-offset: 7px; text-decoration-thickness: 3px"{" aria-current=\"page\"" if u==cur else ""}>{t}</a>\n' for t,u in PAGES)
    return f'''<nav aria-label="Main" style="padding: 20px max(5vw, 20px)"><div style="{BOX}; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 32px">
<a href="index.html" style="display: inline-flex; align-items: center; gap: 12px; min-height: 44px; {H}; font-weight: 700; font-size: 22px; color: {fg}; text-decoration: none">{mark(*mk)}<span>Distracted Dining</span></a>
<div style="display: flex; flex-wrap: wrap; gap: 0 clamp(11px, 2.4vw, 34px)">
{ls}</div></div></nav>'''
def foot():
    ls=''.join(f'<a href="{u}" style="display: inline-flex; align-items: center; min-height: 44px; color: {W}; font-size: 16px; text-decoration: none">{t}</a>\n' for t,u in PAGES+[('The study','study.html')])
    return f'''<footer style="background: {A}; padding: 56px max(5vw, 20px)"><div style="{BOX}; {grid(260,'36px 56px')}">
<div style="display: flex; flex-direction: column; gap: 14px"><span style="{H}; font-weight: 700; font-size: 26px; color: {T}">Mindless bites, mindful futures</span>{p('An awareness project on smartphones and eating habits, for anyone who eats with a screen nearby. Run by a student research team'+(f' at {COLLEGE}' if COLLEGE else '')+'.',W,16)}</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 24px; align-content: start">{ls}</div>
<div style="display: flex; flex-direction: column; gap: 14px">{p('This site offers general information, not medical advice. If food or eating is causing you distress, please talk to a doctor or a counselling service.'+(f' You can reach us at {CONTACT}.' if CONTACT else ''),W,16)}<div data-needs-email hidden>{p('For more information, write to '+mail(T)+'.',W,16)}</div></div>
</div></footer>'''
# --- illustrations
def comp(x,y,w,h,r=26): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="#A9B4BA"/><rect x="{x+4}" y="{y+7}" width="{w-6}" height="{h-9}" rx="{r-3}" fill="#E3E8EA"/>'
def phone(x,y,rot,w=350,h=176):
    return f'''<g transform="translate({x} {y}) rotate({rot})"><rect x="12" y="16" width="{w}" height="{h}" rx="28" fill="#7C878D"/><rect width="{w}" height="{h}" rx="28" fill="#1A0A1D"/><rect x="11" y="11" width="{w-22}" height="{h-22}" rx="18" fill="#5B1E62"/><path d="M11 {h-70} C {w*.25} {h-120} {w*.4} {h-30} {w*.62} {h-74} S {w*.9} {h-90} {w-11} {h-60} V {h-29} a18 18 0 0 1 -18 18 H29 a18 18 0 0 1 -18 -18 Z" fill="#8A2F86"/><circle cx="{w*.5}" cy="{h*.46}" r="34" fill="#FFFFFF"/><path d="M{w*.5-10} {h*.46-17} L{w*.5+19} {h*.46} L{w*.5-10} {h*.46+17} Z" fill="#C92E1A"/><rect x="30" y="{h-34}" width="{w-60}" height="6" rx="3" fill="#C58BC2"/><rect x="30" y="{h-34}" width="{(w-60)*.7}" height="6" rx="3" fill="#FFC229"/><rect x="{w-104}" y="26" width="72" height="30" rx="15" fill="#C92E1A"/><circle cx="{w-84}" cy="41" r="5" fill="#fff"/><circle cx="{w-68}" cy="41" r="5" fill="#fff"/><circle cx="{w-52}" cy="41" r="5" fill="#fff"/></g>'''
def dal(x,y): return f'<ellipse cx="{x}" cy="{y}" rx="72" ry="58" fill="#C46A08"/><ellipse cx="{x}" cy="{y-3}" rx="68" ry="53" fill="#EE9A1C"/><path d="M{x-40} {y-12} q18 -22 44 -18" stroke="#FFD27A" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="{x+22}" cy="{y+8}" r="6" fill="#1F6B45"/><circle cx="{x+6}" cy="{y+20}" r="5" fill="#1F6B45"/><circle cx="{x-18}" cy="{y+10}" r="5" fill="#C92E1A"/>'
def greens(x,y):
    s=''
    for dx,dy,r,c in [(-40,14,20,'#17553A'),(38,16,-30,'#17553A'),(0,24,70,'#1F6B45'),(-22,-14,-35,'#2F8A58'),(26,-14,30,'#2F8A58'),(0,0,-8,'#4BA36F')]:
        s+=f'<g transform="translate({x+dx} {y+dy}) rotate({r})"><path d="M-34 0 C-18 -28 18 -28 34 0 C18 28 -18 28 -34 0 Z" fill="{c}"/><path d="M-28 0 H28" stroke="#BFE0CB" stroke-width="2.5"/></g>'
    return s
def tomato(x,y,r=34): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#A62112"/><circle cx="{x}" cy="{y}" r="{r-5}" fill="#EE5A42"/>'+''.join(f'<ellipse cx="{x}" cy="{y-r*.42}" rx="{r*.17}" ry="{r*.26}" fill="#FFD9A0" transform="rotate({a} {x} {y})"/>' for a in range(0,360,72))
def roti(x,y): return f'<circle cx="{x+6}" cy="{y+9}" r="82" fill="#B9C3C8"/><circle cx="{x}" cy="{y}" r="82" fill="#D9A25C"/><circle cx="{x}" cy="{y}" r="76" fill="#F0C98B"/><g fill="#C98B45"><ellipse cx="{x-30}" cy="{y-26}" rx="14" ry="9"/><ellipse cx="{x+28}" cy="{y-34}" rx="9" ry="7"/><ellipse cx="{x+34}" cy="{y+18}" rx="15" ry="10"/><ellipse cx="{x-18}" cy="{y+34}" rx="11" ry="7"/><ellipse cx="{x-48}" cy="{y+10}" rx="6" ry="5"/></g>'
def rice(x,y):
    import random; q=random.Random(4)
    s=f'<ellipse cx="{x}" cy="{y+6}" rx="118" ry="78" fill="#C3CCD0"/><ellipse cx="{x}" cy="{y}" rx="116" ry="75" fill="#FFFFFF"/><g fill="#DCE2E5">'
    for _ in range(34):
        a=q.random()*6.283; import math; r=q.random()**.5
        gx,gy=x+math.cos(a)*r*98,y+math.sin(a)*r*60
        s+=f'<ellipse cx="{gx:.0f}" cy="{gy:.0f}" rx="9" ry="3.4" transform="rotate({q.randrange(180)} {gx:.0f} {gy:.0f})"/>'
    return s+'</g>'
def tray(ph,label,style):
    s=f'<svg viewBox="0 0 760 560" role="img" aria-label="{label}" style="{style}">'
    s+='<rect x="34" y="66" width="650" height="470" rx="56" fill="#D99A08"/>' if ph=='hero' else '<rect x="34" y="66" width="650" height="470" rx="56" fill="#164F33"/>'
    s+='<rect x="16" y="40" width="650" height="470" rx="56" fill="#8E9AA1"/><rect x="16" y="36" width="650" height="468" rx="56" fill="#F7F9FA"/><rect x="28" y="48" width="626" height="446" rx="46" fill="#CDD4D8"/>'
    s+=comp(52,72,178,164)+comp(250,72,178,164)+comp(448,72,182,164)+comp(52,256,240,214)+comp(312,256,318,214)
    s+=dal(142,156)+greens(340,154)+tomato(506,134)+tomato(576,146,30)+tomato(538,192,28)+roti(170,362)+rice(472,362)
    if ph=='hero': s+=phone(330,300,-9)
    else: s+='<g transform="translate(700 90)"><rect x="8" y="150" width="16" height="280" rx="8" fill="#164F33"/><ellipse cx="22" cy="80" rx="34" ry="54" fill="#164F33"/><rect x="0" y="130" width="16" height="290" rx="8" fill="#E3E8EA"/><ellipse cx="8" cy="66" rx="34" ry="54" fill="#E3E8EA"/><ellipse cx="8" cy="66" rx="24" ry="43" fill="#CDD4D8"/></g>'
    return s+'</svg>'
# A link to the contact email. js/contact.js fills it in and shows the parts marked data-needs-email.
def mail(c,x=''): return f'<a data-email style="color: {c}; font-weight: 700; text-decoration: underline; text-underline-offset: 4px; overflow-wrap: anywhere; {x}"></a>'
def h1(t,c): return f'<h1 style="margin: 0; {H}; font-weight: 800; font-size: clamp(42px, 5.4vw, 76px); line-height: 1; letter-spacing: -0.02em; color: {c}; text-wrap: balance">{t}</h1>'

OUT={}
def write(name,title,body,desc,scripts=(),noindex=False): OUT[name]=dict(title=title,body=body,desc=desc,scripts=list(scripts),noindex=noindex)
