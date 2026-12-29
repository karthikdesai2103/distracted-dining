"""Builds the website in ../public from the page sources in this folder.
Run: python3 src/build.py          (add --preview for a one-file copy to click through)"""
import re,sys,html,pathlib
here=pathlib.Path(__file__).parent; pub=here.parent/'public'
import parts,home,people,rest,app_pages
styles={}
def hoist(markup):
    def tag(m):
        t=m.group(0); s=re.search(r'\sstyle="([^"]*)"',t)
        if not s: return t
        key=re.sub(r'\s+',' ',s.group(1)).strip().rstrip(';')
        t=t.replace(s.group(0),'',1)
        if not key: return t
        c=styles.setdefault(key,f'u{len(styles)+1}')
        k=re.search(r'\sclass="([^"]*)"',t)
        if k: return t.replace(k.group(0),f' class="{k.group(1)} {c}"',1)
        return re.sub(r'^<([\w-]+)',rf'<\1 class="{c}"',t)
    return re.sub(r'<[a-zA-Z][^<>]*>',tag,markup)
def page(name,d,root=''):
    body=d['body']
    if 'id="main"' not in body:
        body=body.replace('<main ','<main id="main" ',1) if '<main' in body else re.sub(r'</header>(.*)<footer',lambda m:'</header><main id="main">'+m.group(1)+'</main><footer',body,count=1,flags=re.S)
    d['markup']='<a class="skip" href="#main">Skip to the main content</a>\n'+hoist(body)
    title=d['title'] if name=='index.html' else d['title']+' | Distracted Dining'
    need=list(d['scripts'])
    if name in('meal-check.html','seven-meals.html'): need=['firebase-config.js','store.js','ui.js']+need
    need=['contact-email.js','contact.js']+need
    d['need']=need
    js=''.join(f'<script src="{root}js/{s}" defer></script>\n' for s in need)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(d['desc'])}">
{'<meta name="robots" content="noindex">' if d['noindex'] else f'<meta property="og:title" content="{html.escape(title)}">'+chr(10)+f'<meta property="og:description" content="{html.escape(d["desc"])}">'}
<link rel="icon" href="{root}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{root}css/site.css">
{js}</head>
<body>
{d['markup']}
</body>
</html>
'''
pages={n:page(n,d,'/' if n=='404.html' else '') for n,d in parts.OUT.items()}
pages['404.html']=re.sub(r'href="(?!/|#|http)([^"]+)"',r'href="/\1"',pages['404.html'])
css=(here/'site.css').read_text()
util='\n'.join(f'.{c}{{{k}}}' for k,c in styles.items())
# Page-specific rules come after the shared layout classes so they win.
cut=css.index('.skip{')
full=css[:cut]+'/* layout classes made by build.py */\n'+util+'\n'+css[cut:]
(pub/'css/site.css').write_text(full)
for n,t in pages.items(): (pub/n).write_text(t)
(pub/'favicon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34"><circle cx="17" cy="17" r="16" fill="#3B1040"/><circle cx="17" cy="17" r="11" fill="none" stroke="#FFC229" stroke-width="1.5"/><rect x="13" y="9" width="8" height="16" rx="2" fill="#FFC229"/></svg>')
if '--preview' in sys.argv:
    import base64
    f=lambda n:'data:font/woff2;base64,'+base64.b64encode((pub/'fonts'/n).read_bytes()).decode()
    c=re.sub(r'url\(\.\./fonts/([^)]+)\)',lambda m:f'url({f(m.group(1))})',full)
    libs=['firebase-config.js','contact-email.js','contact.js','survey-questions.js','summary.js','store.js','ui.js']
    per={n:[s for s in d['need'] if s not in libs] for n,d in parts.OUT.items()}
    tpl=''.join(f'<template data-page="{n[:-5]}" data-title="{html.escape(d["title"])}">{d["markup"]}</template>\n' for n,d in parts.OUT.items())
    fns=',\n'.join(f"'{n[:-5]}': function () {{\n{''.join((pub/'js'/s).read_text() for s in ss)}\n}}" for n,ss in per.items())
    out=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Distracted Dining website</title>
<meta name="claude:search" content="A practice copy of the Distracted Dining website. Read what phones do to eating, check your last meal, try seven phone-free meals, fill in the survey, see a results dashboard and try the research team page. Bold turmeric yellow, aubergine and red, with canteen tray illustrations.">
<style>{c}
.preview-note{{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:#3B1040;color:#fff;border:2px solid #fff;padding:14px 22px;border-radius:16px;font-weight:600;z-index:9;width:max-content;max-width:90vw}}</style></head><body>
<div id="page"></div>
{tpl}
<script>window.PREVIEW = true;</script>
<script>window.FIREBASE_CONFIG = {{}}; /* the preview never uses the real database */</script>
{''.join('<script>'+(pub/'js'/s).read_text()+'</script>' for s in libs[1:])}
<script>
{{
const START = {{
{fns}
}};
let now = null;
function note(t) {{ const n = document.createElement('div'); n.className = 'preview-note'; n.setAttribute('role', 'status'); n.textContent = t; document.body.append(n); setTimeout(() => n.remove(), 4000); }}
function go(name, part) {{
  const t = document.querySelector(`template[data-page="${{name}}"]`); if (!t) return;
  document.getElementById('page').replaceChildren(t.content.cloneNode(true));
  document.title = t.dataset.title; now = name; window.showContactEmail(); START[name]();
  const spot = part && document.getElementById(part); if (spot) spot.scrollIntoView({{ behavior: 'instant' }}); else scrollTo({{ top: 0, behavior: 'instant' }});
}}
function route() {{ const h = location.hash.slice(1); if (h && document.querySelector(`template[data-page="${{h}}"]`)) {{ if (h !== now) go(h); }} else if (!now) go('index'); }}
document.addEventListener('click', e => {{
  const a = e.target.closest('a'); if (!a) return;
  if (a.dataset.download) {{ e.preventDefault(); note(a.dataset.download + ' downloads on the finished website, not in this preview.'); return; }}
  const h = a.getAttribute('href') || '', m = h.match(/^([a-z0-9-]+)\\.html(?:#(.+))?$/);
  if (m) {{ e.preventDefault(); go(m[1], m[2]); try {{ location.hash = m[1]; }} catch (x) {{}} }}
  else if (h.startsWith('#')) {{ e.preventDefault(); const s = document.getElementById(h.slice(1)); if (s) s.scrollIntoView(); }}
}});
addEventListener('hashchange', route);
route();
}}
</script></body></html>'''
    (here.parent/'preview').mkdir(exist_ok=True); (here.parent/'preview/index.html').write_text(out)
print({n:len(t) for n,t in pages.items()},'styles',len(styles),'css',len(full))
