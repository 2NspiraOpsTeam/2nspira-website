import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const base=process.argv[2]||'http://localhost:3398';
const output=process.argv[3]||'/tmp/retired-advisory-qa';
await mkdir(output,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
let checks=0;const check=(value,label)=>{assert.ok(value,label);checks++};
const local=base.includes('localhost');
const errors=[];
for(const width of [1440,768,390]){
 const ctx=await browser.newContext({viewport:{width,height:1000},...(local?{extraHTTPHeaders:{'x-forwarded-proto':'https'}}:{})});
 const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));
 for(const route of ['/','/services','/websites','/custom-software-development','/ai-enablement','/managed-services-support','/contact','/who-we-serve/startups-entrepreneurs','/who-we-serve/technology-leaders-teams']){
  const r=await page.goto(base+route,{waitUntil:'networkidle'});check(r.status()===200,`${width} ${route} renders`);
  check(await page.locator('a[href*="/technology-advisory"],a[href*="/fractional-cio"]').count()===0,`${route} no retired links`);
  check(!/Technology (?:Advisory & Leadership|Leadership & Advisory)|Fractional CIO/.test(await page.locator('body').innerText()),`${route} no retired service pitch`);
  check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${width} ${route} no overflow`);
  const schemas=(await page.locator('script[type="application/ld+json"]').allTextContents()).map(JSON.parse);
  const nodes=schemas.flatMap(x=>x['@graph']||[x]);
  const org=nodes.find(x=>x['@type']==='Organization');check(org?.hasOfferCatalog?.itemListElement.length===3,'three core organization offers');
  check(org.hasOfferCatalog.itemListElement.every(x=>['/websites','/custom-software-development','/ai-enablement'].some(p=>x.itemOffered.url.endsWith(p))),'correct core offers');
  check(!JSON.stringify(schemas).includes('/technology-advisory'),'no retired schema');
  if(route==='/'||route==='/services'){
   for(const sel of ['meta[name="description"]','meta[property="og:description"]','meta[name="twitter:description"]']){
    const text=await page.locator(sel).getAttribute('content');check(/website/i.test(text)&&/custom software/i.test(text)&&/AI/.test(text),'three-service SEO '+sel);
   }
   await page.screenshot({path:`${output}/${width}-${route==='/'?'home':'services'}.png`,fullPage:true});
  }
  if(route==='/contact'){
   check(!(await page.locator('#projectType option').allTextContents()).some(t=>/advisory/i.test(t)),'advisory removed from inquiry');
   check((await page.locator('#projectType option').allTextContents()).includes('Managed Services & Support'),'client support retained');
   await page.locator('#projectType').selectOption({label:'Managed Services & Support'});await page.reload({waitUntil:'networkidle'});check(await page.locator('#projectType').inputValue()==='Managed Services & Support','support draft persists');
   await page.evaluate(()=>sessionStorage.setItem('2nspira-contact-draft',JSON.stringify({form:{name:'QA Draft',email:'qa@example.invalid',organization:'QA',organizationType:'',message:'Preserve this unsent draft.',projectType:'Technology Advisory & Leadership'},status:'idle'})));
   await page.reload({waitUntil:'networkidle'});check(await page.locator('#projectType').inputValue()==='','retired draft selection cleared');check(await page.locator('#message').inputValue()==='Preserve this unsent draft.','unsent message preserved');
  }
 }
 if(width===390){await page.goto(base+'/');const menu=page.getByRole('button',{name:/open menu/i});if(await menu.count()){await menu.click();check(await page.locator('a[href*="technology-advisory"]').count()===0,'mobile menu no retired service');}}
 for(const route of ['/technology-advisory','/fractional-cio','/technology-advisory?utm_source=retirement']){const r=await ctx.request.get(base+route,{maxRedirects:0});check([301,308].includes(r.status()),'permanent retirement '+route);const dest=new URL(r.headers().location,base);check(dest.pathname==='/services','retirement target');if(route.includes('?'))check(dest.search==='?utm_source=retirement','query preserved');}
 const xml=await (await ctx.request.get(base+'/sitemap.xml')).text();check(!/technology-advisory|fractional-cio/.test(xml),'sitemap retired URLs removed');check(xml.includes('/managed-services-support'),'support remains in sitemap');
 await ctx.close();
}
check(errors.length===0,'no browser runtime errors: '+errors.join(';'));
await browser.close();await writeFile(output+'/result.json',JSON.stringify({base,checks,errors},null,2));console.log(`PASS ${checks} retirement/SEO/responsive checks: ${base}`);
