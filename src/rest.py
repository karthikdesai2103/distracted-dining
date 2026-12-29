from parts import *
def h1(t,c): return f'<h1 style="margin: 0; {H}; font-weight: 800; font-size: clamp(42px, 5.4vw, 76px); line-height: 1; letter-spacing: -0.02em; color: {c}; text-wrap: balance">{t}</h1>'
def head(bg,cur,left,right,fg=A,mk=(A,T)): return f'''<header style="background: {bg}">{nav(cur,fg,mk)}<div style="padding: clamp(24px, 3vw, 48px) max(5vw, 20px) clamp(52px, 6vw, 88px)"><div style="{BOX}; {grid(480,'36px 80px')}; align-items: center"><div style="display: flex; flex-direction: column; gap: 24px">{left}</div>{right}</div></div></header>'''
# ---------- Evidence
def ev(q,find,kind,cant,cite):
    return f'''<article style="border-top: 2px solid {A}; padding: 36px 0 44px; {grid(330,'20px 48px')}">
<div style="display: flex; flex-direction: column; gap: 10px">{h3(q,A,28)}{src(cite,'#6B4A70')}</div>
<div style="display: flex; flex-direction: column; gap: 6px">{h3('What was found',G,17)}{p(find)}{src(kind,'#6B4A70')}</div>
<div style="display: flex; flex-direction: column; gap: 6px">{h3('What it cannot tell us',R,17)}{p(cant)}</div></article>'''
steps=[('Attention drifts','You watch the screen, so fullness is easier to miss.'),('The meal blurs','Your brain may store a weaker record of what you ate.'),('The next meal grows','With less memory of lunch, you may eat more later.')]
chain=''.join(f'<li style="display: flex; gap: 20px; align-items: flex-start"><span style="flex: 0 0 56px; height: 56px; border-radius: 50%; background: {c}; display: flex; align-items: center; justify-content: center; {H}; font-weight: 800; font-size: 26px; color: {A}">{i+1}</span><div style="display: flex; flex-direction: column; gap: 4px">{h3(a,W,26)}{p(b,W,18)}</div></li>' for i,((a,b),c) in enumerate(zip(steps,[T,'#F29A6B','#E3B7E5'])))
refs=[('Gonçalves RFDM et al. Smartphone use while eating increases caloric ingestion. Physiol Behav. 2019;204:93-99.','10.1016/j.physbeh.2019.02.021'),
('Ohkuma T et al. Association between eating rate and obesity: a systematic review and meta-analysis. Int J Obes. 2015;39(11):1589-96.','10.1038/ijo.2015.96'),
('Leow MQH et al. The relationship between smartphone addiction and sleep among medical students. PLoS One. 2023;18(9):e0290724.','10.1371/journal.pone.0290724'),
('Robinson E et al. Eating attentively: a systematic review and meta-analysis of the effect of food intake memory and awareness on eating. Am J Clin Nutr. 2013;97(4):728-42.','10.3945/ajcn.112.045245'),
('Robinson E et al. A systematic review and meta-analysis examining the effect of eating rate on energy intake and hunger. Am J Clin Nutr. 2014. PMID 24847856.',''),
('Kokkinos A et al. Eating slowly increases the postprandial response of the anorexigenic gut hormones, peptide YY and glucagon-like peptide-1. J Clin Endocrinol Metab. 2010;95(1):333-337. PMID 19875483.',''),
('Parent MB. Cognitive control of meal onset and meal size: role of dorsal hippocampal-dependent episodic memory. Physiol Behav. 2016;162:112-9.','10.1016/j.physbeh.2016.03.036'),
('Yong JYY et al. Meal-time smartphone use in an obesogenic environment: two longitudinal observational studies. JMIR Mhealth Uhealth. 2021;9(5):e22929.','10.2196/22929'),
('Avery A et al. Associations between children’s diet quality and watching television during meal or snack consumption: a systematic review. Matern Child Nutr. 2017;13(4):e12428.',''),
('Radesky JS et al. Patterns of mobile device use by caregivers and children during meals in fast food restaurants. Pediatrics. 2014. PMID 24616357.',''),
('Oldham-Cooper RE et al. Playing a computer game during lunch affects fullness, memory for lunch, and later snack intake. Am J Clin Nutr. 2011.',''),
('Dwyer RJ et al. Smartphone use undermines enjoyment of face-to-face social interactions. J Exp Soc Psychol. 2018.',''),
('Wyman C et al. Associations between nutritional and physical outcomes of community-dwelling older adults eating alone versus with others: a systematic review. Appetite. 2025.','10.1016/j.appet.2025.108327')]
rl=''.join(f'<li style="font-size: 16px; line-height: 1.5; color: {A}; padding-left: 6px">{t}'+(f' <a href="https://doi.org/{d}" style="color: {A}">doi.org/{d}</a>' if d else '')+'</li>' for t,d in refs)
body=head(A,'evidence.html',h1('What we know, and what we do not',W)+p('Phones at the table are easy to blame. Here is what each study measured, and where the evidence runs out.',W,20),
 f'<ol style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 28px">{chain}</ol>',W,(T,A))+f'''
<main style="{PAD}"><div style="{BOX}">
<div style="display: flex; flex-direction: column; gap: 16px; padding-bottom: 48px">{h2('Six questions researchers have asked')}</div>
{ev('Do people eat more with a phone?','Calorie intake was about 15% higher while using a smartphone, and similar while reading a magazine.','Laboratory experiment, 62 adults','Whether the same thing happens in a canteen or at home, where nobody is weighing the food.','Gonçalves et al., 2019')}
{ev('Does distraction affect the next meal?','Distracted eating raised intake during the meal, and raised later intake even more.','Review of 24 experiments','Later intake was tested in only four studies, and results depend on the type of distraction.','Robinson et al., 2013')}
{ev('Does eating slowly help?','Slower eating went with lower energy intake than faster eating.','Review of 22 studies','It did not change how hungry people felt at the end of the meal.','Robinson et al., 2014')}
{ev('What do gut hormones do?','PYY and GLP-1, which signal fullness, rose more after a 30-minute meal than a 5-minute one.','Crossover trial, 17 men','Ghrelin, the hunger hormone, did not differ, and the study was very small.','Kokkinos et al., 2010')}
{ev('Is fast eating linked to obesity?','Fast eaters had 2.15 times the odds of obesity compared with slow eaters.','Review of 23 studies','Which comes first. These studies show a link, not a cause.','Ohkuma et al., 2015')}
{ev('How common are phones at meals?','Young adults used a phone at about 27% of meals, mostly for messaging and social media.','One week of tracking, 1,140 meals','It found no evidence that using a phone more often at meals raised the risk of obesity.','Yong et al., 2021')}
</div></main>
<section style="background: {T}; {PAD}"><div style="{BOX}; {grid(440,'32px 80px')}; align-items: center">{h2('The gap: everyday meals, eaten by everyone else')}<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 22px">{p('Most of these studies watched adults in a lab. Few have asked people of different ages about ordinary meals, which is what our survey does.',A,19)}{btn('Take the survey','survey.html')}</div></div></section>
<section style="background: {L}; {PAD}"><div style="{BOX}; display: flex; flex-direction: column; gap: 28px">{h2('References')}<ol style="margin: 0; padding-left: 24px; {grid(480,'18px 64px')}">{rl}</ol></div></section>
{foot()}'''
write('evidence.html','The evidence',body,'What studies have measured about phones and eating, and what they cannot tell us.')
# ---------- Meal check
CMP=[(52,72,178,164),(250,72,178,164),(448,72,182,164),(52,256,240,214),(312,256,318,214)]
foods=[dal(142,156),greens(340,154),tomato(506,134)+tomato(576,146,30)+tomato(538,192,28),roti(170,362),rice(472,362)]
def dark(x,y,w,h):
    cx,cy=x+w/2,y+h/2+2
    return f'<rect x="{x+4}" y="{y+7}" width="{w-6}" height="{h-9}" rx="23" fill="#5B1E62"/><circle cx="{cx}" cy="{cy}" r="30" fill="#FFFFFF"/><path d="M{cx-9} {cy-15} L{cx+17} {cy} L{cx-9} {cy+15} Z" fill="#C92E1A"/>'
sv='<svg viewBox="0 0 690 530" role="img" aria-label="A canteen tray. Each answer fills one compartment, with food or with a phone screen." style="width: 100%; height: auto; display: block"><rect x="34" y="56" width="650" height="468" rx="56" fill="#8E2010"/><rect x="16" y="40" width="650" height="470" rx="56" fill="#8E9AA1"/><rect x="16" y="36" width="650" height="468" rx="56" fill="#F7F9FA"/><rect x="28" y="48" width="626" height="446" rx="46" fill="#CDD4D8"/>'
for i,c in enumerate(CMP): sv+=comp(*c)+f'<g class="gone" data-food="{i}">{foods[i]}</g><g class="gone" data-screen="{i}">{dark(*c)}</g>'
sv+='</svg>'
QS=[('Where was your phone?',['Out of sight','On the table','In my hand or propped up']),('What did you do with it?',['Nothing','Checked it once or twice','Scrolled, watched or messaged']),('How long did the meal take?',['More than 20 minutes','10 to 20 minutes','Less than 10 minutes']),('Can you recall how the last bite tasted?',['Yes, clearly','Roughly','Not at all']),('What made you stop eating?',['I felt comfortably full','The plate was empty','The video ended or I had to go'])]
qs=''.join(f'<fieldset class="q"><legend>{t}</legend><div class="opts">'+''.join(f'<label class="opt"><input type="radio" name="m{i}" value="{j}"><span>{o}</span></label>' for j,o in enumerate(os))+'</div></fieldset>' for i,(t,os) in enumerate(QS))
body=f'''<header style="background: {R}">{nav('meal-check.html',W,(W,R))}<div style="padding: clamp(24px, 3vw, 48px) max(5vw, 20px) clamp(52px, 6vw, 80px)"><div style="{BOX}; {grid(480,'36px 80px')}; align-items: center"><div style="display: flex; flex-direction: column; gap: 24px">{h1('What was on your last tray?',W)}{p('Answer five questions about the last meal you ate. Each one fills a space on the tray, with food if you were there for it, or with a screen if you were not.',W,20)}{p('This is a prompt for reflection. It is not a medical or validated test.',W,16)}</div>{sv}</div></div></header>
<main style="{PAD}"><div style="{BOX}; display: flex; flex-wrap: wrap; gap: 48px 80px; align-items: flex-start">
<div style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 44px">
{qs}
</div>
<aside aria-live="polite" style="flex: 1 1 340px; min-width: 0; background: {L}; border-radius: 28px; padding: clamp(24px, 3vw, 36px); box-sizing: border-box; display: flex; flex-direction: column; gap: 22px">
{h3('What your answers suggest',A,28)}
<p style="margin: 0; font-size: 17px; line-height: 1.5; font-weight: 600; color: {A}"><span data-done>0</span> of 5 answered</p>
<div data-notes class="notes"><p>Answer a question and a note about it appears here.</p></div>
{btn('Try a phone-free meal','seven-meals.html',G)}
<button type="button" data-clear style="min-height: 48px; border: 2px solid {A}; border-radius: 24px; background: {W}; color: {A}; font-family: inherit; font-weight: 700; font-size: 16px; cursor: pointer">Clear my answers</button>
</aside></div></main>
{foot()}'''
write('meal-check.html','Meal check',body,'Five quick questions about your last meal. No score, no calorie count, and your answers stay on your device.',['meal-check.js'])
# ---------- Seven meals
tent=f'''<svg viewBox="0 0 520 400" role="img" aria-label="A folded table card reading: This table is phone-free until the plates are empty" style="width: 100%; max-width: 560px; height: auto; display: block"><ellipse cx="276" cy="352" rx="230" ry="26" fill="#A9B4BA"/><path d="M420 60 L486 340 L440 352 L400 80 Z" fill="#C98F06"/><path d="M78 60 H420 L448 348 H50 Z" fill="{T}"/><path d="M78 60 H420 L421 70 H77 Z" fill="#FFE08F"/><g transform="translate(250 124)"><circle r="42" fill="{A}"/><circle r="30" fill="none" stroke="{T}" stroke-width="3"/><rect x="-10" y="-19" width="20" height="38" rx="5" fill="{T}"/><path d="M-34 30 L34 -30" stroke="{R}" stroke-width="8" stroke-linecap="round"/></g><text x="250" y="222" text-anchor="middle" font-family="Gabarito, sans-serif" font-weight="800" font-size="29" fill="{A}">This table is phone-free</text><text x="250" y="258" text-anchor="middle" font-family="Gabarito, sans-serif" font-weight="800" font-size="29" fill="{A}">until the plates are empty</text><text x="250" y="300" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="600" font-size="18" fill="{A}">Mindless bites, mindful futures</text></svg>'''
MS=[('Bag it','Phone on silent and out of sight before you sit down.'),('Look first','Name three colours on your plate before the first bite.'),('Spoon down','Rest your spoon between bites for the first five minutes.'),('Halfway check','Pause at half a plate and ask how full you feel.'),('Eat together','Invite a friend and stack both phones out of reach.'),('Taste one thing','Pick one item and describe its flavour to yourself.'),('Remember it','An hour later, list everything that was on your plate.')]
meals=''.join(f'<button type="button" class="meal" data-meal="{i}" aria-pressed="false"><span class="top"><b>{i+1}</b><svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20"/><path d="M13 23 L20 30 L32 15"/></svg></span><span><strong>{t}</strong><small>{b}</small></span></button>' for i,(t,b) in enumerate(MS))
body=head(G,'seven-meals.html',h1('Seven meals, phone away',W)+p('One small thing to try at each meal. Seven meals in a row or seven across a month, it all counts.',W,20)+f'<p style="margin: 0; {H}; font-weight: 700; font-size: 28px; color: {T}"><span data-done>0</span> of 7 meals done</p>',tray('green','A steel canteen tray filled with dal, greens, tomato, flatbread and rice, with a spoon beside it and no phone','width: 100%; height: auto; display: block'),W,(T,G))+f'''
<main style="{PAD}"><div style="{BOX}; display: flex; flex-direction: column; gap: 40px">{h2('Mark each meal as you go')}
<div style="{grid(270,'20px')}">{meals}
<div style="min-height: 250px; box-sizing: border-box; padding: 24px; border-radius: 24px; background: {T}; display: flex; flex-direction: column; justify-content: space-between; gap: 18px">{h3('Missed one? Pick up at the next meal.',A,28)}{p('Phones are part of daily life. The aim is to notice, not to be perfect.',A,16)}</div></div>
</div></main>
<section style="background: {S}; {PAD}"><div style="{BOX}; {grid(440,'40px 80px')}; align-items: center">{tent}<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 22px">{h2('Bring it to your table')}{p('Print the table card, fold it and leave it in a canteen, an office kitchen or at home. It is an invitation, so nobody has to join in.',A,19)}<a class="big-link" href="table-card.pdf" download data-download="The table card">Download the table card</a></div></div></section>
{foot()}'''
write('seven-meals.html','Seven meals',body,'Seven phone-free meals, with one small thing to try at each, and a table card to print.',['seven-meals.js'])
# ---------- Study
def li(xs,c): return '<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column">'+''.join(f'<li style="padding: 16px 0; border-top: 2px solid {c}; font-size: 18px; line-height: 1.45; color: {A}">{x}</li>' for x in xs)+'</ul>'
def fact(a,b): return f'<div style="display: flex; flex-direction: column; gap: 4px; padding: 18px 0; border-top: 2px solid {A}"><dt style="font-size: 16px; color: {A}">{a}</dt><dd style="margin: 0; {H}; font-weight: 700; font-size: 26px; line-height: 1.15; color: {A}">{b}</dd></div>'
def obj(a,b,c): return f'<div style="display: flex; flex-direction: column; gap: 10px; border-top: 2px solid #7A4A80; padding-top: 24px">{h3(a,T,26)}{p(b,W)}{src(c,"#DCC6DF")}</div>'
form=['Introduction','Informed consent','About you','Smartphone Addiction Scale, short version','Adult Eating Behaviour Questionnaire','Mindful Eating Questionnaire']
fl=''.join(f'<li style="flex: 1 1 170px; min-width: 0; background: {W}; border-radius: 20px; padding: 22px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px; min-height: 150px"><span style="{H}; font-weight: 800; font-size: 32px; line-height: 1; color: {R}">{i+1}</span><span style="font-weight: 600; font-size: 17px; line-height: 1.3; color: {A}">{x}</span></li>' for i,x in enumerate(form))
body=head(S,'study.html',h1('Do phones change how students eat?',A)+p('The research behind this site starts with one group: undergraduate medical students. We are studying their phone use during meals, eating rate and satiety.',A,20)+f'<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 26px">{btn("Take part in the study","survey.html",R)}</div>'+src('Opens the survey on this site. Data collection has not finished, so there are no results to report yet.',A),
f'<dl style="margin: 0">{fact("Study type","Cross-sectional, observational")}{fact("Who","Undergraduate medical students, 18 and over")}{fact("Target sample","428 students")}{fact("How","One online questionnaire")}</dl>')+f'''
<section style="background: {A}; {PAD}"><div style="{BOX}; display: flex; flex-direction: column; gap: 48px">{h2('Four things we want to find out',W)}<div style="{grid(440,'40px 64px')}">
{obj('How attached are students to their phones?','We assess the extent of smartphone addiction.','Smartphone Addiction Scale, short version (SAS-SV)')}
{obj('Does phone use go with eating rate?','We compare the two across demographic groups.','Within selected demographic characteristics')}
{obj('Does phone use go with satiety?','We look at phone use alongside fullness and slowness in eating.','Adult Eating Behaviour Questionnaire (AEBQ-SR and AEBQ-SE)')}
{obj('How mindful are students while eating?','We relate mindful eating to mindful smartphone use.','Mindful Eating Questionnaire (MEQ)')}
</div></div></section>
<section id="join" style="{PAD}"><div style="{BOX}; display: flex; flex-direction: column; gap: 40px">{h2('Can you take part?')}<div style="{grid(440,'40px 80px')}">
<div style="display: flex; flex-direction: column; gap: 18px">{h3('Yes, if you',G,28)}{li(['are an undergraduate medical student','are at least 18 years old','own and regularly use a smartphone','agree to take part voluntarily'],G)}</div>
<div style="display: flex; flex-direction: column; gap: 18px">{h3('Not this time, if you',R,28)}{li(['have been diagnosed with an eating disorder','take medication that affects appetite, swallowing or gastric motility','are fasting, for religious or other reasons, during the study period'],R)}</div>
</div></div></section>
<section style="background: {T}; {PAD}"><div style="{BOX}; display: flex; flex-direction: column; gap: 40px"><div style="{grid(440,'24px 80px')}">{h2('One form, six short sections')}{p('Taking part is your choice, and your identity stays confidential.',A,19)}</div><ol style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 16px">{fl}</ol></div></section>
<section style="{PAD}"><div style="{BOX}; {grid(440,'24px 80px')}">{h2('What the findings could support')}{p('Lifestyle counselling, student wellness programmes and campus ideas such as phone-free mealtimes, which would need to be tested first. Because this study takes one snapshot in time, it can show patterns but cannot prove that phones cause them.',A,19)}</div></section>
<section id="contact" data-needs-email hidden style="background: {S}; {PAD}"><div style="{BOX}; {grid(440,'24px 80px')}">{h2('Want to know more?')}<div style="display: flex; flex-direction: column; gap: 14px">{p('Write to the study team for more information about the study or this website.',A,19)}{p(mail(A),A,24)}</div></div></section>
{foot()}'''
write('study.html','The study',body,'A cross-sectional study of smartphone use, eating rate and satiety among undergraduate medical students.')
