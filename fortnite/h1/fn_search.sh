#!/usr/bin/env bash
# Commons searches for the Fortnite film, run on the box:  bash h1/fn_search.sh  -> h1/commons_found.txt
cd "$(dirname "$0")/.."; . /workspace/tg/venv/bin/activate 2>/dev/null
while IFS= read -r q; do [ -z "$q" ] && continue; echo "### $q" >> h1/commons_found.txt; python3 h1/commons.py search "$q" 12 >> h1/commons_found.txt 2>&1 || echo "FAILED $q" >> h1/commons_found.txt; sleep 4; done <<'Q'
Fortnite E3 2018
Fortnite World Cup 2019
Fortnite gamescom
Fortnite booth
Tim Sweeney Epic Games
Epic Games headquarters Cary
Cliff Bleszinski
Donald Mustard
Ninja Tyler Blevins
Drake rapper concert
Marshmello DJ
Travis Scott concert
Kyle Giersdorf Bugha
Arthur Ashe Stadium
Yvonne Gonzalez Rogers
Ronald V. Dellums Federal Building
Apple Park Cupertino aerial
iPhone App Store icon screen
Federal Trade Commission building Washington
United States Supreme Court building
Tencent Binhai Mansion
Potomac Maryland houses
Gears of War E3
PlayerUnknown's Battlegrounds gamescom
Nintendo Switch console
Googleplex Mountain View
Walt Disney Studios Burbank
school bus yellow road
Antoine Griezmann 2018 World Cup final
Paragon Epic Games
PAX West Fortnite
Lego bricks pile
Unreal Engine booth GDC
Game Developers Conference 2019 Epic
Xbox One PlayStation 4 consoles
Los Angeles Convention Center E3 2018
Samsung Galaxy Fortnite
Seoul skyline
Kyiv city
Twitch TwitchCon
Q
echo SEARCHDONE >> h1/commons_found.txt
