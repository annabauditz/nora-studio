// Offline navigation regression; no network, no real user data.
// Run: node tests/mobile-nav-regression.cjs
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const a=html.lastIndexOf('function setMobileNav('),b=html.indexOf('const starterMemoryPage',a);
assert(a>=0&&b>a,'Navigation source not found');
const src=html.slice(a,b);
const run=new Function('assert',`let page='Overview',navExpanded=null,mobile=true,open=false,attrs={'aria-expanded':'false'};
const navGroups=[['Home',['Overview']],['Team',['Agents','Workspace']]],navLabels={};
const esc=String,btn=(label,code,cls)=>'<button class="'+cls+'">'+label+'</button>';
const toggle={closest:()=>({classList:{toggle:(k,v)=>open=v}}),setAttribute:(k,v)=>attrs[k]=v,getAttribute:k=>attrs[k]};
const nav={innerHTML:''};const $=id=>id==='nav'?nav:toggle;
const window={matchMedia:()=>({matches:mobile})};
let go=p=>{page=p;renderGroupedNav()};
${src}
const out=[];function check(name,fn){assert(fn(),name);out.push(name)}
check('open',()=>{toggleMobileNav();return open&&attrs['aria-expanded']==='true'&&toggle.textContent==='Menü schließen'});
check('close',()=>{toggleMobileNav();return !open&&attrs['aria-expanded']==='false'});
check('mobile group no navigation',()=>{toggleNavGroup(1);return navExpanded==='Team'&&page==='Overview'&&nav.innerHTML.includes('Workspace')});
check('mobile collapse group',()=>{toggleNavGroup(1);return navExpanded===''&&!nav.innerHTML.includes('Workspace')});
check('selection closes mobile menu',()=>{setMobileNav(true);go('Workspace');return !open&&page==='Workspace'&&navExpanded==='Team'});
check('desktop group navigates',()=>{mobile=false;go('Overview');toggleNavGroup(1);return page==='Agents'&&navExpanded==='Team'});
return out;`);
for(const name of run(assert))console.log('PASS',name);
// 2026-12-22: six assertions passed against build 96 in isolated JS
// with mocked DOM and synthetic navigation groups. No real viewport,
// authenticated browser, live agent, or deployment validation.
// Public URL could not be retrieved by the available web client.
