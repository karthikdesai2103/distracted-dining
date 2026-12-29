from parts import *
from people import art,GROUPS
def bar(l,pct,c,v,fg=W): return f'<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 16px; color: {W}">{l}</span><div style="width: {pct}%; box-sizing: border-box; background: {c}; border-radius: 8px; padding: 12px 16px; {H}; font-weight: 700; font-size: 20px; color: {A}">{v}</div></div>'
def stat(n,t,s): return f'<div style="display: flex; flex-wrap: wrap; gap: 8px 28px; padding: 26px 0; border-top: 2px solid #7A4A80"><span style="{H}; font-weight: 800; font-size: {60 if len(n)<6 else 44}px; line-height: 1; color: {T}; flex: 0 0 170px; white-space: nowrap">{n}</span><div style="flex: 1 1 260px; display: flex; flex-direction: column; gap: 6px">{p(t,W,18)}{src(s,"#DCC6DF")}</div></div>'
def plate(k):
    food={0:'<circle cx="150" cy="150" r="82" fill="#EE9A1C"/><path d="M150 68 A82 82 0 0 1 232 150 L150 150 Z" fill="#1F6B45"/><path d="M150 232 A82 82 0 0 1 68 150 L150 150 Z" fill="#EE5A42"/>',
          1:'<path d="M150 68 A82 82 0 0 1 232 150 L150 150 Z" fill="#1F6B45"/><path d="M150 232 A82 82 0 0 1 91 207 L150 150 Z" fill="#EE5A42"/><g fill="#EE9A1C"><circle cx="112" cy="112" r="7"/><circle cx="128" cy="96" r="5"/><circle cx="182" cy="190" r="6"/></g>',
          2:'<g fill="#EE9A1C"><circle cx="118" cy="168" r="6"/><circle cx="176" cy="122" r="5"/></g><circle cx="160" cy="180" r="4" fill="#1F6B45"/><path d="M104 130 q20 -30 52 -28" stroke="#CDD4D8" stroke-width="8" stroke-linecap="round" fill="none"/>'}[k]
    ph={0:(196,30,14),1:(150,78,14),2:(196,30,14)}[k]
    scr='' if k==2 else ''
    return f'<svg viewBox="0 0 330 300" aria-hidden="true" style="width: 100%; max-width: clamp(220px, 60vw, 330px); height: auto; display: block"><circle cx="160" cy="164" r="130" fill="#CDD4D8"/><circle cx="150" cy="150" r="130" fill="#EEF1F2"/><circle cx="150" cy="150" r="98" fill="#FFFFFF" stroke="#CDD4D8" stroke-width="3"/>{food}<g transform="translate({ph[0]} {ph[1]}) rotate({ph[2]})"><rect x="7" y="9" width="92" height="176" rx="16" fill="#A9B4BA"/><rect width="92" height="176" rx="16" fill="#1A0A1D"/><rect x="7" y="7" width="78" height="162" rx="10" fill="#5B1E62"/><rect x="16" y="20" width="60" height="52" rx="6" fill="#FFC229"/><rect x="16" y="82" width="60" height="7" rx="3" fill="#C58BC2"/><rect x="16" y="96" width="42" height="7" rx="3" fill="#C58BC2"/><rect x="16" y="114" width="60" height="42" rx="6" fill="#C92E1A"/></g></svg>'
def took(k,t,b,s): return f'<div style="display: flex; flex-direction: column; gap: 14px">{plate(k)}{h3(t,A,28)}{p(b)}{src(s,"#6B4A70")}</div>'
def step(t,b): return f'<li style="padding: 20px 0; border-top: 2px solid {A}; display: flex; flex-direction: column; gap: 6px">{h3(t)}{p(b)}</li>'
body=f'''<header style="background: {T}">{nav('index.html')}
<div style="padding: clamp(16px, 2vw, 32px) max(5vw, 20px) clamp(48px, 6vw, 88px)"><div style="{BOX}; {grid(480,'36px 48px')}; align-items: center">
<div style="display: flex; flex-direction: column; gap: 26px">
<h1 style="margin: 0; {H}; font-weight: 800; font-size: clamp(46px, 6.1vw, 88px); line-height: 0.98; letter-spacing: -0.02em; color: {A}">Mindless bites, mindful futures</h1>
{p('When your phone comes to lunch, your attention leaves the plate. See what smartphones do to how much, how fast and how memorably we eat.',A,20,'max-width: 46ch')}
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 26px">{btn('Check your last meal','meal-check.html')}{link('See the evidence','evidence.html')}</div></div>
{tray('hero','A steel canteen tray of dal, greens, tomato and flatbread, with a phone playing a video on top of the rice','width: 100%; height: auto; display: block')}
</div></div></header>
<section style="background: {A}; {PAD}"><div style="{BOX}; {grid(460,'48px 80px')}">
<div style="display: flex; flex-direction: column; gap: 30px">{h2('People ate about 15% more with a phone in hand',W)}
<div style="display: flex; flex-direction: column; gap: 18px">{bar('Eating with no distraction',87,W,'100')}{bar('Eating while using a smartphone',100,T,'About 115')}</div>
{p('Calories eaten, with the undistracted meal set to 100. Reading a magazine had a similar effect, so the culprit looks like distraction, whatever its source.',W)}
{src('Gonçalves et al., 2019. Laboratory study of 62 adults.','#DCC6DF')}</div>
<div style="display: flex; flex-direction: column">
{stat('27%','of young adults’ meals involved a smartphone in a week of tracking.','Yong et al., 2021. 1,140 meals.')}
{stat('2.15×','the odds of obesity among fast eaters compared with slow eaters. This is a link, not proof of cause.','Ohkuma et al., 2015. Review of 23 studies.')}
{stat('40 of 55','parents and carers used a phone or tablet while eating out with children.','Radesky et al., 2014. Observed in fast food restaurants.')}
</div></div></section>
<section style="background: {W}; {PAD}"><div style="{BOX}; display: flex; flex-direction: column; gap: 48px">
{h2('What a screen takes from a meal',A,'max-width: 16ch')}
<div style="{grid(300,'48px 56px')}">
{took(0,'Your attention','Fullness is easy to miss when you are watching something else. Across lab studies, distracted people ate more during the meal itself.','Robinson et al., 2013')}
{took(1,'Your pace','Gut signals that say “enough” take time to build. People who eat more slowly tend to take in less energy, though they feel just as hungry at the end.','Robinson et al., 2014')}
{took(2,'Your memory','The brain keeps a record of meals. Distraction may blur it, and people who ate distracted went on to eat more later.','Parent, 2016; Robinson et al., 2013')}
</div></div></section>
<section style="background: {T}; {PAD}"><div style="{BOX}; display: flex; flex-direction: column; gap: 44px"><div style="{grid(440,'20px 80px')}; align-items: end">{h2('Who is at your table?')}{p('Screens at meals look different at six, twenty-six and seventy-six. Find what matters for you.',A,19)}</div>
<div style="{grid(150,'18px')}">'''+''.join(f'<a href="people.html#{i}" style="background: {W}; border-radius: 24px; padding: 18px 18px 22px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px; text-decoration: none; color: {A}">{art(i)}<span style="{H}; font-weight: 700; font-size: 23px; line-height: 1.15">{n}</span><span style="font-size: 16px; line-height: 1.45">{b}</span></a>' for i,n,b in GROUPS)+f'''</div></div></section>
<section style="background: {R}; {PAD}"><div style="{BOX}; {grid(440,'36px 80px')}; align-items: center">
<div style="display: flex; flex-direction: column; gap: 22px">{h2('Can you remember your last bite?',W)}{p('Five quick questions about the last meal you ate. There is no score and no calorie count, and your answers stay on your device.',W,19)}</div>
<div style="background: {W}; border-radius: 28px; padding: clamp(24px, 3vw, 40px); display: flex; flex-direction: column; gap: 18px">{h3('Where was your phone while you ate?',A,26)}
<div style="display: flex; flex-direction: column; gap: 10px">'''+''.join(f'<a href="meal-check.html" style="display: flex; align-items: center; min-height: 52px; box-sizing: border-box; padding: 12px 20px; border-radius: 14px; background: {L}; color: {A}; font-weight: 600; font-size: 17px; text-decoration: none">{o}</a>' for o in ['Out of sight','On the table','In my hand or propped up'])+f'''</div></div></div></section>
<section style="background: {W}; {PAD}"><div style="{BOX}; {grid(440,'40px 80px')}">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 24px">{h2('Try one meal with the phone away')}{p('You do not need to give up your phone. Start with one meal today and notice what changes.',A,19)}{btn('Start the seven meals','seven-meals.html',G)}</div>
<ol style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column">
{step('Park it','Leave your phone in your bag or across the room, on silent.')}
{step('Look first','Take one good look at the plate before the first bite.')}
{step('Slow down','Put the spoon down between bites. Aim for twenty minutes.')}
{step('Check in','Halfway through, ask yourself how full you feel.')}
</ol></div></section>
<section style="background: {S}; {PAD}"><div style="{BOX}; {grid(440,'36px 80px')}; align-items: center">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 22px">{h2('Most of this evidence comes from labs. Tell us about your real meals.')}{p('Our survey asks adults of every age about their phone, how fast they eat and when they feel full.',A,19)}<div style="display: flex; flex-wrap: wrap; gap: 12px 26px; align-items: center">{btn('Take the survey','survey.html',R)}{link('See the results','results.html')}</div></div>
<ol style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column">
{step('Agree to take part','It is voluntary, and you can stop at any point.')}{step('Tell us about you','Your age and which group fits you. Your name is optional.')}{step('Answer the questions','Your phone habits, your appetite and your attention. It takes about 5 minutes.')}</ol>
</div></section>
{foot()}'''
write('index.html','Distracted Dining: mindless bites, mindful futures',body,'What smartphones do to how much, how fast and how memorably we eat, with evidence, tips for every age and a short survey.')
