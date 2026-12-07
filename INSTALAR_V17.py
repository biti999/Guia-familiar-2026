from pathlib import Path
import shutil
root=Path(__file__).resolve().parent
index=root/'index.html'
sw=root/'service-worker.js'
if not index.exists() or not sw.exists():
    raise SystemExit('Extrae este parche DENTRO de la carpeta de la web V1.6, donde estan index.html y service-worker.js')
html=index.read_text(encoding='utf-8')
if 'pazos-adventure.js' not in html:
    html=html.replace('</body>','<link rel="stylesheet" href="pazos-adventure.css"><script src="pazos-adventure.js"></script></body>')
    index.write_text(html,encoding='utf-8')
s=sw.read_text(encoding='utf-8')
import re
s=re.sub(r"berlin-pazos-v1\.\d+",'berlin-pazos-v1.7',s)
if "'./pazos-adventure.js'" not in s:
    s=s.replace("'./index.html'", "'./index.html','./pazos-adventure.js','./pazos-adventure.css'",1)
    covers=','.join("'./assets/covers/%s_%02d.webp'"%(t,i) for t in ('audio','video') for i in range(1,9))
    s=s.replace("'./index.html'", "'./index.html',"+covers,1)
sw.write_text(s,encoding='utf-8')
print('V1.7 aplicada a la carpeta local. Conserva los archivos multimedia existentes. Sube los archivos modificados y los nuevos a GitHub.')
