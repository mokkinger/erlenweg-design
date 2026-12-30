"""Liest tokens/ (W3C-Format, DTCG 2025.10) und erzeugt src/tokens.css, src/tokens.json und das Paket in paket/.

Zwei Ebenen: palette.tokens.json enthält Rohwerte, alle anderen Dateien Bedeutungen.
tokens.json ist die alte, flache Form. Werkstatt und Cockpit lesen sie noch.
"""
import json,pathlib,re
here=pathlib.Path(__file__).parent
MODI=('dark','light')
CSS_EXT='org.erlenwegonline.css'

def flach(node,pfad=(),typ=None):
    typ=node.get('$type',typ)
    if '$value' in node: return {'.'.join(pfad):{**node,'$type':typ}}
    out={}
    for k,v in node.items():
        if not k.startswith('$'): out.update(flach(v,pfad+(k,),typ))
    return out
def lade(name,ordner): return flach(json.loads((ordner/f'{name}.tokens.json').read_text()))

def zahl(x): return re.sub(r'^(-?)0\.',r'\1.',str(x))
def css(tok,pfad):
    t,v=tok['$type'],tok['$value']
    if t=='color':
        rgb=[round(c*255) for c in v['components']]
        if '#%02X%02X%02X'%tuple(rgb)!=v['hex'].upper(): raise SystemExit(f'{pfad}: hex und components passen nicht zusammen')
        return v['hex'] if v.get('alpha',1)==1 else f"rgba({','.join(map(str,rgb))},{zahl(v['alpha'])})"
    if t in('dimension','duration'): return f"{v['value']}{v['unit']}"
    if t=='cubicBezier': return f"cubic-bezier({','.join(map(zahl,v))})"
    if t=='fontFamily': return ','.join(f"'{f}'" if ' ' in f else f for f in v)
    if t in('number','fontWeight'): return f"{v}{tok.get('$extensions',{}).get(CSS_EXT,{}).get('unit','')}"
    raise SystemExit(f'{pfad}: Typ {t} kennt der Generator nicht')

def wert(pfad,tok,palette,bedeutung,farbe):
    v=tok['$value']; ref=re.fullmatch(r'\{(.+)\}',v) if isinstance(v,str) else None
    if not ref:
        if farbe: raise SystemExit(f'{pfad}: Farben müssen auf die Palette verweisen, kein Rohwert')
        return css(tok,pfad)
    ziel=ref[1]
    if ziel in palette: return css(palette[ziel],ziel)
    if farbe or ziel==pfad or ziel not in bedeutung: raise SystemExit(f'{pfad}: Verweis {ziel} gibt es nicht')
    return f"var(--{ziel.split('.')[-1]})"

def baue(ordner=here.parent/'tokens'):
    """Gibt (css, flache Form) zurück. Bricht bei jedem Fehler in den Tokens ab."""
    palette=lade('palette',ordner); basis=lade('base',ordner); modus={m:lade(m,ordner) for m in MODI}
    if fehlt:=set(modus['dark'])^set(modus['light']): raise SystemExit('Nur in einem Modus vorhanden: '+', '.join(sorted(fehlt)))
    namen=[p.split('.')[-1] for p in (*modus['dark'],*basis)]
    if doppelt:={n for n in namen if namen.count(n)>1}: raise SystemExit('Name doppelt: '+', '.join(sorted(doppelt)))
    flat={}
    for p in modus['dark']:
        g,n=p.split('.'); flat.setdefault(g,{})[n]=[wert(p,modus[m][p],palette,{},True) for m in MODI]
    for p,tok in basis.items():
        g,n=p.split('.'); flat.setdefault(g,{})[n]=wert(p,tok,palette,basis,False)
    # Reihenfolge der alten Datei, damit Ausgaben vergleichbar bleiben
    flat={g:flat[g] for g in ('color','font','radius','space','size','motion','shape','glass')}
    def block(sel,vals): return sel+'{'+''.join(f'--{k}:{v};' for k,v in vals.items())+'}\n'
    dark,light=({k:v[i] for g in ('color','glass') for k,v in flat[g].items()} for i in (0,1))
    rest={k:v for g in flat if g not in ('color','glass') for k,v in flat[g].items()}
    out='/* Erzeugt aus tokens/. Nicht von Hand aendern. */\n'
    out+=block(':root',{**dark,**rest})+'@media (prefers-color-scheme: light){'+block(':root:not([data-theme="dark"])',light).strip()+'}\n'
    out+=block(':root[data-theme="light"]',light)+block(':root[data-theme="dark"]',dark)
    return out,flat

def tailwind(flat):
    """Tailwind-Theme: macht aus Tokens Klassen wie bg-surface, text-muted, rounded-card, p-s4, text-title."""
    z=[f'--color-{n}: var(--{n});' for g in ('color','glass') for n in flat[g]]
    z+=[f"--radius-{n.removeprefix('radius-')}: var(--{n});" for n in flat['radius']]
    z+=[f'--spacing-{n}: var(--{n});' for n in flat['space']]
    z+=[f"--text-{n.removeprefix('fs-')}: var(--{n});" for g in ('size','shape') for n in flat[g] if n.startswith('fs-')]
    # w-head heisst als Klasse font-heading, weil font-head schon die Schriftart ist
    z+=[f"--font-weight-{'heading' if n=='w-head' else n.removeprefix('w-')}: var(--{n});" for g in ('font','shape') for n in flat[g] if n.startswith('w-')]
    z+=['--font-sans: var(--font);','--font-head: var(--font-head);','--font-mono: var(--font-mono);']
    z+=['--ease-base: var(--ease);','--ease-spring: var(--ease-spring);']
    klassen=[re.sub(r'^--(font-weight|font|color|radius|spacing|text|ease)-',lambda m:('font' if 'font' in m[1] else m[1])+'-',x.split(':')[0]) for x in z]
    if doppelt:={k for k in klassen if klassen.count(k)>1}: raise SystemExit('Tailwind-Klasse doppelt: '+', '.join(sorted(doppelt)))
    return '/* Erzeugt aus tokens/. Nicht von Hand aendern. Nach tailwindcss und tokens.css importieren. */\n@theme inline reference {\n'+''.join(f'  {x}\n' for x in z)+'}\n'

def skript(flat):
    kopf='// Erzeugt aus tokens/. Nicht von Hand aendern.\n'
    daten={g:{n:dict(zip(MODI,v)) if isinstance(v,list) else v for n,v in e.items()} for g,e in flat.items()}
    j=json.dumps(daten,ensure_ascii=False,indent=2); namen=' | '.join(f'"{n}"' for e in flat.values() for n in e)
    typ=re.sub(r': "(?:[^"\\]|\\.)*"',': string',j)
    js=f'{kopf}export const tokens = {j};\n\nexport const cssVar = (name) => `var(--${{name}})`;\n'
    dts=f'{kopf}export type TokenName = {namen};\n\n/** Farben haben je einen Wert für dark und light, alles andere einen. */\nexport declare const tokens: {typ};\n\n/** cssVar("accent") ergibt "var(--accent)" und folgt damit dem Modus. */\nexport declare const cssVar: (name: TokenName) => string;\n'
    return js,dts

def dateien():
    """Alle erzeugten Dateien als {Pfad: Inhalt}."""
    stil,flat=baue(); js,dts=skript(flat); alt=json.dumps(flat,ensure_ascii=False,indent=1)
    return flat,{'src/tokens.css':stil,'src/tokens.json':alt,'paket/tokens.css':stil,'paket/tailwind.css':tailwind(flat),'paket/index.js':js,'paket/index.d.ts':dts}

def schreibe():
    flat,alle=dateien()
    for pfad,inhalt in alle.items():
        ziel=here.parent/pfad; ziel.parent.mkdir(exist_ok=True); ziel.write_text(inhalt)
    return flat
