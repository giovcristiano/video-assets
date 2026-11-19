"""Music per part: (track, first scene, last scene, where in the track to start, level). All Scott Buckley, CC BY 4.0: credit every track used in the description.
None of these was used in the first film. Offsets were picked from h1/swell.py (steady stretches); parts 2-11 by h1/pickbeds.py (two beds per part, split at the middle scene), then checked against the loudness profiles."""
CFG = {
 1: dict(title='The Booth', card=('sb_borealis', 62.0), beds=[('sb_borealis', 'who', 'resume', 12, -25.5), ('sb_cirrus', 'booth', 'two', 30, -25.5)]),
 2: dict(title='Thirty Days', card=('sb_filaments', 60.0), beds=[('sb_filaments', 'nv1', 'riva', 76, -25.5), ('sb_borealis', 'million', 'bigger', 271, -25.5)]),
 3: dict(title='The Bet Nobody Wanted', card=('sb_incantation', 105.0), beds=[('sb_incantation', 'frame', 'street', 185, -25.5), ('sb_in_search_of_solitude', 'charge', 'toronto', 86, -25.5)]),
 4: dict(title='The Big Bang', card=('sb_in_search_of_solitude', 90.0), beds=[('sb_in_search_of_solitude', 'see', 'after', 325, -25.5), ('sb_horizons', 'google', 'pieces', 128, -25.5)]),
 5: dict(title='Boom and Bust', card=('sb_horizons', 60.0), beds=[('sb_horizons', 'mining', 'arm', 50, -25.5), ('sb_goliath', 'regs', 'chatgpt', 134, -25.5)]),
 6: dict(title='The Gold Rush', card=('sb_call_to_adventure', 60.0), beds=[('sb_call_to_adventure', 'runs', 'y2023', 112, -25.5), ('sb_golden_hour', 'ladder', 'money', 49, -25.5)]),
 7: dict(title='The Circle', card=('sb_goliath', 90.0), beds=[('sb_goliath', 'deepseek', 'critics', 241, -25.5), ('sb_anabasis_i', 'memo', 'two', 125, -25.5)]),
 8: dict(title='The Jensen Way', card=('sb_golden_hour', 90.0), beds=[('sb_golden_hour', 'man', 'family', 191, -25.5), ('sb_hymn_to_the_dawn', 'priem', 'island', 142, -25.5)]),
 9: dict(title='The Island', card=('sb_hymn_to_the_dawn', 120.0), beds=[('sb_hymn_to_the_dawn', 'fabless', 'bold', 307, -25.5), ('sb_cirrus', 'top', 'between', 166, -25.5)]),
 10: dict(title='The Chip War', card=('sb_anabasis_i', 120.0), beds=[('sb_anabasis_i', 'rule', 'h200', 263, -25.5), ('sb_incantation', 'council', 'ten', 82, -25.5)]),
 11: dict(title='The Week', card=('sb_beautiful_oblivion', 150.0), beds=[('sb_beautiful_oblivion', 'sunday', 'forecast', 114, -25.5), ('sb_filaments', 'jones', 'outro', 72, -25.5)]),
}
