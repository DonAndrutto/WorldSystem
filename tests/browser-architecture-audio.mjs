// Chromium verification. Serve the repo, then run with the same
// WORLDSYSTEM_URL and WORLDSYSTEM_PLAYWRIGHT options as browser-ui.mjs.
import assert from 'node:assert/strict';
import { enterWorld } from './fixtures/entry.mjs';
import {createRequire} from 'node:module';
import {instrumentWebAudio} from './fixtures/web-audio.mjs';
const {chromium}=createRequire(import.meta.url)(process.env.WORLDSYSTEM_PLAYWRIGHT||'playwright');
const browser=await chromium.launch({channel:process.env.WORLDSYSTEM_CHANNEL||'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const url=process.env.WORLDSYSTEM_URL||'http://127.0.0.1:4174/';
try {
  for(const viewport of [{width:1440,height:1000},{width:390,height:844}]) {
    const context=await browser.newContext({viewport,serviceWorkers:'block'});
    await context.addInitScript(()=>{
      localStorage.setItem('ws-game-onboarded','1'); localStorage.setItem('ws-game-walkthrough-v1','dismissed');localStorage.setItem('ws-game-view','world');
      localStorage.setItem('ws-index','0');localStorage.setItem('ws-hint','1');localStorage.setItem('ws-motion','0');
      localStorage.setItem('ws-intro-seen','1');
    });
    await context.addInitScript(instrumentWebAudio);
    const page=await context.newPage(),errors=[],failed=[],mp3Requests=[];
    page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE',e.message);});
    page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error('CONSOLE',m.text().slice(0,1500));}});
    page.on('requestfailed',r=>failed.push(r.url()));
    page.on('request',r=>{if(/\.mp3($|\?)/i.test(r.url()))mp3Requests.push(r.url());});
    const ready=async()=>{
      try {await page.waitForFunction(()=>window.WorldSystemReady);}
      catch(error) {console.error(JSON.stringify({errors,failed,status:await page.locator('.intro-status').innerText()}));throw error;}
      await enterWorld(page, { preserveGesture: true });
    };
    const mode=async(name)=>{await page.locator('[data-menu=mode]>summary').click();await page.locator('[data-mode='+name+']').click();};
    const options=async()=>{if(!await page.locator('[data-menu=options]').evaluate(e=>e.open))await page.locator('[data-menu=options]>summary').click();};
    const synthRunning=async()=>{
      try { await page.waitForFunction(()=>window.__audio.music.some(c=>c.ctx.state==='running') && window.__audio.notes>0); }
      catch (error) {
        console.error('Audio after a gesture',await page.evaluate(()=>window.__audio.contexts.map(c=>({
          state:c.ctx.state, outputs:c.buses.length, notes:c.oscillators, sources:c.sources
        }))));
        throw error;
      }
    };
    await page.goto(url);await ready();
    assert.equal(await page.locator('#g-music').isChecked(),true);
    await page.keyboard.press('Tab');   // a real navigation key unlocks Web Audio synthesis
    await synthRunning();
    const oscAfterExplore=await page.evaluate(()=>window.__audio.notes);
    await mode('wheel');
    await page.waitForFunction(n=>window.__audio.notes>n,oscAfterExplore);
    const oscAfterWheel=await page.evaluate(()=>window.__audio.notes);
    await mode('game');
    await page.waitForFunction(n=>window.__audio.notes>n,oscAfterWheel);
    await options();await page.locator('#g-music').uncheck();
    assert.equal(await page.evaluate(()=>localStorage.getItem('ws-music')),'0');
    assert.equal(await page.locator('#g-sound').isChecked(),true,'Music mute leaves square effects enabled');
    // Stop only after the 800 ms fade. Effects remain live in their own context.
    await page.waitForFunction(()=>window.__audio.volume<.01);
    await page.waitForTimeout(800); // a slow frame can delay the scheduled stop
    const oscWhenMuted=await page.evaluate(()=>window.__audio.notes);
    await page.waitForTimeout(1000);
    assert.equal(await page.evaluate(()=>window.__audio.notes),oscWhenMuted,'Muted music stops scheduling new oscillators');
    await page.reload();await ready();
    assert.equal(await page.locator('#g-music').isChecked(),false,'Explicit mute survives reload');
    await mode('game');
    await page.waitForTimeout(300);
    assert.equal(await page.evaluate(()=>window.__audio.music.length),0,'Muted Game does not start synthesis');
    await options();await page.locator('#g-music').check();await synthRunning();
    // Exercise visibility lifecycle deterministically in headless Chrome.
    const oscBeforeHide=await page.evaluate(()=>window.__audio.notes);
    await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));});
    await page.waitForTimeout(350);
    const oscWhileHidden=await page.evaluate(()=>window.__audio.notes);
    await page.waitForTimeout(350);
    assert.equal(await page.evaluate(()=>window.__audio.notes),oscWhileHidden,'Hidden tab halts synthesis scheduling');
    await page.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});
    await page.waitForFunction(n=>window.__audio.notes>n,Math.max(oscBeforeHide,oscWhileHidden));
    await mode('astrology');
    assert.equal(await page.locator('[data-mode=astrology]').getAttribute('aria-pressed'),'true');
    await page.locator('.jy-panel').waitFor({state:'visible'});
    await mode('explore');
    const geometry=await page.evaluate(async()=>{
      const THREE=await import('three'),stage=document.querySelector('three-d-stage');
      const world=stage._object;world.updateMatrixWorld(true);
      const bins=new Map();let missingUV=0;
      world.traverse(o=>{
        if(o.isMesh && o.name.startsWith('heaven_')) {
          if(!bins.has(o.name))bins.set(o.name,new THREE.Box3());bins.get(o.name).expandByObject(o);
          if(o.material.bumpMap && !o.geometry.attributes.uv)missingUV++;
        }
      });
      return {missingUV,levels:[...bins].sort((a,b)=>a[1].min.y-b[1].min.y)
        .map(([id,b])=>({id,width:b.max.x-b.min.x,bottom:b.min.y,top:b.max.y}))};
    });
    assert.equal(geometry.levels.length,21);assert.equal(geometry.missingUV,0);
    for(let i=1;i<21;i++){
      assert.ok(geometry.levels[i].width>geometry.levels[i-1].width,'Progressively wider rendered realms');
      assert.ok(geometry.levels[i].bottom-geometry.levels[i-1].top>.008,'Clear gaps between rendered realms');
    }
    if(process.env.WORLDSYSTEM_SCREENSHOTS){
      await page.waitForTimeout(1200); // finish the Explorer camera flight
      await page.evaluate(async()=>{
        const THREE=await import('three'),stage=document.querySelector('three-d-stage');
        const box=new THREE.Box3();stage._object.traverse(o=>{if(o.isMesh && /^(vaijayanta_|sudarshana_city|nandana)/.test(o.name))box.expandByObject(o);});
        const center=box.getCenter(new THREE.Vector3());
        stage._controls.target.copy(center);stage._camera.position.copy(center).add(new THREE.Vector3(.29,.15,.34));
        stage._controls.update();
      });
      await page.waitForTimeout(400);
      await page.screenshot({path:process.env.WORLDSYSTEM_SCREENSHOTS+'/palace-'+viewport.width+'.png'});
      await mode('game');await synthRunning();
      await page.waitForTimeout(1200);
      await page.screenshot({path:process.env.WORLDSYSTEM_SCREENSHOTS+'/game-'+viewport.width+'.png'});
    }
    assert.deepEqual(mp3Requests,[],'No pre-rendered MP3 audio files are fetched');
    assert.deepEqual(errors,[],'No runtime or shader errors');assert.deepEqual(failed,[],'All local scene and soundtrack resources load');
    console.log('PASS rendered realm progression and Web Audio soundtrack synthesis, mute, reload and lifecycle',JSON.stringify(viewport));
    await context.close();
  }
  // A fresh installed copy must synthesize the soundtrack after network access ends.
  const context=await browser.newContext({viewport:{width:390,height:844}});
  await context.addInitScript(()=>{
    localStorage.setItem('ws-game-onboarded','1'); localStorage.setItem('ws-game-walkthrough-v1','dismissed');localStorage.setItem('ws-motion','0');
    localStorage.setItem('ws-intro-seen','1');
  });
  await context.addInitScript(instrumentWebAudio);
  const page=await context.newPage();
  await page.goto(url);await page.waitForFunction(()=>window.WorldSystemReady);
  await enterWorld(page);
  await page.waitForFunction(()=>navigator.serviceWorker.controller,undefined,{timeout:90000});
  await context.setOffline(true);await page.reload();
  await page.waitForFunction(()=>window.WorldSystemReady);
  await enterWorld(page);
  await page.locator('[data-menu=mode]>summary').click();await page.locator('[data-mode=game]').click();
  await page.waitForFunction(()=>window.__audio.music.some(c=>c.ctx.state==='running') && window.__audio.notes>0);
  console.log('PASS installed offline scene and live Web Audio soundtrack synthesis');
  await context.close();
} finally {await browser.close();}
