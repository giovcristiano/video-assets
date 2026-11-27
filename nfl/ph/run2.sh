cd /root/nomicstube/eco
P=/root/nomicstube/venv/bin/python
$P ph/cs.py "SoFi Stadium interior" "Caesars Superdome New Orleans" "Wembley Stadium London" "Tottenham Hotspur Stadium" "Allianz Arena Munich" "Estadio Azteca" "Neo Química Arena São Paulo" "Santiago Bernabéu stadium" "Croke Park Dublin" > nfl/ph/q2.txt 2>&1
$P ph/cs.py "Baltimore Memorial Stadium" "Mayflower moving van" "Hoosier Dome" "RCA Dome Indianapolis" "Cleveland Municipal Stadium" "Cleveland Browns Stadium" "Edward Jones Dome St. Louis" "Gateway Arch St. Louis" "Los Angeles Memorial Coliseum" > nfl/ph/q3.txt 2>&1
$P ph/cs.py "Buffalo City Hall" "Nashville Metro Courthouse" "Las Vegas City Hall" "stadium construction crane" "Internal Revenue Service building Washington" "NFL headquarters Park Avenue" "Bank of America Stadium Charlotte" "Wall Street skyscrapers New York financial district" "Park Avenue office towers" > nfl/ph/q4.txt 2>&1
$P ph/cs.py "sportsbook betting kiosk" "stadium sponsor boards" "team store jerseys" "football on grass" "yard line marker football field" "NFL practice facility" "Jacksonville Jaguars practice facility" "empty stadium seats" "picket line strike" "1980s football stadium" > nfl/ph/q5.txt 2>&1
echo ok > nfl/ph/run2.done
