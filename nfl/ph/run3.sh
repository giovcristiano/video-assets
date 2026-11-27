cd /root/nomicstube/eco
P=/root/nomicstube/venv/bin/python
while [ ! -f nfl/ph/run2.done ]; do sleep 5; done
$P ph/cs.py "1133 20th Street NW Washington" "345 Park Avenue New York" "American football helmets" "football practice field goalposts" "indoor football practice facility" "Veterans Stadium Philadelphia" "Giants Stadium" "Pontiac Silverdome" "Candlestick Park" "Three Rivers Stadium" "Texas Stadium Irving" "Kingdome Seattle" "Jacksonville EverBank Stadium" "Mile High Stadium Denver" "casino sportsbook Las Vegas" "sports memorabilia store jerseys" "stadium ticket office window" "stadium scoreboard advertising" "Orange Bowl Miami" "Tampa Stadium" > nfl/ph/q6.txt 2>&1
echo ok > nfl/ph/run3.done
