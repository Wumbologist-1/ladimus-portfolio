import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import ts from 'typescript';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {recallRelease,recallDownload,recallFileSize} from '../src/features/recall/release.ts';
import {founderRelease,founderAccess} from '../src/features/recall/founder-release.ts';
import {eidolonRelease} from '../src/features/recall/eidolon.ts';
const require=createRequire(import.meta.url);
function load(path,stubs={}){
 const mod={exports:{}};const imports=id=>id in stubs?stubs[id]:id.endsWith('.module.css')?{default:{}}:require(id);
 new Function('require','module','exports',ts.transpileModule(readFileSync(path,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS}}).outputText)(imports,mod,mod.exports);return mod.exports;
}
const data=load('src/features/recall/continuum-release.ts',{'./release':{recallDownload}});
const modelData=load('src/features/recall/platinum-release.ts',{'./release':{recallDownload}});
const {continuumIdentity,continuumRelease,continuumDownload,continuumUrl}=data;
const copy=()=>structuredClone(continuumRelease);

test('Build29 enables only the newly authorized exact public QA preview',()=>{
 assert.equal(continuumIdentity.build,29);assert.equal(continuumIdentity.bytes,567076065);
 assert.equal(continuumIdentity.sha256,'8895486f29e1aade1a6ef18948e86f5d05bf404434ea2f3a226f58af33e3b69c');
 assert.equal(continuumDownload(),continuumUrl);assert.match(continuumUrl,/github.com\/Wumbologist-1\/recall-android-releases\/releases\/download\/v0.7.0-qa.29\//);
 assert.equal(continuumRelease.publicDownloadApproved,false);assert.equal(continuumRelease.releaseGatesApproved,false);
});
for(const [field,value] of [['version','0.7.1-qa'],['build',27],['filename','other.apk'],['bytes',1],['sha256','a'.repeat(64)],['minAndroid','6.0'],['architectures',['x86_64']],['platform','ios'],['downloadUrl','https://other.example.test/'+continuumIdentity.filename]])test(`Build29 ${field} substitution cannot inherit approval`,()=>assert.equal(continuumDownload({...copy(),[field]:value}),null));
for(const field of ['assetVerification','signatureVerification','publicQaAuthorization'])test('Build29 requires '+field,()=>assert.equal(continuumDownload({...copy(),[field]:null}),null));
for(const channel of ['internal-qa','public-beta','unavailable','production'])test('Build29 cannot silently change channel to '+channel,()=>assert.equal(continuumDownload({...copy(),channel}),null));
test('old public and private records cannot authorize Build29',()=>{
 assert.equal(continuumDownload(recallRelease),null);assert.equal(continuumDownload(eidolonRelease),null);
 assert.equal(continuumDownload({...copy(),assetVerification:recallRelease.assetVerification}),null);
 assert.equal(continuumDownload({...copy(),publicQaAuthorization:recallRelease.publicQaAuthorization}),null);
 assert.equal(continuumDownload({...copy(),signatureVerification:recallRelease.signatureVerification}),null);
 assert.equal(founderRelease.identity.build,26);assert.ok(founderAccess(founderRelease));assert.match(recallDownload(recallRelease).href,/v0.6.0-qa.6/);assert.equal(recallDownload(eidolonRelease).href,null);
});
test('incorrect signer, nonpublic proof and broader beta flags fail closed',()=>{
 const r=copy();assert.equal(continuumDownload({...r,signatureVerification:{...r.signatureVerification,certificateSha256:'b'.repeat(64)}}),null);
 assert.equal(continuumDownload({...r,assetVerification:{...r.assetVerification,access:'restricted'}}),null);
 assert.equal(continuumDownload({...r,publicDownloadApproved:true}),null);assert.equal(continuumDownload({...r,releaseGatesApproved:true}),null);
 for(const key of ['sha256','bytes','build','version','filename','url','checkedAt'])assert.equal(continuumDownload({...r,assetVerification:{...r.assetVerification,[key]:'invalid'}}),null);
});
test('visible CTA and guide expose exact identity, QA warning, upgrade, models and privacy links',()=>{
 const ui=load('src/features/recall/continuum-access.tsx',{'./platinum-release':modelData,'./continuum-release':data,'./release':{recallFileSize}});
 const html=renderToStaticMarkup(React.createElement(React.Fragment,null,React.createElement(ui.ContinuumAccess),React.createElement(ui.ContinuumInstallation)));
 for(const text of ['Download Recall for Android','Project Continuum · Build 29 · Android QA Preview','Gate B: PENDING','Unannounced Public QA Preview','567,076,065','Do not uninstall Recall or clear app data','Settings → Platinum AI','Manage Platinum AI','Android installation','Apache-2.0','privacy disclosures'])assert.ok(html.includes(text),text);
 assert.ok(html.includes(continuumUrl));assert.ok(!html.includes('github.com/login'));assert.match(html,/href="#android-installation"/);
});
test('missing hosting proof removes the actual binary href',()=>{
 const ui=load('src/features/recall/continuum-access.tsx',{'./platinum-release':modelData,'./continuum-release':{...data,continuumDownload:()=>null},'./release':{recallFileSize}});
 const html=renderToStaticMarkup(React.createElement(ui.ContinuumAccess));assert.ok(!/href="[^" ]*\.apk/.test(html));assert.ok(html.includes('verification is incomplete'));
});

test('Build29 cannot inherit archived Build27 proof and preserves model hosts',()=>{
 assert.equal(continuumIdentity.filename,'recall-0.7.0-continuum-build29-6c24340-qa-arm64-x86_64.apk');
 assert.equal(continuumDownload(modelData.platinumRelease),null);
 for(const field of ['assetVerification','signatureVerification','publicQaAuthorization'])assert.equal(continuumDownload({...copy(),[field]:modelData.platinumRelease[field]}),null);
 assert.equal(modelData.platinumIdentity.build,27);assert.ok(modelData.platinumDownload());
 for(const key of ['platinumModelRelease','platinumModelNotices','platinumModelLicense'])assert.ok(modelData[key].includes('/recall-platinum-models-v1'));
});

for(const [field,value] of [['gateA','pending'],['gateB','passed'],['unannounced',false],['sourceCommit','a'.repeat(40)],['releaseCommit','b'.repeat(40)]])test(`Build29 refuses altered release status or source ${field}`,()=>assert.equal(continuumDownload({...copy(),[field]:value}),null));
test('Build28 authorization cannot authorize Build29 and remains a separate reference',()=>{
 const historical=load('src/features/recall/convergence-release.ts',{'./release':{recallDownload}});
 assert.equal(continuumDownload(historical.convergenceRelease),null);
 for(const field of ['assetVerification','signatureVerification','publicQaAuthorization'])assert.equal(continuumDownload({...copy(),[field]:historical.convergenceRelease[field]}),null);
 assert.equal(historical.convergenceIdentity.build,28);assert.ok(historical.convergenceDownload());
});
test('current guide distinguishes default automatic analysis from scoped background authorization',()=>{
 const ui=load('src/features/recall/continuum-access.tsx',{'./platinum-release':modelData,'./continuum-release':data,'./release':{recallFileSize}});
 const html=renderToStaticMarkup(React.createElement(ui.ContinuumInstallation));
 for(const text of ['defaults On','explicit Off stays Off','default-Off','Android 15+','thirty seconds','task-only','no vault key','Earlier Android','provisional','Do not uninstall'])assert.ok(html.includes(text),text);
 assert.ok(!html.includes('requires explicit opt-in: originals'));
});
