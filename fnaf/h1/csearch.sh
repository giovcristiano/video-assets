#!/bin/sh
# Commons searches, slowly (the shared client name is throttled):  sh h1/csearch.sh > log
cd "$(dirname "$0")/.." && . /workspace/tg/venv/bin/activate
while IFS= read -r q; do [ -z "$q" ] && continue; echo "### $q"; python h1/commons.py search "$q" 12 2>&1 | head -14; sleep 5; done <<'Q'
Eric Barone Stardew
ConcernedApe
Stardew Valley
Stardew Valley PAX
Stardew Valley concert
Stardew Valley board game
Stardew Valley cosplay
Stardew Valley Lego
Paramount Theatre Seattle
Paramount Theatre Seattle interior
Auburn Washington downtown
University of Washington Tacoma
Seattle skyline
Super Nintendo Entertainment System console
Harvest Moon game cartridge
PlayStation 4 console
Xbox One console
Nintendo Switch console
PlayStation Vita
iPhone XS
iPad Pro 2018
Wii U console
Tesla Model 3 touchscreen
Nintendo Switch 2
Red Rocks Amphitheatre concert
Grand Canyon
Solar eclipse 2017 Oregon
PAX West 2016
Yasuhiro Wada
Golden Joystick Awards 2016
HP Pavilion laptop
Auntie Anne's
Los Angeles skyline
symphony orchestra concert stage
chamber orchestra concert
Magic The Gathering cards
Steam Deck
London Shoreditch
Twitch streamer
Xbox 360 console
pixel art monitor
Benaroya Hall
Chucklefish
farm Washington state
Skagit Valley farm
MagicCon
Hackfort 2019
