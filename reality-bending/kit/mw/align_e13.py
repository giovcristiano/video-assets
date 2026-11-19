# Lines up the separately generated chapter XI (e13) audio. Needs vo/e13_16.wav (16 kHz mono).
import sys, soundfile as sf
sys.path.insert(0, '/home/claude/mw'); import alignlib_mw as A
CH = [c for c in A.chs if c['id'] == 'e13']
d = sf.info('/home/claude/mw/vo/e13_16.wav').duration
A.run('/home/claude/mw/vo/e13_16.wav', [d], CH, '/home/claude/mw/align_e13.json')
