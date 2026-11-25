"""Music per part: card = (track, offset for the chapter card's chord), beds = [(track, first scene, last scene, where in the track to start, level)].
All Scott Buckley, CC BY 4.0: credit every track used in the description. None of these was used in the Anthropic or the Nvidia film.
The offsets come from h1/pickbeds.py (the steadiest stretch of each track that is long enough); beds.json holds its last run."""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLAN = {1: ('sb_aphelion', 'sb_clear_skies'), 2: ('sb_artemis', 'sb_hiraeth'), 3: ('sb_icarus_2019', 'sb_born_of_the_sky'), 4: ('sb_convergence', 'sb_bring_me_the_sky'), 5: ('sb_clarion', 'sb_chasing_daylight'), 6: ('sb_hyperion', 'sb_castles_in_the_sky'),
        7: ('sb_echoes', 'sb_beyond_these_walls'), 8: ('sb_decoherence', 'sb_falling_together'), 9: ('sb_ignis', 'sb_at_the_end_of_all_things'), 10: ('sb_eyes_in_the_void', 'sb_anabasis_ii'), 11: ('sb_balefire', 'sb_glow')}
COLD = ('sb_helios', 40.0)
BEDS = json.load(open(f'{R}/h1/beds.json')) if os.path.exists(f'{R}/h1/beds.json') else {}
CFG = {n: dict(card=(PLAN[n][0], 60.0), beds=[tuple(b) for b in BEDS.get(str(n), [])]) for n in PLAN}
