import json,pathlib,runpy
s=pathlib.Path(__file__).parent; out=s.parent/'dist'; out.mkdir(exist_ok=True)
runpy.run_path(str(s/'tokens.py'))
tj=json.loads((s/'tokens.json').read_text())
css=(s/'tokens.css').read_text()+(s/'components.css').read_text()
js=((s/'werkstatt.js').read_text()+(s/'tiles.js').read_text()+(s/'app.js').read_text()).replace('/*TOKENS*/null',json.dumps(tj,ensure_ascii=False))
head='<title>Erlenweg Design</title>\n<meta name="claude:search" content="Designsystem für das Haus Erlenweg: Farben, Schrift, Masse, Bewegung, Bausteine, Diagramme und Energiefluss, mit Werkstatt zum Ausprobieren der Tokens.">\n<meta name="claude:viewport-fit-sides" content="cover">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@300..700&family=Inter:wght@300..700&family=Manrope:wght@300..700&family=DM+Sans:wght@300..700&family=Figtree:wght@300..700&family=Space+Grotesk:wght@300..700&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=Source+Serif+4:wght@300..700&family=Fraunces:wght@300..700&display=swap">\n'
body='<button class="btn sec s theme" id="theme">Hell / Dunkel</button>\n<div class="shell"><nav class="side" aria-label="Kapitel"></nav><main></main></div>\n<div class="toast" role="status"></div>\n'
(s.parent/'preview.html').write_text(f'{head}<style>{css}body{{padding:0 env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px)}}</style>\n{body}<script>{js}</script>\n')
(out/'index.html').write_text(f'<!doctype html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="robots" content="noindex">\n{head}<style>body{{margin:0}}{css}</style>\n</head>\n<body>\n{body}<script>{js}</script>\n</body>\n</html>\n')
