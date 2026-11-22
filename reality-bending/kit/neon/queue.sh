#!/bin/bash
# queue.sh: renders + finalizes the remaining Neon masters one after another (resumable: run_master skips finished chunks)
cd /home/claude/build/neon
L=/home/claude/neon/logs/queue.log
stage() { echo "$(date +%H:%M:%S) $*" >> $L; }
# V3 (already rendering when this was written: wait for its workers, then make sure every chunk exists)
while pgrep -f "chunks_v3 20" > /dev/null; do sleep 30; done
/home/claude/neon/run_master.sh ../neon_v3r/hl2.html /home/claude/hl/layout_hl.json /home/claude/neon/chunks_v3 20
stage "V3 rendered"; mkdir -p /home/claude/va-rb-masters/video3
/home/claude/neon/finalize2.sh /home/claude/neon/chunks_v3 /home/claude/hl/final_hl.wav /home/claude/va-rb-masters/video3/Youre_Hallucinating_Reality_Right_Now_No_Seriously_NEON >> /home/claude/neon/logs/fin_v3.log 2>&1 && stage "V3 finalized" || stage "V3 finalize FAILED"
# V2
/home/claude/neon/run_master.sh ../neon_v2r/mw2.html /home/claude/mw/layout_mw.json /home/claude/neon/chunks_v2 32
stage "V2 rendered"; mkdir -p /home/claude/va-rb-masters/video2
/home/claude/neon/finalize2.sh /home/claude/neon/chunks_v2 /home/claude/mw/final_mw.wav /home/claude/va-rb-masters/video2/Every_Version_of_You_Already_Exists_No_Seriously_NEON >> /home/claude/neon/logs/fin_v2.log 2>&1 && stage "V2 finalized" || stage "V2 finalize FAILED"
# V1
/home/claude/neon/run_master.sh ../neon_v1r/v1x.html /home/claude/br/layout.json /home/claude/neon/chunks_v1 32
stage "V1 rendered"; mkdir -p /home/claude/va-rb-masters/video1
/home/claude/neon/finalize2.sh /home/claude/neon/chunks_v1 /home/claude/br/final_long.wav /home/claude/va-rb-masters/video1/How_You_Can_Bend_Reality_No_Seriously_NEON >> /home/claude/neon/logs/fin_v1.log 2>&1 && stage "V1 finalized" || stage "V1 finalize FAILED"
# V5 (page frozen separately into build/neon_v5r once its QA is done; waits for that)
while [ ! -f /home/claude/build/neon_v5r/READY ]; do sleep 60; done
/home/claude/neon/run_master.sh ../neon_v5r/v5x.html /home/claude/v5/layout_v5.json /home/claude/neon/chunks_v5 18
stage "V5 rendered"; mkdir -p /home/claude/va-rb-masters/video5
/home/claude/neon/finalize2.sh /home/claude/neon/chunks_v5 /home/claude/v5/final_v5.wav /home/claude/va-rb-masters/video5/Time_Doesnt_Actually_Exist_No_Seriously_NEON >> /home/claude/neon/logs/fin_v5.log 2>&1 && stage "V5 finalized" || stage "V5 finalize FAILED"
stage "queue done"
