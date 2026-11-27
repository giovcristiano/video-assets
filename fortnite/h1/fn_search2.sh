#!/usr/bin/env bash
# second round of Commons searches (picture rework, 27 Nov 2026):  bash h1/fn_search2.sh  -> h1/commons_found2.txt
cd "$(dirname "$0")/.."
while IFS= read -r q; do [ -z "$q" ] && continue; echo "### $q" >> h1/commons_found2.txt; python3 h1/commons.py search "$q" 20 >> h1/commons_found2.txt 2>&1 || echo "FAILED $q" >> h1/commons_found2.txt; sleep 3; done <<'Q'
Fortnite
Fortnite 2018
Fortnite 2019
Fortnite cosplay
Fortnite World Cup
Fortnite tournament
Fortnite esports
Fortnite merchandise
Fortnite toys store
Fortnite event
Fortnite stage
Fortnite PAX
Fortnite TwitchCon
Fortnite Gamescom 2018
Fortnite Gamescom 2019
Fortnite Paris Games Week
Fortnite Battle Bus
Fortnite llama
Fortnite players gaming
Epic Games
Epic Games booth
Epic Games Cary
Unreal Engine GDC
Unreal Engine 5
Tim Sweeney
Cliff Bleszinski
Donald Mustard
Mark Rein Epic
Gears of War E3 2006
Gears of War 3
Unreal Tournament
PUBG tournament
PlayerUnknown Brendan Greene
Ninja Blevins
Tfue
streamer gaming setup Twitch
TwitchCon 2018
Drake rapper 2017
Travis Scott 2019
Marshmello 2019
E3 2018
E3 2018 Los Angeles Convention Center
Game Awards 2018
Arthur Ashe Stadium night
Billie Jean King National Tennis Center
esports arena crowd
iPhone 11 hand
iPhone App Store
Android phone Google Play
Samsung Galaxy Note 9
Nintendo Switch Fortnite
Xbox One controller
PlayStation 5 console
gaming PC setup RGB
Apple Park
Apple Store Fifth Avenue
Tim Cook 2021
Google headquarters sign
Oakland federal courthouse
Supreme Court building 2024
Federal Trade Commission
Tencent headquarters
Lego bricks
Lego store
Disney castle
Walt Disney Company headquarters
Sony headquarters Tokyo
Cary North Carolina
Potomac Maryland
Raleigh North Carolina skyline
school bus
Kyiv 2022
Rocket League tournament
Harmonix Rock Band
video game store shelves
kids playing video games
teenager gaming headset
Minecraft booth
Left 4 Dead
Spike Video Game Awards
IBM PC 1991
shareware floppy disks
Comic-Con 2012
Gamescom crowd 2017
World Cup 2018 final
Seoul PC bang
Shenzhen skyline
YouTube Rewind
New York City skyline 2019
Los Angeles skyline
Washington DC courthouse
laid off office empty desks
Q
echo SEARCHDONE >> h1/commons_found2.txt
