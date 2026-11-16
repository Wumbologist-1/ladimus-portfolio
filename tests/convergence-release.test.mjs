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
const data=load('src/features/recall/convergence-release.ts',{'./release':{recallDownload}});
const modelData=load('src/features/recall/platinum-release.ts',{'./release':{recallDownload}});
const {convergenceIdentity,convergenceRelease,convergenceDownload,convergenceUrl}=data;
const copy=()=>structuredClone(convergenceRelease);

test('Build28 enables only the newly authorized exact public QA preview',()=>{
 assert.equal(convergenceIdentity.build,28);assert.equal(convergenceIdentity.bytes,567031149);
 assert.equal(convergenceIdentity.sha256,'9b3ed65104d084dd5a557cf7fdba1fd7a0f483b9d9e187438fcf1e2fe525482b');
 assert.equal(convergenceDownload(),convergenceUrl);assert.match(convergenceUrl,/github.com\/Wumbologist-1\/recall-android-releases\/releases\/download\/v0.7.0-qa.28\//);
 assert.equal(convergenceRelease.publicDownloadApproved,false);assert.equal(convergenceRelease.releaseGatesApproved,false);
});
for(const [field,value] of [['version','0.7.1-qa'],['build',27],['filename','other.apk'],['bytes',1],['sha256','a'.repeat(64)],['minAndroid','6.0'],['architectures',['x86_64']],['platform','ios'],['downloadUrl','https://other.example.test/'+convergenceIdentity.filename]])test(`Build28 ${field} substitution cannot inherit approval`,()=>assert.equal(convergenceDownload({...copy(),[field]:value}),null));
for(const field of ['assetVerification','signatureVerification','publicQaAuthorization'])test('Build28 requires '+field,()=>assert.equal(convergenceDownload({...copy(),[field]:null}),null));
for(const channel of ['internal-qa','public-beta','unavailable','production'])test('Build28 cannot silently change channel to '+channel,()=>assert.equal(convergenceDownload({...copy(),channel}),null));
test('old public and private records cannot authorize Build28',()=>{
 assert.equal(convergenceDownload(recallRelease),null);assert.equal(convergenceDownload(eidolonRelease),null);
 assert.equal(convergenceDownload({...copy(),assetVerification:recallRelease.assetVerification}),null);
 assert.equal(convergenceDownload({...copy(),publicQaAuthorization:recallRelease.publicQaAuthorization}),null);
 assert.equal(convergenceDownload({...copy(),signatureVerification:recallRelease.signatureVerification}),null);
 assert.equal(founderRelease.identity.build,26);assert.ok(founderAccess(founderRelease));assert.match(recallDownload(recallRelease).href,/v0.6.0-qa.6/);assert.equal(recallDownload(eidolonRelease).href,null);
});
test('incorrect signer, nonpublic proof and broader beta flags fail closed',()=>{
 const r=copy();assert.equal(convergenceDownload({...r,signatureVerification:{...r.signatureVerification,certificateSha256:'b'.repeat(64)}}),null);
 assert.equal(convergenceDownload({...r,assetVerification:{...r.assetVerification,access:'restricted'}}),null);
 assert.equal(convergenceDownload({...r,publicDownloadApproved:true}),null);assert.equal(convergenceDownload({...r,releaseGatesApproved:true}),null);
 for(const key of ['sha256','bytes','build','version','filename','url','checkedAt'])assert.equal(convergenceDownload({...r,assetVerification:{...r.assetVerification,[key]:'invalid'}}),null);
});
test('visible CTA and guide expose exact identity, QA warning, upgrade, models and privacy links',()=>{
 const ui=load('src/features/recall/convergence-access.tsx',{'./platinum-release':modelData,'./convergence-release':data,'./release':{recallFileSize}});
 const html=renderToStaticMarkup(React.createElement(React.Fragment,null,React.createElement(ui.ConvergenceAccess),React.createElement(ui.ConvergenceInstallation)));
 for(const text of ['Download Recall for Android','Project Convergence · Build 28 · Android QA Preview','Gate B: PENDING','Unannounced Public QA Preview','567,031,149','Do not uninstall Recall or clear app data','Settings → Platinum AI','Manage Platinum AI','Android installation','Apache-2.0','privacy disclosures'])assert.ok(html.includes(text),text);
 assert.ok(html.includes(convergenceUrl));assert.ok(!html.includes('github.com/login'));assert.match(html,/href="#android-installation"/);
});
test('missing hosting proof removes the actual binary href',()=>{
 const ui=load('src/features/recall/convergence-access.tsx',{'./platinum-release':modelData,'./convergence-release':{...data,convergenceDownload:()=>null},'./release':{recallFileSize}});
 const html=renderToStaticMarkup(React.createElement(ui.ConvergenceAccess));assert.ok(!/href="[^" ]*\.apk/.test(html));assert.ok(html.includes('verification is incomplete'));
});

test('Build28 cannot inherit archived Build27 proof and preserves model hosts',()=>{
 assert.equal(convergenceIdentity.filename,'recall-0.7.0-convergence-build28-16da371-qa-arm64-x86_64.apk');
 assert.equal(convergenceDownload(modelData.platinumRelease),null);
 for(const field of ['assetVerification','signatureVerification','publicQaAuthorization'])assert.equal(convergenceDownload({...copy(),[field]:modelData.platinumRelease[field]}),null);
 assert.equal(modelData.platinumIdentity.build,27);assert.ok(modelData.platinumDownload());
 for(const key of ['platinumModelRelease','platinumModelNotices','platinumModelLicense'])assert.ok(modelData[key].includes('/recall-platinum-models-v1'));
});
