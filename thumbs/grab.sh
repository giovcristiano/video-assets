#!/bin/sh
S=/home/claude/thumbs/src; T="python3 /home/claude/tools/still4k.py"
$T /home/claude/ccvid ch2 95.8 $S/cc_session.png; $T /home/claude/ccvid ch2 25.8 $S/cc_prompt.png; $T /home/claude/ccvid ch1 75 $S/cc_welcome.png; $T /home/claude/ccvid ch3 8.2 $S/cc_modes.png
$T /home/claude/ccvid ch5 13.5 $S/cc_context.png; $T /home/claude/ccvid ch6 23.6 $S/cc_memory.png; $T /home/claude/ccvid ch9 20 $S/cc_habits.png; $T /home/claude/ccvid index 20 $S/cc_intro.png; $T /home/claude/ccvid index 45 $S/cc_toolkit.png
$T /home/claude/gptvid s1 18.6 $S/gp_arc.png; $T /home/claude/gptvid s1 60 $S/gp_menu.png; $T /home/claude/gptvid c1 72.8 $S/gp_price.png; $T /home/claude/gptvid c4 136.5 $S/gp_chats.png; $T /home/claude/gptvid c4 199.3 $S/gp_terms.png
$T /home/claude/gptvid c5 33 $S/gp_grid.png; $T /home/claude/gptvid c3 31 $S/gp_bars.png; $T /home/claude/gptvid c2 102 $S/gp_cost.png; $T /home/claude/gptvid c4 65.8 $S/gp_compiler.png
$T /home/claude/appvid s1 4.0 $S/ap_hero.png; $T /home/claude/appvid s1 12.9 $S/ap_work.png; $T /home/claude/appvid c2 46 $S/ap_notes.png; $T /home/claude/appvid c7 16.5 $S/ap_share.png; $T /home/claude/appvid c3 60 $S/ap_brief.png
touch $S/GRAB_DONE
