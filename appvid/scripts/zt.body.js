const s=i=>S('c8',i);
seq('A',12,{src:'chat: illustration  ·  right: the real app, running live'},g=>{const W=workspace(g,{v:2});
  W.C.sent('Just me, on my phone and my laptop. I can add a habit…').reply('Here is your habit tracker.',-5,{chip:'Habit tracker',quiet:1});
  W.C.say('One: show the last seven days as dots under each habit.',1,3,3.4).think(3.6,5.2).reply('Done. Seven dots under each habit.',5.3);
  W.L.seed([['Walk 20 minutes',1],['Read 10 pages',0]]).add('Stretch',5.8,6.8,7.2).tick(1,8.2).hl('.ring',8.4,9.6).tick(2,9.4).del(2,10.6);keys(g,['⌘','R'],1500,20,9.0)});
seq('B',DUR,{},g=>{const L=liveApp(g,{x:260,y:90,w:1400,h:900,vw:1000,v:4,center:1});L.seed([['Walk 20 minutes',1],['Read 10 pages',1],['Stretch',0]]).reload(14).width(16,18,1000,390).tick(2,21)});
finishLive();
