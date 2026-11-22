import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import ts from 'typescript';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {recallRelease,recallDownload,recallFileSize,recallReleasePresentation} from '../src/features/recall/release.ts';
import {recallScreens,recallScreenPath} from '../src/features/recall/screens.ts';
import {eidolonRelease,eidolonCheckpoint,vaultEnvironments} from '../src/features/recall/eidolon.ts';

const asset='https://downloads.example.test/releases/'+recallRelease.filename;
function verified(overrides={}){
 const release={...recallRelease,downloadUrl:asset,channel:"internal-qa",...overrides};
 return {...release,assetVerification:{url:release.downloadUrl,filename:release.filename,bytes:release.bytes,sha256:release.sha256,version:release.version,build:release.build,access:'restricted',checkedAt:'2026-10-28T12:00:00Z'}};
}
test('the current public QA identity preserves separate production approvals',()=>{
 assert.equal(recallRelease.version,'0.6.0-qa');assert.equal(recallRelease.build,6);assert.equal(recallRelease.bytes,564963288);
 assert.equal(recallRelease.sha256,'6d806dc0825a9772ec0974668b6a5e656c9bd2ffd5dfa9ed1c8c3a0e32e8c665');
 assert.deepEqual(recallRelease.architectures,['arm64-v8a','x86_64']);assert.equal(recallRelease.minAndroid,'7.0');
 assert.ok(recallRelease.downloadUrl.startsWith('https://github.com/Wumbologist-1/recall-android-releases/releases/download/v0.6.0-qa.6/'));assert.equal(recallRelease.publicDownloadApproved,false);assert.equal(recallRelease.releaseGatesApproved,false);
 assert.equal(recallDownload(recallRelease).href,recallRelease.downloadUrl);assert.match(recallReleasePresentation(recallRelease).notice,/disposable information/);
 assert.equal(recallFileSize(recallRelease.bytes),'565.0 MB (538.8 MiB)');
});
test('internal QA requires identity-bound restricted distribution even if a public URL is supplied',()=>{
 assert.equal(recallDownload(verified()).href,asset);
 const r=verified();assert.equal(recallDownload({...r,assetVerification:{...r.assetVerification,access:'public'}}).href,null);
 assert.equal(recallDownload({...r,assetVerification:null}).href,null);
 assert.match(recallDownload(r).reason,/approved tester account/);
});
test('public beta requires both explicit founder and release-gate approvals, plus verified public access',()=>{
 const r=verified({channel:'public-beta'});r.assetVerification.access='public';
 for(const [publicDownloadApproved,releaseGatesApproved] of [[false,false],[false,true],[true,false]])assert.equal(recallDownload({...r,publicDownloadApproved,releaseGatesApproved}).href,null);
 const approved={...r,publicDownloadApproved:true,releaseGatesApproved:true};assert.equal(recallDownload(approved).href,asset);
 assert.equal(recallReleasePresentation(approved).stage,'Public beta');assert.ok(!recallReleasePresentation(approved).access.includes('not open'));
 assert.equal(recallDownload({...approved,assetVerification:{...r.assetVerification,access:'restricted'}}).href,null);
 assert.equal(recallDownload({...approved,channel:'unavailable'}).href,null);
});
for(const [field,value] of [['sha256','a'.repeat(64)],['bytes',42],['filename','another.apk'],['version','0.6.0'],['build',7],['downloadUrl','https://other.example.test/'+recallRelease.filename]])test(`changing ${field} invalidates old asset verification`,()=>assert.equal(recallDownload({...verified(),[field]:value}).href,null));
for(const url of ['http://downloads.example.test/'+recallRelease.filename,'file:///C:/recall.apk','C:\\recall.apk','https://localhost/'+recallRelease.filename,'https://user:secret@example.test/'+recallRelease.filename,asset+'?token=secret',asset+'#fragment','https://downloads.example.test/archive/source.zip','https://downloads.example.test/archive/source.tar.gz'])test('unsafe or wrong asset destination stays disabled: '+url.split('?')[0],()=>assert.equal(recallDownload(verified({downloadUrl:url})).href,null));
test('the published media is the small authentic synthetic QA capture',()=>{
 const path='public/images/recall/original-memory-qa.png';assert.ok(statSync(path).size<250000);
 assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'),'8332af7ba517f1202b385f3b2a8c1c6b18572e4ea665fe9b3d3ef7fb7f271de4');
});

const require=createRequire(import.meta.url);
function load(path,stubs={}){
 const mod={exports:{}};
 const imports=id=>id in stubs?stubs[id]:id.endsWith('.module.css')?{default:{}}:require(id);
 new Function('require','module','exports',ts.transpileModule(readFileSync(path,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS}}).outputText)(imports,mod,mod.exports);
 return mod.exports;
}
const photo=({src,alt,width,height})=>React.createElement('img',{src,alt,width,height});
test('all three project cards use their explicit visual; Recall cannot fall through to Review',()=>{
 const data=load('src/content/projects.ts');assert.deepEqual(data.projects.map(p=>p.slug),['ladimus-review','ask-ladimus','recall']);
 const {RecallVisual}=load('src/features/recall/recall-visual.tsx',{'next/image':{default:photo},'./screens':{recallScreens,recallScreenPath}});
 const {ProjectCard}=load('src/features/projects/project-card.tsx',{'@/components/ui/action-link':{ActionLink:({href,children})=>React.createElement('a',{href},children)},'@/features/recall/recall-visual':{RecallVisual},'./review-visual':{ReviewVisual:()=>React.createElement('div',null,'Review-only diagram')}});
 for(const project of data.projects){
  const html=renderToStaticMarkup(React.createElement(ProjectCard,{project}));
  assert.ok(html.includes(project.detailUrl));
  if(project.slug==='recall'){assert.ok(html.includes('/images/recall/luminance/final-home.png'));assert.ok(!html.includes('Review-only diagram'));assert.ok(html.includes('Public QA'));assert.ok(html.includes('Historical v0.6 capture'));}
  if(project.slug==='ladimus-review'){assert.ok(html.includes('Review-only diagram'));assert.ok(!html.includes('luminance/final-home.png'));}
  if(project.slug==='ask-ladimus'){assert.ok(html.includes('Bounded retrieval'));assert.ok(!html.includes('luminance/final-home.png'));}
 }
});
test('the actual download UI renders verified metadata and a disabled control without any APK href',()=>{
 const {RecallDownload}=load('src/features/recall/recall-download.tsx',{'./release':{recallRelease:{...recallRelease,downloadUrl:null},recallDownload,recallFileSize,recallReleasePresentation}});
 const html=renderToStaticMarkup(React.createElement(RecallDownload));
 assert.match(html,/<button[^>]+disabled=""/);assert.ok(html.includes(recallRelease.sha256));assert.ok(html.includes('564,963,288'));assert.ok(!/href="[^"]*\.apk/.test(html));assert.ok(!html.includes('C:\\'));assert.ok(!html.includes('file://'));
});

test('public QA requires identity-bound founder authorization, public proof and a verified signature',()=>{
 const r=verified({channel:'public-qa'});r.assetVerification.access='public';
 assert.equal(recallDownload(r).href,asset);
 assert.equal(r.releaseGatesApproved,false);assert.equal(r.publicDownloadApproved,false);
 assert.match(recallReleasePresentation(r).notice,/Do not store personal/);
 for(const overrides of [{publicQaAuthorization:null},{signatureVerification:null},{publicQaAuthorization:{...r.publicQaAuthorization,build:7}},{signatureVerification:{...r.signatureVerification,sha256:'a'.repeat(64)}},{channel:'public-beta'},{channel:'production'},{sha256:'invalid'},{downloadUrl:null}]) assert.equal(recallDownload({...r,...overrides}).href,null);
 assert.equal(recallDownload({...r,assetVerification:{...r.assetVerification,access:'restricted'}}).href,null);
 const next=verified({channel:'public-qa',version:'0.7.0-qa',build:7});next.assetVerification.access='public';assert.equal(recallDownload(next).href,null);
});
test('the actual public QA CTA renders the verified APK and explicit experimental notice',()=>{
 const {RecallDownload}=load('src/features/recall/recall-download.tsx',{'./release':{recallRelease,recallDownload,recallFileSize,recallReleasePresentation}});
 const html=renderToStaticMarkup(React.createElement(RecallDownload));
 assert.ok(html.includes(recallRelease.downloadUrl));assert.ok(html.includes('Download Recall v0.6 for Android'));assert.ok(html.includes('Do not store personal'));assert.ok(!html.includes('disabled=""'));
});

test('v0.6 cannot inherit v0.5 authorization, signature or public asset proof',()=>{
 const oldHash='cda186cef81034e2d187dfffec82b507ffe2689aa740aa80a78da3253024be2b';
 const r=recallRelease;
 assert.equal(r.downloadUrl,'https://github.com/Wumbologist-1/recall-android-releases/releases/download/v0.6.0-qa.6/recall-0.6.0-d009-qa-arm64-x86_64.apk');
 assert.equal(r.signatureVerification.certificateSha256,'e28c77cccb4d589fb1963f5159bd9b42fad66637532129d840edd8ecebcd42d5');
 for(const overrides of [{publicQaAuthorization:{version:'0.5.0-qa',build:5,sha256:oldHash,authorizedAt:'2026-10-28'}},{signatureVerification:{...r.signatureVerification,sha256:oldHash}},{assetVerification:{...r.assetVerification,version:'0.5.0-qa',build:5,sha256:oldHash,bytes:564631164}}]) assert.equal(recallDownload({...r,...overrides}).href,null);
 assert.notEqual(r.assetVerification.checkedAt,'2026-10-28T21:38:00Z');
});
test('all seven Luminance media files preserve the measured original PNG identities',()=>{
 const proof=JSON.parse(readFileSync('docs/recall-luminance-media.json','utf8'));
 assert.equal(proof.length,7);assert.deepEqual(proof.map(p=>p.file),recallScreens.map(s=>s.file));
 let bytes=0;
 for(const p of proof){const file=readFileSync('public'+recallScreenPath(p.file));bytes+=file.length;assert.equal(file.length,p.bytes);assert.equal(createHash('sha256').update(file).digest('hex'),p.sha256);assert.equal(file.readUInt32BE(16),1080);assert.equal(file.readUInt32BE(20),2400);}
 assert.ok(bytes<2100000);
 assert.ok(!recallScreens.some(s=>s.file==='final-save.png'));
});
test('the gallery exposes six readable originals and identifies the synthetic standalone evidence',()=>{
 const {RecallGallery}=load('src/features/recall/recall-visual.tsx',{'next/image':{default:photo},'./screens':{recallScreens,recallScreenPath}});
 const html=renderToStaticMarkup(React.createElement(RecallGallery));
 assert.equal((html.match(/<figure/g)||[]).length,6);
 for(const screen of recallScreens.slice(1)){assert.ok(html.includes(recallScreenPath(screen.file)));assert.ok(html.includes(`id="screen-${screen.id}"`));}
 assert.ok(!html.includes('original-memory-qa.png'));
});
test('the Recall page separates current Continuum QA, historical milestones and legacy evidence',()=>{
 const {RecallVisual,RecallGallery}=load('src/features/recall/recall-visual.tsx',{'next/image':{default:photo},'./screens':{recallScreens,recallScreenPath}});
 const {RecallDownload}=load('src/features/recall/recall-download.tsx',{'./release':{recallRelease,recallDownload,recallFileSize,recallReleasePresentation}});
 const founder=load('src/features/recall/founder-access.tsx',{'./founder-release':load('src/features/recall/founder-release.ts')});
 const platinum=load('src/features/recall/platinum-release.ts',{'./release':{recallDownload}});
 const platinumUi=load('src/features/recall/platinum-access.tsx',{'./platinum-release':platinum,'./release':{recallFileSize}});
 const convergence=load('src/features/recall/convergence-release.ts',{'./release':{recallDownload}});
 const convergenceUi=load('src/features/recall/convergence-access.tsx',{'./convergence-release':convergence,'./platinum-release':platinum,'./release':{recallFileSize}});
 const continuum=load('src/features/recall/continuum-release.ts',{'./release':{recallDownload}});
 const continuumUi=load('src/features/recall/continuum-access.tsx',{'./continuum-release':continuum,'./platinum-release':platinum,'./release':{recallFileSize}});
 const {default:Page}=load('src/app/projects/recall/page.tsx',{'@/features/recall/continuum-access':continuumUi,'@/features/recall/continuum-release':continuum,'@/features/recall/convergence-access':convergenceUi,'@/features/recall/convergence-release':convergence,'@/features/recall/platinum-access':platinumUi,'@/features/recall/platinum-release':platinum,'@/features/recall/founder-access':founder,'next/image':{default:photo},'@/components/ui/section':{Section:({children,...props})=>React.createElement('section',props,children)},'@/components/ui/action-link':{ActionLink:({href,children})=>React.createElement('a',{href},children)},'@/features/recall/recall-visual':{RecallVisual,RecallGallery},'@/features/recall/recall-download':{RecallDownload},'@/features/recall/screens':{recallScreens,recallScreenPath},'@/features/recall/release':{recallRelease,recallReleasePresentation},'@/features/recall/eidolon':{eidolonRelease,eidolonCheckpoint},'@/features/recall/vault-studio':{VaultStudio:()=>React.createElement('div',null,'Four artwork environments')},'@/config/site':load('src/config/site.ts')});
 const html=renderToStaticMarkup(React.createElement(Page));
 for(const phrase of ['PROJECT CONTINUUM','Source Review','207','does not rerun Android qualification','Unsupported OpenSSL 3.3.2','permanently','Legacy v0.6 experimental QA','no public download','Do not store personal','historical build 10','Unified Search now brings saved notes','Advanced natural conversational synthesis and image chat remain disabled in Build 29'])assert.ok(html.includes(phrase),phrase);
 assert.ok(html.indexOf(continuum.continuumUrl)<html.indexOf(convergence.convergenceUrl));
 assert.ok(html.includes('Project Continuum · Build 29 · Android QA Preview'));
 assert.ok(html.includes('Historical Build 28 · rollback/reference artifact'));
 assert.ok(html.includes('does not make downgrading an updated encrypted vault safe'));
 assert.ok(!html.includes('biometric app lock are not available'));
 assert.ok(!html.includes('65 passing host tests'));
});


test('RC23 never inherits legacy download, authorization or asset proof',()=>{
 assert.equal(eidolonRelease.build,23);assert.equal(eidolonRelease.version,'0.7.0-qa');
 assert.equal(eidolonRelease.sha256,'7d1148e2199b56a08927fe09da517c06055bcea31e84d58da7794118d3dbbf82');
 assert.equal(recallDownload(eidolonRelease).href,null);
 assert.equal(eidolonRelease.publicQaAuthorization,null);assert.equal(eidolonRelease.assetVerification,null);
 for(const channel of ['public-qa','public-beta','internal-qa']) {
  const inherited={...eidolonRelease,channel,downloadUrl:recallRelease.downloadUrl,assetVerification:recallRelease.assetVerification,publicQaAuthorization:recallRelease.publicQaAuthorization};
  assert.equal(recallDownload(inherited).href,null);
 }
});

test('all four studio choices have compact real artwork and an honest initial preview',()=>{
 assert.deepEqual(vaultEnvironments.map(t=>t.name),['Ladimus Core','Castle Night','Pixel Sunset','Aurora Vault']);
 for(const t of vaultEnvironments)assert.ok(statSync(`public/images/recall/eidolon/${t.id}.webp`).size<500000);
 const {VaultStudio}=load('src/features/recall/vault-studio.tsx',{'next/image':{default:photo},'./eidolon':{vaultEnvironments}});
 const html=renderToStaticMarkup(React.createElement(VaultStudio));
 assert.equal((html.match(/aria-pressed="true"/g)||[]).length,1);
 assert.equal((html.match(/<button/g)||[]).length,4);
 assert.ok(html.includes('ORIGINAL APP ARTWORK'));assert.ok(html.includes('not a simulated app screen'));assert.ok(html.includes('remain unverified'));
 assert.ok(!html.includes('castle.webp')); // nonselected large images are not eagerly rendered
});

test('founder UI exposes only the authenticated host entry and fails closed without verification',()=>{
 const distribution=load('src/features/recall/founder-release.ts');
 for(const verified of [true,false]){
  const data={...distribution,founderRelease:{...distribution.founderRelease,verification:verified?distribution.founderRelease.verification:null}};
  const {FounderAccess}=load('src/features/recall/founder-access.tsx',{'./founder-release':data});
  const html=renderToStaticMarkup(React.createElement(FounderAccess));
  assert.ok(!/href="[^"]*\.apk/.test(html));assert.ok(!html.includes('recall-android-releases'));
  assert.ok(html.includes('not public beta'));assert.ok(html.includes('566,701,644'));
  if(verified){assert.ok(html.includes('https://github.com/login?return_to='));assert.ok(html.includes('Founder QA Download'));}
  else {assert.ok(!html.includes('https://github.com/login'));assert.ok(html.includes('artifact verification is incomplete'));}
 }
});
