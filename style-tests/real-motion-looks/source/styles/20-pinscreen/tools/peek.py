import sys,os
src=open('/Users/giovanni/TheRewrite-lab/proj/shared/mocap/peek.py').read()
src=src.replace("out = os.path.join(HERE, f'peek_{c}.jpg')","out = os.path.join('/Users/giovanni/TheRewrite-lab/proj/styles/20-pinscreen/tools', f'peek_{c}.jpg')")
src=src.replace("HERE = os.path.dirname(os.path.abspath(__file__))","HERE = '/Users/giovanni/TheRewrite-lab/proj/shared/mocap'")
exec(compile(src,'peek','exec'))
