set -e
cd /home/claude/welt
python3 makro.py >/dev/null; python3 mittel.py > m.log; python3 fein.py > f.log; bash neu.sh; python3 aufgaben.py
