"""Passages captured from real PDFs (NASA's oral-history transcripts, investors' letters)."""
KOE = dict(pdf='docs/koenigsmann.pdf', url='https://www.nasa.gov/wp-content/uploads/2025/06/koenigsmannh-1-15-13.pdf', note='NASA JSC Oral History, Hans Koenigsmann, 15 Jan 2013')
SHO = dict(pdf='docs/shotwell.pdf', url='https://www.nasa.gov/wp-content/uploads/2025/06/shotwellge-1-15-13.pdf', note='NASA JSC Oral History, Gwynne Shotwell, 15 Jan 2013')
CII = dict(pdf='docs/cii.pdf', url='https://www.cii.org/files/issues_and_advocacy/correspondence/2026/06-09-26%20CII%20Letter%20to%20SpaceX%20(Final).pdf', note='Council of Institutional Investors, letter to SpaceX, 9 Jun 2026')
PDFS = [
 dict(name='koe_head', anchor='ORAL HISTORY TRANSCRIPT', hl={}, before=4, after=8, top_of_page=True, **KOE),
 dict(name='koe_number', anchor='we changed one number', hl={'one': 'we changed one number, nothing else'}, before=2, after=2, **KOE),
 dict(name='koe_seven', anchor='number seven', hl={'seven': 'number seven'}, before=2, after=1, **KOE),
 dict(name='koe_heart', anchor='heartbreaking', hl={'heart': 'heartbreaking'}, before=1, after=1, **KOE),
 dict(name='koe_sight', anchor='flew out of sight', hl={'sight': 'at least it flew out of sight'}, before=2, after=1, **KOE),
 dict(name='koe_boat', anchor='take the boat', hl={'boat': 'we would take the boat'}, before=1, after=1, **KOE),
 dict(name='koe_parts', anchor='components now ourselves', hl={'parts': 'We build a lot of components now ourselves'}, before=1, after=1, **KOE),
 dict(name='koe_cars', anchor='What are cars doing', hl={'cars': 'What are cars doing', 'cells': "what's done in cell phones"}, before=2, after=1, **KOE),
 dict(name='koe_step', anchor='one big step', hl={'step': 'step up to the same level as any other aerospace company in one big step'}, before=1, after=1, **KOE),
 dict(name='sho_278', anchor='$278 million originally', hl={'m': '$278 million originally', 'big': 'many factors larger than any contract we had received'}, before=1, after=1, **SHO),
 dict(name='sho_cost', anchor='cost-plus contract', hl={'cost': 'not to minimize cost', 'effort': "it's to maximize effort"}, before=1, after=1, **SHO),
 dict(name='sho_sure', anchor='going to make it', hl={'sure': "I wasn't actually sure we were going to make it"}, before=2, after=1, **SHO),
 dict(name='sho_pres', anchor='asked me to be President', hl={'pres': 'Elon asked me to be President'}, before=1, after=1, **SHO),
 dict(name='cii_single', anchor='go to market with a single class', hl={'single': 'go to market with a single class of voting stock'}, before=2, after=2, **CII),
 dict(name='cii_head', anchor='Elon Musk', hl={}, before=6, after=6, top_of_page=True, page=0, **CII),
]
