import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import vm from 'node:vm';
const require=createRequire(import.meta.url);
const ts=require('typescript');
// Execute the real pure logic in a Node sandbox; server-only is a framework import guard.
function load(path){const source=readFileSync(new URL('../'+path,import.meta.url),'utf8');const out=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;const sandbox={exports:{}};const context={module:sandbox,exports:sandbox.exports,require:id=>id==='server-only'?{}:require(id),process,performance,Buffer,console:{info(){}},setTimeout,Map};vm.runInNewContext(out,context);return sandbox.exports;}
const {products,peso,statuses}=load('src/features/orders/catalog.ts');
const metrics=load('src/features/monitoring/metrics.ts');
test('catalog has three stable products and expected prices',()=>{assert.equal(JSON.stringify(products.map(p=>[p.id,p.price])),JSON.stringify([['burger',99],['pizza',149],['pasta',129]]));assert.equal(new Set(products.map(p=>p.id)).size,3);assert.match(peso(99),/99/);assert.equal(statuses.length,4);});
test('local demo and metrics are fail closed',()=>{delete process.env.LOCAL_DEMO_ENABLED;process.env.METRICS_TOKEN='a'.repeat(32);const req=new Request('http://localhost',{headers:{authorization:'Bearer '+process.env.METRICS_TOKEN}});assert.equal(metrics.authorized(req),false);process.env.LOCAL_DEMO_ENABLED='true';assert.equal(metrics.authorized(req),true);assert.equal(metrics.authorized(new Request('http://localhost')),false);process.env.VERCEL='1';assert.equal(metrics.authorized(req),false);delete process.env.VERCEL;delete process.env.LOCAL_DEMO_ENABLED;});
test('operation outcomes and bounded metric labels',()=>{metrics.record('order',201,performance.now()-100);metrics.record('order',503,performance.now()-200);metrics.record('login',401,performance.now()-5);const text=metrics.exposition();assert.match(text,/quickserve_operations_total\{operation="order"\} 2/);assert.match(text,/quickserve_operation_errors_total\{operation="order"\} 1/);assert.match(text,/quickserve_operation_denied_total\{operation="login"\} 1/);assert.match(text,/quickserve_process_resident_memory_bytes [1-9]/);});
test('incident fails and recovers only when enabled',async()=>{process.env.LOCAL_DEMO_ENABLED='true';metrics.setMode('failed');assert.equal(await metrics.orderCondition(),false);metrics.setMode('healthy');assert.equal(await metrics.orderCondition(),true);metrics.setMode('failed');delete process.env.LOCAL_DEMO_ENABLED;assert.equal(await metrics.orderCondition(),true);metrics.setMode('healthy');});
test('slow mode delays a controlled operation',async()=>{process.env.LOCAL_DEMO_ENABLED='true';metrics.setMode('slow');const start=performance.now();assert.equal(await metrics.orderCondition(),true);assert.ok(performance.now()-start>=1400);metrics.setMode('healthy');delete process.env.LOCAL_DEMO_ENABLED;});
