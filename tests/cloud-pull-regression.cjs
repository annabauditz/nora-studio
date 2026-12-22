// Offline regression: actual frontend function, synthetic data only.
// Run: node tests/cloud-pull-regression.cjs
// Verified 2026-12-22 against build 96: all six cases passed.
// No browser, live cloud writes or KI calls; cross-device E2E remains open.
const fs=require('node:fs'), assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const start=html.indexOf('function cleanPullDecision('), end=html.indexOf('async function autoPullClean(',start);
assert.ok(start>=0&&end>start);
const decide=new Function(html.slice(start,end)+';return cleanPullDecision')();
const cases=[
 ['dirty',['a','b',2,{revision:3}]],
 ['missing',['a','a',2,null]],
 ['missing',['a','a',2,{revision:1}]],
 ['current',['a','a',2,{revision:2}]],
 ['pull',['a','a',2,{revision:3}]],
 ['dirty',[null,'a',2,{revision:3}]]
];
for(const [expected,args] of cases) assert.equal(decide(...args),expected);
console.log('6 cloud pull regression cases passed');
