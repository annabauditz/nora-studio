/*
# Notion regression check — 2026-12-22
Frontend build 2026-12-19-96. Actual functions extracted from index.html and executed with synthetic in-memory fixtures; no network or AI calls. Six assertions passed: identical source deduplication (including source URL header), conflicting content excluded, unshared content excluded, stale snapshot rejected, updated snapshot revokes sharing, repeated snapshot idempotent.
Run locally: node tests/notion-regression.cjs
Authenticated browser and live Notion synchronization not verified. No frontend changes.
*/
const fs=require('node:fs');const assert=require('node:assert/strict');const path=require('node:path');
const s=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const names=['notionKey','notionSourceKey','parseNotionPageId','notionComparableText','knowledgeFor','applyNotionSnapshot'];
const src=names.map(n=>{const line=s.split('\n').find(l=>l.startsWith('function '+n+'('));assert.ok(line,n);return line}).join('\n');
new Function('assert',src+`
let db={memories:[]};let uid=()=> 'test';const id='a'.repeat(32),url='https://www.notion.so/'+id;
const m=(text,extra={})=>({name:'Neutral',text,agent:'all',share:true,notionId:id,...extra});const a={id:'research'};
db.memories=[m('Alpha'),m('Quelle: '+url+'\\nAlpha')];assert.equal(knowledgeFor(a).length,1);
db.memories.push(m('Beta'));assert.equal(knowledgeFor(a).length,0);
db.memories=[m('Alpha'),m('Beta',{share:false})];assert.equal(knowledgeFor(a).length,1);
db.memories=[m('New',{notionUpdated:'2026-12-20T00:00:00Z'})];assert.ok(!applyNotionSnapshot(id,'Neutral','Old','2026-12-19T00:00:00Z')&&db.memories[0].text==='New');
assert.ok(applyNotionSnapshot(id,'Neutral','Updated','2026-12-21T00:00:00Z')&&!db.memories[0].share);
assert.ok(!applyNotionSnapshot(id,'Neutral','Updated','2026-12-21T00:00:00Z'));
`)(assert);console.log('6 Notion regression assertions passed');
