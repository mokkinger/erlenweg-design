import json,pathlib
here=pathlib.Path(__file__).parent
t=json.loads((here/'tokens.json').read_text())
def block(sel,vals): return sel+'{'+''.join(f'--{k}:{v};' for k,v in vals.items())+'}\n'
dark={k:v[0] for k,v in t['color'].items()}; light={k:v[1] for k,v in t['color'].items()}
for k,v in t['glass'].items(): dark[k],light[k]=v
rest={}
for g in ('font','radius','space','size','motion','shape'): rest.update(t[g])
css='/* Erzeugt aus tokens.json. Nicht von Hand aendern. */\n'
css+=block(':root',{**dark,**rest})+'@media (prefers-color-scheme: light){'+block(':root:not([data-theme="dark"])',light).strip()+'}\n'+block(':root[data-theme="light"]',light)+block(':root[data-theme="dark"]',dark)
(here/'tokens.css').write_text(css)
