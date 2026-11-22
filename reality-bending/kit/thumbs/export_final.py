# export_final.py : writes every chosen-from thumbnails as upload-ready files
#   final/4K/<name>.jpg      3840x2160, under 2 MB (what you upload to YouTube)
#   final/noText/<name>.jpg  the artwork alone, for trying other wording
#   final/web/<name>.jpg     1920x1080 copies for the review canvas
import os
from PIL import Image
SL = {'bend': ('V1_BendReality', ['RealityBends', 'ChooseYourReality', 'ItFeedsOnYou', 'WantItLess', 'JumpTimelines', 'RealityIsAMirror', 'StopChasing', 'ItAlreadyExists', 'NoSeriously', 'WantingChoosing']),
      'mw': ('V2_EveryVersion', ['YouJustSplit', 'WhichOneAreYou', 'AliveAndDead', 'ThroughBoth', 'TheOneThatSurvives', 'BothHappened', 'HowManyOfYou', 'DidAChipProveIt', 'TheOtherYou', 'WorldsNextDoor']),
      'hl': ('V3_Hallucinating', ['YoureNotSeeingThis', 'LockedInTheDark', 'SameDress', 'SameGrey', 'YouMissedIt', 'NotYourHand', 'YouRunOn10Bits', 'AHoleInYourEye', 'YouLiveInThePast', 'ItsAllInHere']),
      'sim': ('V4_Simulation', ['ThisIsntReal', '1InBillions', 'PickADoor', 'RealityHasPixels', 'CopiesOfYou', 'ProvenImpossible', 'WhosRunningThis', 'ItNeverEnds', 'BaseReality', '1In4Chance']),
      'time': ('V5_TimeDoesntExist', ['ThePastNeverLeft', 'ClocksDisagree', 'NoSharedNow', 'AStubbornIllusion', 'WhereDidTimeGo', 'YourLifeAllAtOnce', 'MeetYourPastSelf', 'YourNowIsLate', 'WhyOnlyForward', 'AFrozenUniverse'])}
B = '/home/claude/thumbs'
for d in ('4K', 'noText', 'web'): os.makedirs(f'{B}/final/{d}', exist_ok=True)
tot = 0; big = 0
for v, (pre, names) in SL.items():
    for k, nm in enumerate(names):
        fn = f'{pre}_{k + 1:02d}_{nm}.jpg'; im = Image.open(f'{B}/ap_{v}_{k + 1}.png').convert('RGB'); assert im.size == (3840, 2160)
        for q in (95, 93, 91, 89, 87, 85, 82, 79):
            p = f'{B}/final/4K/{fn}'; im.save(p, quality=q, subsampling=0, optimize=True)
            if os.path.getsize(p) < 1_950_000: break
        tot += os.path.getsize(p); big = max(big, os.path.getsize(p))
        im.resize((1920, 1080), Image.LANCZOS).save(f'{B}/final/web/{fn}', quality=90, optimize=True)
        Image.open(f'{B}/ap_{v}_{k + 1}_art.png').convert('RGB').save(f'{B}/final/noText/{fn}', quality=86, optimize=True)
print(sum(len(n) for _, n in SL.values()), 'thumbnails; 4K total', round(tot / 1e6, 1), 'MB; largest', round(big / 1e6, 2), 'MB')
