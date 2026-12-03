#!/bin/bash
# Survivia box driver. Octopus first, then the other videos.
cd /root/kit; mkdir -p /root/surv/fonts /root/ps_octo /root/ps_rest; cp fonts/*.ttf /root/surv/fonts/
(bash setup.sh > /root/setup.log 2>&1; echo SETUP_EXIT $? >> /root/setup.log) &
python3 -m pip -q install pillow requests 2>/dev/null
(cd /root/ps_octo && python3 /root/kit/picksrc.py /root/kit/octo.json > picksrc.log 2>&1)
(cd /root/ps_rest && python3 /root/kit/picksrc.py /root/kit/rest.json > picksrc.log 2>&1) &
wait %1 2>/dev/null; while ! grep -q SETUP_EXIT /root/setup.log; do sleep 10; done
. /root/cvenv/bin/activate
python3 /root/kit/gen.py /root/ps_octo/jobs_src.json > /root/surv/gen_octo.out 2>&1
echo OCTO_CLIPS_DONE >> /root/surv/gen.log
(bash /root/kit/build_one.sh octopus > /root/surv/build_octopus.log 2>&1) &
while [ ! -f /root/ps_rest/jobs_src.json ]; do sleep 10; done
python3 /root/kit/gen.py /root/ps_rest/jobs_src.json > /root/surv/gen_rest.out 2>&1
