// node h1/dump.js name=url ...  -> dl/txt/<name>.txt (page text) and <name>.links (text|href)
const { chromium } = require('/home/claude/amongus/h1/node_modules/playwright-core'); const fs = require('fs');
(async () => { const b = await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  for (const a of process.argv.slice(2)) { const i = a.indexOf('='); const n = a.slice(0,i), u = a.slice(i+1);
    const p = await b.newPage(); try { await p.goto(u,{waitUntil:'domcontentloaded',timeout:60000}); } catch(e){ console.log(n,'goto',e.message.slice(0,80)); } await p.waitForTimeout(3500);
    try { fs.writeFileSync(`/home/claude/amongus/dl/txt/${n}.txt`, await p.evaluate(() => document.body.innerText));
      fs.writeFileSync(`/home/claude/amongus/dl/txt/${n}.links`, (await p.evaluate(() => [...document.querySelectorAll('a')].map(a => a.innerText.trim().replace(/\s+/g,' ').slice(0,90)+'|'+a.href).filter(x => x.length>12))).join('\n')); console.log(n,'ok'); } catch(e){ console.log(n,'ERR'); }
    await p.close(); }
  await b.close(); })();
