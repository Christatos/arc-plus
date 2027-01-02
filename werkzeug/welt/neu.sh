set -e
cd /home/claude/welt
python3 relief.py > r.log; python3 linien.py > l.log; python3 praep.py > p.log; python3 raus.py > o.log
python3 - <<'P'
import json
w=open('/home/claude/arc-plus/welt.js').read();i=w.index('const starts=')+len('const starts=');j=w.index(';\n',i)
w=w[:i]+json.dumps(json.load(open('/home/claude/welt/starts.json')),ensure_ascii=False)+w[j:];open('/home/claude/arc-plus/welt.js','w').write(w)
P
node --check /home/claude/arc-plus/welt.js
tail -17 r.log; grep -A13 "Gegenhang weitere\|Verteilung" p.log | grep -v "Grad;" ; grep -i "KEIN WEG" l.log || true; tail -3 o.log
