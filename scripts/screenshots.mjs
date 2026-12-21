import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
const base='http://127.0.0.1:5179';
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5179','--strictPort'],{stdio:'inherit'});
let browser;
try {
 let ready=false;
 for(let i=0;i<60;i++){try{if((await fetch(base)).ok){ready=true;break}}catch{} await new Promise(r=>setTimeout(r,500));}
 if(!ready) throw Error('Vite tidak siap');
 await mkdir('docs/screenshots',{recursive:true});
 browser=await chromium.launch();
 const page=await browser.newPage({viewport:{width:1440,height:1180},deviceScaleFactor:1});
 await page.goto(base); await page.locator('.welcome').waitFor(); await page.evaluate(()=>document.fonts.ready);
 const shot=async(name)=>{await page.screenshot({path:`docs/screenshots/${name}.png`,fullPage:false,animations:'disabled'});};
 await shot('01-beranda-desktop');
 for(const [label,name] of [['Administrasi','02-administrasi'],['Aspirasi Warga','03-aspirasi'],['Keamanan','04-keamanan'],['Pantauan CCTV','05-cctv']]){
 await page.getByRole('button',{name:label,exact:true}).first().click(); await shot(name);
 }
 await page.locator('.role-button').click(); await page.locator('.dropdown button').filter({hasText:/pengurus/i}).first().click(); await page.getByRole('heading',{name:'Dashboard Pengurus'}).waitFor(); await page.waitForTimeout(3600); await shot('06-dashboard-pengurus');
 const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
 await mobile.goto(base); await mobile.locator('.welcome').waitFor(); await mobile.evaluate(()=>document.fonts.ready); await mobile.screenshot({path:'docs/screenshots/07-beranda-mobile.png',fullPage:false,animations:'disabled'});
} finally {await browser?.close();server.kill();}
