"""preview.py SITE_DIR OUT_DIR   after `npm run build`: copy the practice pages into a folder that works as an artifact.
Artifacts can't load YouTube or save files, so the clip becomes a note and those buttons are hidden."""
import glob, os, re, shutil, sys

site, out = sys.argv[1:3]
D = site + "/dist/"
LINKS = {'href="/practice/keys-transcriptions"': 'href="index.html"', 'href="/practice/licks"': 'href="licks.html"', 'href="/practice/exercises"': 'href="exercises.html"', 'href="/practice"': 'href="practice.html"', 'src="/images/': 'src="images/'}
LINKS |= {f'href="{p}"': f'href="https://liinnh.github.io{p}"' for p in ("/", "/projects", "/journals")}
NOTE = '<p style="display:grid;place-items:center;height:100%;padding:1.5rem;text-align:center">The YouTube clip goes here. It can’t load in this preview, but the link below opens it at the right spot.</p>'
os.makedirs(out + "/assets", exist_ok=True)
for a in ("audio/piano", "images/practice"): shutil.copytree(D + a, f"{out}/{a}", dirs_exist_ok=True)
for page, name in (("keys-transcriptions/", "index"), ("", "practice"), ("licks/", "licks"), ("exercises/", "exercises")):
    h = open(f"{D}practice/{page}index.html").read()
    for a, b in LINKS.items(): h = h.replace(a, b)
    for f in set(re.findall(r'"(/_astro/[^"]+)"', h)):
        ext = f.rsplit(".", 1)[1]; new = f"assets/{re.split(r'[.]', os.path.basename(f))[0]}.{ext}"; t = open(D + f).read()
        open(f"{out}/{new}", "w").write(t.replace('"/audio/piano/"', '"audio/piano/"')); h = h.replace(f, new)
    h = re.sub(r"<iframe[^>]*youtube[^>]*></iframe>", NOTE, h).replace("</head>", "<style>.replay,.midi{display:none!important}</style></head>")
    left = re.findall(r'(?:src|href)="/[^"]*"', h); print(name, "OK" if not left else f"PROBLEM, links still pointing at the site: {left}"); open(f"{out}/{name}.html", "w").write(h)
