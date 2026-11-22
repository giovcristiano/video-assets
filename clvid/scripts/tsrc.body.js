function posterArt(b){const d=mk(b,'','','position:absolute;inset:0;background:#f4f3ee;display:flex;align-items:center;justify-content:center');const p=mk(d,'','','width:470px;height:640px;background:#ffde59;border-radius:6px;box-shadow:0 14px 40px rgba(0,0,0,.18);position:relative;overflow:hidden;padding:44px 40px;color:#2a1a5e');
  p.innerHTML=`<div style="position:absolute;right:-60px;top:-60px;width:240px;height:240px;border-radius:50%;background:#ff6b9a"></div><div style="position:absolute;left:-40px;bottom:-50px;width:180px;height:180px;border-radius:50%;background:#4cc9f0"></div>
  <div style="position:relative;font:800 26px Inter;letter-spacing:.06em">SATURDAY 10 AM</div><div style="position:relative;font:900 92px/0.9 Inter;margin-top:14px;color:#2a1a5e">BAKE<br>SALE!</div>
  <div style="position:relative;margin-top:34px;background:#fff;border-radius:14px;padding:18px 22px;font:700 26px/1.7 Inter">Cupcakes <span style="float:right">$3</span><br>Brownies <span style="float:right">$4</span><br>Lemon slice <span style="float:right">$3</span><br>Cookies <span style="float:right">$2</span></div>
  <div style="position:relative;font:600 20px Inter;margin-top:20px">School hall · all money to the library</div>`;return p}
function toolArt(b,a,o){const d=mk(b,'','','position:absolute;inset:0;background:#fafaf7;padding:48px 56px;font:400 22px Inter;color:#1f1e1c');
  d.innerHTML='<div style="font:700 34px Inter">What’s left this month</div><div style="color:#8b887f;margin:6px 0 26px;font-size:19px">Type your income and bills. Everything adds up as you go.</div>';
  const rows=[['Income',4200],['Rent',1850],['Power and internet',210],['Phone',45],['Groceries',620],['Transport',160]],F=[];
  rows.forEach(([n,v],i)=>{const r=mk(d,'',`<span style="flex:1;font-weight:${i?500:700}">${n}</span><span class="iv" style="width:200px;height:52px;border-radius:12px;border:1.5px solid #dcd9cf;background:#fff;display:flex;align-items:center;padding:0 16px;font:600 22px Inter"></span>`,'display:flex;align-items:center;height:66px');F.push([r.querySelector('.iv'),v,a+i*.42])});
  const tot=mk(d,'','','margin-top:22px;border-radius:18px;background:#1f1e1c;color:#fff;padding:22px 28px;display:flex;align-items:center;justify-content:space-between;font:600 24px Inter');tot.innerHTML='<span>Left to spend</span><b style="font:800 40px Inter;color:#8cd8a4">$0</b>';const tb=tot.querySelector('b');
  on(t=>{let inc=0,out=0;F.forEach(([e,v,at],i)=>{const k=prog(t,at,at+.35),sv=String(v),shown=sv.slice(0,Math.round(sv.length*k));e.textContent=shown?'$'+shown:'';const num=+shown||0;if(i)out+=num;else inc=num});tb.textContent='$'+Math.max(0,inc-out).toLocaleString('en-AU')});return d}

const NS={nodrift:1,nocut:1,light:1};let _i=0;const slot=(build)=>{const a=_i;_i++;seq('T'+a,_i,NS,g=>build(g,a))};
/* 0: the app, greeting */
slot((g,a)=>{const A=capp(g,{recents:['Tokyo trip','Lease questions','Office move plan','Bake sale poster'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',-5)});
/* 1: the four-part message */
slot((g,a)=>{const card=mk(g,'kuser','','position:absolute;left:300px;top:300px;width:1320px;font-size:40px;line-height:1.7;padding:40px 48px;border-radius:28px;background:#f0eee6');
  const P=[['Write a short email to my landlord, Mark. ','217,119,87'],['The heater has been broken for two weeks. ','92,158,224'],['I need it fixed this week. ','217,119,87'],['Firm but friendly. ','88,176,124'],['Under 120 words.','201,154,46']];
  card.innerHTML=P.map(([x,c])=>`<span style="background:rgba(${c},.28);box-shadow:0 4px 0 rgb(${c});border-radius:8px">${x}</span>`).join('')});
/* 2: number one */
slot((g,a)=>{const box=mk(g,'','','position:absolute;left:560px;top:200px;width:800px;height:640px;border-radius:28px;background:#fbfaf8;overflow:hidden');
  mk(box,'','<b style="font:700 34px Inter,sans-serif;color:#1f1e1c">Top Free Apps</b><span style="font:500 21px Inter,sans-serif;color:#8b887f;margin-left:16px">iPhone  ·  United States</span>','position:absolute;left:36px;top:30px;display:flex;align-items:baseline');
  for(let n=1;n<=5;n++){const r=mk(box,'','',`position:absolute;left:${n===1?24:36}px;right:${n===1?24:36}px;top:${100+(n-1)*104}px;height:90px;display:flex;align-items:center;gap:24px;${n===1?'background:#fff;border-radius:18px;box-shadow:0 10px 40px rgba(0,0,0,.14),0 0 0 5px rgba(217,119,87,.45);padding:0 12px':''}`);
    r.innerHTML=n===1?`<span style="width:70px;font:700 40px Inter;color:#d97757;text-align:right">1</span><span style="width:76px;height:76px;border-radius:18px;background:#fff;border:1.5px solid #e2dfd5;display:flex;align-items:center;justify-content:center"><i style="width:50px;height:50px;background:url(../real/claude_spark.png) center/contain no-repeat;display:block"></i></span><span><b style="display:block;font:700 32px Inter;color:#1f1e1c">Claude</b><span style="font:500 20px Inter;color:#8b887f">Anthropic</span></span>`
    :`<span style="width:70px;font:600 30px Inter;color:#8b887f;text-align:right">${n}</span><span style="width:76px;height:76px;border-radius:18px;background:hsl(${n*47},14%,${74-(n%3)*6}%)"></span><span><span style="display:block;width:${170+(n*53)%170}px;height:20px;border-radius:6px;background:#d6d3c9"></span><span style="display:block;width:${100+(n*31)%100}px;height:15px;border-radius:5px;background:#e6e3da;margin-top:12px"></span></span>`}});
/* 3: a poster artifact beside the chat */
slot((g,a)=>{const A=capp(g,{recents:['Office move deck','Office move plan'],sw:260,title:'Bake sale'});A.sent('Make a poster for our bake sale. Bright colours, big price list.',-5);A.reply('Here’s your poster.',-5,{dur:.1,quiet:1});const P=A.panel({at:-5,title:'Bake sale poster'});posterArt(P.body)});
/* 4: the model menu */
slot((g,a)=>{const A=capp(g,{recents:['Job offer','Birthday dinner'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',-5);
  kmenu(A,[[null,'Opus','Thinks hardest, for difficult work'],[null,'Sonnet','Smart and fast, for everyday work','<span>'+KS('check',24,'#d97757',2.4)+'</span>'],[null,'Haiku','Fastest, for quick simple jobs'],'-',[null,'Fable<span class="ktag">Paid plans</span>','The most capable Claude']],-5,undefined,{right:60,w:520,sel:[[1,-5]]})});
/* 5: the bills tool */
slot((g,a)=>{const A=capp(g,{recents:['Bake sale poster','Office move deck'],sw:260,title:'Monthly bills'});A.sent('Make me a tool where I type in my monthly bills, and it shows me what’s left to spend.',-5);A.reply('Here it is.',-5,{dur:.1,quiet:1});const P=A.panel({at:-5,title:'Monthly bills'});toolArt(P.body,-5)});
/* 6: Tokyo plan */
slot((g,a)=>{const A=capp(g,{recents:['Tokyo trip','Lease'],title:'Tokyo trip'});A.sent('I’m going to Tokyo for five days in April with my partner. We love food and walking, and we’re not into museums. Plan our days.',-5);
  A.reply('# Day 1: Shibuya and Harajuku\n- Walk Cat Street, then gyoza in a tiny Shibuya counter bar\n# Day 2: Asakusa and the river\n- Riverside walk under the cherry blossoms\n# Day 3: Tsukiji and Ginza\n- Breakfast sushi at the outer market',-5,{dur:.1,quiet:1,fs:26})});
/* 7: the four-part message, narrow and big */
slot((g,a)=>{const card=mk(g,'kuser','','position:absolute;left:560px;top:160px;width:800px;font-size:48px;line-height:1.6;padding:40px 48px;border-radius:32px;background:#f0eee6');
  const P=[['Write a short email to my landlord, Mark. ','217,119,87'],['The heater has been broken for two weeks. ','92,158,224'],['I need it fixed this week. ','217,119,87'],['Firm but friendly. ','88,176,124'],['Under 120 words.','201,154,46']];
  card.innerHTML=P.map(([x,c])=>`<span style="background:rgba(${c},.28);box-shadow:0 5px 0 rgb(${c});border-radius:8px">${x}</span>`).join('')});
finish();
