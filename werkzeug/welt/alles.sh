set -e
cd /home/claude/welt
python3 makro.py >/dev/null; python3 mittel.py > m.log; python3 fein.py > f.log; python3 linien.py > l.log; python3 praep.py > p.log
