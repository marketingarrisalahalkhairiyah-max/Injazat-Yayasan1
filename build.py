"""Gabungkan src/ menjadi satu berkas index.html di akar repositori.
Jalankan setiap selesai mengedit file di src/:   python3 build.py
"""
import base64, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'src'))
h = open('index.html', encoding='utf8').read()
css = open('css/style.css', encoding='utf8').read()
js = open('js/app.js', encoding='utf8').read()
pts = open('data/points.json', encoding='utf8').read()
logo = 'data:image/png;base64,' + base64.b64encode(open('assets/logo.png', 'rb').read()).decode()
import re
inj = open('data/injazat.json', encoding='utf8').read()
assert '/*INIT*/' in js and '/*END*/' in js, 'penanda INIT tidak ditemukan di js/app.js'
js = re.sub(r'/\*INIT\*/.*?/\*END\*/', lambda m: 'PTS=window.PTSO||' + pts + ';INJ=window.INJO||' + inj + ';render();syncInj();', js, flags=re.S)
h = h.replace('<link rel="stylesheet" href="css/style.css">', '<style>' + css + '</style>')
h = h.replace('<script src="js/app.js"></script>', '<script>' + js + '</script>')
h = h.replace('assets/logo.png', logo).replace('../config.js', 'config.js')
open('../index.html', 'w', encoding='utf8').write(h)
print('OK: index.html dibuat,', round(len(h) / 1024), 'KB')
