# The survey, results, research and not-found pages.
from parts import *
def h1(t,c): return f'<h1 style="margin: 0; {H}; font-weight: 800; font-size: clamp(42px, 5.4vw, 76px); line-height: 1; letter-spacing: -0.02em; color: {c}; text-wrap: balance">{t}</h1>'
def top(bg,cur,title,text): return f'''<header style="background: {bg}">{nav(cur)}<div style="padding: clamp(20px, 2.4vw, 36px) max(5vw, 20px) clamp(40px, 4.4vw, 64px)"><div style="{BOX}; {grid(480,'20px 80px')}; align-items: end">{h1(title,A)}{p(text,A,20)}</div></div></header>
<div data-practice class="practice" hidden><p style="{BOX}"></p></div>'''
SCRIPTS=['firebase-config.js','survey-questions.js','summary.js','store.js','ui.js']
# ---------- Survey
def step(i,title,intro,inner): return f'<section data-step="{i}" hidden><h2 tabindex="-1">{title}</h2><p class="intro">{intro}</p>{inner}</section>'
facts=''.join(f'<li{" data-needs-email hidden" if "data-email" in b or a=="Changing your mind" else ""}><strong>{a}</strong><p>{b}</p></li>' for a,b in [
('What this is about','This study looks at how using a smartphone during meals relates to eating rate and satiety. It takes about 5 minutes.'),
('It is your choice','Taking part is voluntary. You can stop at any time before you press “Finish the survey”, and nothing is saved until then.'),
('Every question needs an answer','Three questions check whether you can take part. We never save your answers to those three.'),
('Your name is up to you','You can leave your name and email, or keep both blank. We store them apart from your answers. Only the study team can match the two, and we never show them on this website.'),
('How we use it','Your answers are used only for research. This website shows them only as totals for groups of 10 people or more.'),
('Changing your mind','If you leave your email, you can write to us later and we will delete your answers and details. If you do not, we cannot tell which answers are yours.'),
('Questions first?',f'Write to the study team at {mail(A)}.')]+([('Ethics approval',f'This study was approved under number {APPROVAL}.')] if APPROVAL else []))
CONTACT_FIELDS='''<fieldset id="contact" class="q"><legend>Who are you? <span data-optional>(optional)</span></legend><p class="hint">Only the study team can see this. They may use it to contact you about the study.</p><div class="contact"><label for="p-name">Name<input id="p-name" type="text" autocomplete="name" maxlength="100"></label><label for="p-email">Email<input id="p-email" type="email" autocomplete="email" maxlength="200"></label></div></fieldset>'''
F=lambda n: f'<div data-fields="{n}" class="fields"></div>'
steps=[step(0,'Before you start','You are invited to take part in “Distracted Dining: Association Between Smartphone Use During Meals, Eating Rate and Satiety”.',f'<ul class="facts">{facts}</ul><label class="agree"><input type="checkbox" id="agree"><span>I am 18 or older. I provide my consent and confirm that I am taking part in this study voluntarily.</span></label>'),
step(1,'About you','This helps us compare groups fairly.',CONTACT_FIELDS+F('about')),
step(2,'Can you take part?','We ask because medicines and eating disorders can change appetite. These answers are not saved.',F('checks')),
step(3,'Your phone','Choose the answer that fits you best.',F('phone')),
step(4,'Your appetite','Think about how you usually eat.',F('appetite')),
step(5,'Your attention','Think about how you usually eat.',F('mindful')),
step(6,'Thank you for taking part','Your answers join everyone else’s as totals. If you left your name or email, only the study team can see it.',f'<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px 26px">{btn("See the results","results.html")}{link("Try a phone-free meal","seven-meals.html")}</div>'+p('If any question here brought up worries about food or eating, please talk to a doctor or a counselling service.'+(f' You can reach us at {CONTACT}.' if CONTACT else ''),A,17))]
prog=''.join(f'<li><b>{i+1}</b><span>{t}</span></li>' for i,t in enumerate(['Your consent','About you','Can you take part?','Your phone','Your appetite','Your attention','Finish']))
body=top(T,'survey.html','How do you really eat?','It takes about 5 minutes. There are no right answers, so please answer honestly.')+f'''
<main id="main" style="padding: clamp(40px, 5vw, 80px) max(5vw, 20px) clamp(52px, 7vw, 104px)"><div style="{BOX}">
<noscript><p>The survey needs JavaScript. Please turn it on in your browser and reload the page.</p></noscript>
<div id="survey-message" class="message" aria-live="polite" hidden></div>
<div id="survey-area" class="survey" hidden><ol class="progress" aria-label="Progress">{prog}</ol>
<form id="survey" novalidate>{"".join(steps)}
<div class="steps-nav"><button type="button" id="back">Back</button><button type="submit" id="next" class="main">Continue</button><span id="hint" role="status"></span></div></form></div>
</div></main>
{foot()}'''
write('survey.html','Take the survey',body,'A short survey for adults about your phone, your appetite and how you eat.',SCRIPTS+['survey.js'])
# ---------- Results
def card(t,sub,inner): return f'<section class="card">{h3(t,A,25)}<p class="hint">{sub}</p>{inner}</section>'
who='<span data-who>all groups</span>'
def kpi(k,l,s): return f'<div><span>{l}</span><strong id="k-{k}"></strong><small>{s}</small></div>'
key='<ul class="key"><li><i style="background: #8A3FA0"></i>Below the cut-off</li><li><i style="background: #D98A00"></i>At or above the cut-off</li></ul>'
body=top(S,'results.html','What people told us','Survey answers, added up by group. Choose a group to see how its meals compare.')+f'''
<main id="main" class="results-page"><div style="{BOX}">
<noscript><p>The results need JavaScript. Please turn it on in your browser and reload the page.</p></noscript>
<p id="loading" role="status">Loading the results…</p>
<section id="no-results" class="card empty" hidden><h2></h2><p></p>{btn('Take the survey','survey.html',R)}</section>
<div id="results" hidden>
<div id="tabs" role="group" aria-label="Choose a group"></div>
<div class="kpis">{kpi('n','Answers',who)}{kpi('phone','High smartphone use score','At or above the scale’s cut-off')}{kpi('full','Gets full easily','Average, from 1 (low) to 5 (high)')}{kpi('slow','Eats slowly','Average, from 1 (low) to 5 (high)')}{kpi('aware','Notices the food','Average, from 1 (low) to 4 (high)')}</div>
<div class="cards">
{card('Which groups have high smartphone use scores?','Share of each group at or above the cut-off on the Smartphone Addiction Scale','<div id="c-groups"></div>')}
{card('What do people say about their phones?',f'Share who agree, at least weakly, {who}','<div id="c-agree"></div>')}
{card('Do phone habits go with appetite?',f'Average score from 1 to 5, {who}',key+'<div id="c-eating"></div>')}
{card('Do phone habits go with mindful eating?',f'Average score from 1 to 4, {who}',key+'<div id="c-mindful"></div>')}
<div data-meal-phone>{card('How often is a phone out during meals?',f'Share of answers, {who}','<div id="c-often"></div>')}</div>
<div data-meal-phone>{card('Which groups have a phone out at most meals?','Share of each group who said most or every meal','<div id="c-out"></div>')}</div>
</div>
<section class="card">{h3('The same figures as a table',A,25)}<p class="hint"><span id="hidden-note"></span> <span id="updated"></span></p><div class="scroll" tabindex="0" role="region" aria-label="Results table"><table id="table"><thead><tr><th scope="col">Group</th><th scope="col">Answers</th><th scope="col">High phone score</th><th scope="col">Gets full easily (1 to 5)</th><th scope="col">Eats slowly (1 to 5)</th><th scope="col">Notices the food (1 to 4)</th><th scope="col">Stays focused (1 to 4)</th></tr></thead><tbody></tbody></table></div></section>
<section class="card dark">{h3('How to read these results',W,25)}{p('People described their own habits, and they chose to take part. The charts can show that two things go together. They cannot show that one causes the other. A high smartphone score is not a diagnosis. Its cut-offs, 31 for men and 33 for women, were set in a study of adolescents (Kwon et al., 2013), so people who chose “Other” are not in those comparisons.',W,18)}{btn('Add your answers','survey.html',T,A)}</section>
</div></div></main>
{foot()}'''
write('results.html','Survey results',body,'Survey totals on smartphone use, eating speed and fullness, compared across groups of people.',SCRIPTS+['results.js'])
# ---------- Research team
body=top(L,'research.html','Research team','Open or close the survey, update the public results and download the answers.')+f'''
<main id="main" class="results-page white"><div style="{BOX}">
<noscript><p>This page needs JavaScript.</p></noscript>
<p id="status" role="status"></p>
<section id="signed-out" class="card" hidden><h2>Sign in to continue</h2><p>Use the Google account that the study team added to its list.</p><button type="button" id="sign-in" class="main">Sign in with Google</button></section>
<section id="not-allowed" class="card" hidden><h2>This account is not on the study team’s list</h2><p>You are signed in as <span data-user></span>. Ask the project owner to add this address, or sign in with another account.</p><button type="button" data-sign-out>Sign out</button></section>
<div id="tools" hidden>
<section class="card"><h2>Answers so far</h2><dl id="counts"></dl><p class="hint">Two people can give the same answers by chance, so look at identical answers before you leave any out.</p></section>
<div class="cards">
<section class="card"><h2>Public results</h2><p>Add up the answers and show the new totals on the results page. Groups with fewer than 10 answers stay hidden.</p><button type="button" id="update" class="main">Update results</button></section>
<section class="card"><h2>Survey</h2><p id="open-state"></p><p id="blocked" class="todo" hidden>The survey can open once the college name, contact details and ethics approval number are on the website.</p><button type="button" id="toggle">Open the survey</button></section>
<section class="card"><h2>Download</h2><p>Every answer in one spreadsheet file, with a column that marks who counts toward the study.</p><button type="button" id="download">Download answers</button></section>
<section class="card"><h2>Participants</h2><p>Names and emails in a separate file. The code column matches the answers file, so store the two apart.</p><button type="button" id="download-people">Download participants</button></section>
<section class="card" id="practice-tools" hidden><h2>Practice answers</h2><p>Fill this practice copy with made-up answers to see how the results page works.</p><div class="row"><button type="button" id="add">Add 200 made-up answers</button><button type="button" id="clear">Clear everything</button></div></section>
</div><p>Signed in as <span data-user></span>. <button type="button" data-sign-out class="text">Sign out</button></p></div>
</div></main>
{foot()}'''
write('research.html','Research team',body,'Tools for the study team.',SCRIPTS+['research.js'],True)
body=top(T,'404.html','This page is not on the menu','The address may have changed, or the link may have a typing mistake.')+f'<main id="main" style="{PAD}"><div style="{BOX}">{btn("Go to the home page","index.html")}</div></main>{foot()}'
write('404.html','Page not found',body,'Page not found.',[],True)
