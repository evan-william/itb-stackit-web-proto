import {test,expect,Page} from '@playwright/test'
import {mkdirSync} from 'node:fs'
mkdirSync('screenshots',{recursive:true})
test('wallpaper pauses during scroll and resumes when idle',async({page})=>{
 await page.setViewportSize({width:390,height:650})
 await page.goto('/#/team')
 const blob=page.locator('.app-wall .running .mesh i').first()
 await expect(blob).toHaveCSS('animation-play-state','running')
 await page.evaluate(async()=>{
  for(let i=0;i<12;i++){
   scrollTo(0,i*16)
   await new Promise(requestAnimationFrame)
  }
 })
 await expect(blob).toHaveCSS('animation-play-state','paused',{timeout:150})
 await expect(blob).toHaveCSS('animation-play-state','running')
})
test('touch opens the sample project and module details',async({browser})=>{
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,baseURL:'http://127.0.0.1:4175'})
 try{
  await page.goto('/')
  await page.evaluate(()=>document.fonts.ready)
  await page.getByRole('link',{name:'Open the sample project'}).first().tap()
  await expect(page).toHaveURL(/#\/team$/)
  const first=page.locator('.row').first()
  await first.locator('summary').tap()
  await expect(first).toHaveAttribute('open','')
 }finally{await page.close()}
})
test('spacing across viewports including opened sample cards',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 for(const width of [320,360,390,430,600,700,768,900,1024,1100,1366,1920]){
  await page.setViewportSize({width,height:844})
  for(const route of ['', 'team', 'check']){
   await page.goto('/#/'+route)
   await expect(page.locator('main h1')).toBeVisible()
   expect(await page.evaluate(()=>document.documentElement.scrollWidth),route+' at '+width).toBeLessThanOrEqual(width)
   if(route===''){
    const code=page.locator('.stage .code-scroll')
    if(width>=360)expect(await code.evaluate(el=>el.scrollWidth-el.clientWidth),'hero code at '+width).toBeLessThanOrEqual(1)
    await expect(page.getByText('Demo-day rehearsal for student dev teams')).toHaveCount(0)
    if(width===390)await page.locator('.stage').screenshot({path:'screenshots/mobile-hero-detail.png',animations:'disabled'})
   }
   if(route==='team'){
    const first=page.locator('.row').first()
    await first.locator('summary').click()
    const margin=await first.locator('p').evaluate(el=>el.getBoundingClientRect().left-el.parentElement!.getBoundingClientRect().left)
    expect(margin).toBeGreaterThanOrEqual(16)
    if(width===390)await first.screenshot({path:'screenshots/mobile-open-module.png'})
   }
  }
 }
})
async function restartProject(p:Page){
 await p.getByRole('button',{name:/Restart sample project/}).click()
 await p.getByRole('button',{name:'Restart',exact:true}).click()
}
const revA=['51000','11111','It never returns more than 15.']
const revB=['54000','57000','Only orders with exactly 5 items.']
const wrong=['54000','11110','It returns 0 whenever qty is below 5.']
async function answer(p:Page,values:(string|null)[],predict=2){
 await p.getByRole('button',{name:new RegExp('^'+predict+' ')}).click()
 for(const [i,v] of values.entries()){
  if(v===null)await p.getByRole('button',{name:'Flag question',exact:true}).click()
  else await p.getByRole('radio',{name:new RegExp(v.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&')+'$')}).check()
  await p.getByRole('button',{name:i===2?'Submit answers':'Next question'}).click()
 }
}
const shot=async(p:Page,name:string)=>{await p.screenshot({path:'screenshots/'+name+'.png',animations:'disabled'})}
test('A D E F: pass, retake, teammate, expiry and new keys',async({page:p})=>{
 await p.setViewportSize({width:1920,height:1080});await p.goto('/');await p.waitForTimeout(4900)
 await shot(p,'desktop-home-hero')
 await p.getByRole('link',{name:'Try one question'}).first().click();await answer(p,revA)
 await expect(p.getByText('You can explain this module.')).toBeVisible();await expect(p.getByText(/You underestimated by 1/)).toBeVisible()
 await shot(p,'desktop-result-pass');await p.getByRole('link',{name:'Retake the check'}).click();await answer(p,revA)
 await expect(p.getByText(/already counted/)).toBeVisible();await p.getByRole('link',{name:'Retake the check'}).click();await answer(p,wrong);await expect(p.getByText(/earlier pass/)).toBeVisible()
 await p.getByRole('link',{name:'See team coverage'}).click();await expect(p.getByText('One person only')).toBeVisible()
 await p.getByRole('button',{name:'Simulate a teammate passing'}).click();await expect(p.getByText('4 of 5 modules')).toBeVisible();await shot(p,'desktop-team-2of4')
 await p.getByRole('button',{name:'Simulate a code change'}).click();await expect(p.getByText('2 result(s) on a1f3c9e expired.')).toBeVisible();await shot(p,'desktop-change-sheet')
 await p.getByRole('link',{name:'Re-check cart/pricing.py'}).click();await answer(p,revB);await expect(p.getByText(/Team coverage is now 1\/4/).first()).toBeVisible()
})
test('B C G H: misses, rotation, flags, history, reset',async({page:p})=>{
 await p.setViewportSize({width:1366,height:768});await p.emulateMedia({reducedMotion:'reduce'})
 await p.goto('/');await p.getByRole('link',{name:'Try one question'}).first().click();await answer(p,wrong,3)
 await expect(p.getByText('Why your answer fails')).toHaveCount(3);await p.getByRole('link',{name:'Try again'}).click();await answer(p,[revA[0],null,revA[2]])
 await expect(p.getByText(/You got 2 of 2/)).toBeVisible();await p.getByRole('link',{name:'Retake the check'}).click();await answer(p,[null,null,revA[2]])
 await expect(p.getByText('Too few scored questions.')).toBeVisible();await p.locator('.navigation').getByRole('link',{name:'Team coverage'}).click();await restartProject(p);await expect(p).toHaveURL(/#\/team$/);expect(await p.evaluate(()=>localStorage.getItem('explainback.demo.v1'))).toBeNull()
 await p.goto('/#/');await p.getByRole('link',{name:'Try one question'}).first().click();await p.getByRole('button',{name:'2 Two'}).click();await p.keyboard.press('b');await p.goBack();await p.goForward();await p.reload();await expect(p.getByRole('radio',{checked:true})).toHaveCount(1)
})
for(const [name,width,height] of [['desktop',1920,1080],['laptop',1366,768],['mobile',390,844]] as const){
 test(name+' layout and keyboard',async({page:p})=>{
 const issues:string[]=[];p.on('pageerror',e=>issues.push(e.message));p.on('console',m=>{if(['error','warning'].includes(m.type()))issues.push(m.text())})
 await p.emulateMedia({reducedMotion:'reduce'});await p.setViewportSize({width,height});await p.goto('/')
 await expect(p.getByRole('button',{name:/Replay/})).toBeHidden()
 const stage=await p.locator('.stage').boundingBox();if(width>=1100)expect(stage!.y+stage!.height).toBeLessThanOrEqual(height)
 expect(await p.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
 const cta=await p.getByRole('link',{name:'Open the sample project'}).first().boundingBox()
 expect(cta!.y+cta!.height).toBeLessThanOrEqual(height)
 if(name!=='desktop')await shot(p,name+'-home-hero')
 await p.getByRole('link',{name:'Try one question'}).first().focus();await p.keyboard.press('Enter');await p.getByRole('button',{name:'2 Two'}).focus();await p.keyboard.press('Enter')
 await shot(p,name+'-check-q1');if(width>=1100)expect(await p.evaluate(()=>document.documentElement.scrollHeight)).toBeLessThanOrEqual(height)
 for(const k of ['b','c','a']){await p.keyboard.press(k);await p.keyboard.press('Enter')}
 await expect(p.getByText('You can explain this module.')).toBeVisible()
 if(name==='mobile'){await shot(p,'mobile-result-pass');await p.getByRole('link',{name:'See team coverage'}).click();await shot(p,'mobile-team')}
 expect(issues).toEqual([])
 })
}


test('team cap, commit history, modal keyboard, reset and unknown route', async({page:p})=>{
 await p.goto('/#/team')
 const peer=p.getByRole('button',{name:'Simulate a teammate passing'})
 for(let i=0;i<3;i++)await peer.click()
 await expect(peer).toBeDisabled()
 await p.getByRole('link',{name:'Take the check'}).click();await answer(p,revA)
 await p.getByRole('link',{name:'See team coverage'}).click()
 await expect(p.getByText('Everyone',{exact:true})).toBeVisible()
 await p.getByRole('button',{name:'Simulate a code change'}).click()
 const dialog=p.getByRole('dialog')
 for(let i=0;i<5;i++){await p.keyboard.press('Tab');expect(await dialog.evaluate(d=>d.contains(document.activeElement))).toBe(true)}
 await p.keyboard.press('Escape');await expect(dialog).toHaveCount(0)
 await expect(p.locator('#commit')).toBeFocused()
 await restartProject(p)
 await p.goto('/#/team');await p.getByRole('button',{name:'Simulate a code change'}).click()
 await p.goBack();await expect(p).toHaveURL(/#\/team$/);await expect(dialog).toHaveCount(0)
 await p.goto('/#/unknown');await expect(p).toHaveURL(/#\/$/)
})

test('pinned story advances and rewinds, evidence renders',async({page:p})=>{
 await p.setViewportSize({width:1920,height:1080});await p.goto('/')
 const active=(label:string)=>p.locator('.story nav [aria-current=step]').filter({hasText:label})
 await p.getByRole('button',{name:'How it works'}).click()
 await expect(p.locator('.story h2')).toBeInViewport()
 await expect(active('Predict')).toBeVisible()
 const seek=async(i:number)=>{
  await p.locator('#how').evaluate((el,index)=>window.scrollTo(0,window.scrollY+el.getBoundingClientRect().top+(el.clientHeight-innerHeight)*(index+.25)/5),i)
 }
 await seek(1);await expect(active('Answer alone')).toBeVisible();await shot(p,'desktop-story-s2')
 await seek(4);await expect(active('Expire on change')).toBeVisible();await shot(p,'desktop-story-s5')
 await seek(3);await expect(active('Share a count')).toBeVisible()
 await seek(2);await expect(active('See why')).toBeVisible()
 await seek(0);await expect(active('Predict')).toBeVisible()
 await p.locator('.data-art').first().evaluate(el=>el.closest('section')?.scrollIntoView())
 await expect(p.getByText('95.97%',{exact:true}).first()).toBeVisible({timeout:7000});await shot(p,'desktop-evidence')
 await p.setViewportSize({width:390,height:844});await expect(p.locator('.stacked .story-window')).toHaveCount(5)
})

test('polished header, sample disclosure and safe restart',async({page:p})=>{
 await p.emulateMedia({reducedMotion:'reduce'})
 for(const [width,height] of [[360,800],[390,844],[768,1024],[1366,768],[1920,1080]] as const){
  await p.setViewportSize({width,height});await p.goto('/#/')
  const header=p.locator('.navigation')
  await expect(header).toBeVisible()
  expect(await header.evaluate(e=>[Math.round(e.getBoundingClientRect().top),e.clientHeight+1])).toEqual([0,width<700?52:56])
  expect(await p.locator('.stage .code-scroll').evaluate(e=>e.scrollWidth-e.clientWidth)).toBeLessThanOrEqual(1)
  expect(await p.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>getComputedStyle(e).backdropFilter!=='none').length)).toBe(0)
  const about=p.locator('.hero').getByRole('button',{name:/live vs/})
  await about.click();await expect(p.getByRole('dialog',{name:'About this demo'})).toBeVisible()
  await p.keyboard.press('Escape');await expect(about).toBeFocused()
 }
 await p.goto('/#/team')
 const restart=p.getByRole('button',{name:/Restart sample project/})
 await expect(restart).toBeDisabled()
 await p.getByRole('button',{name:'Simulate a teammate passing'}).click()
 await restart.click();await p.getByRole('button',{name:'Cancel'}).click()
 await expect(restart).toBeFocused()
 await restart.click();await p.keyboard.press('Escape');await expect(restart).toBeFocused()
 await restartProject(p)
 await expect(restart).toBeDisabled()
 await expect(p.getByRole('status')).toContainText('Sample project restarted.')
 expect(await p.evaluate(()=>localStorage.getItem('explainback.demo.v1'))).toBeNull()
})
