import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {sections,passages} from '../public/data.js';
import {testForms} from '../public/test-data.js';
import {writingTests,sentenceSets} from '../public/writing-data.js';
import {speakingPractice} from '../public/speaking-data.js';
import {isForeignExplanation} from '../public/speaking-feedback-policy.js';
test('release catalogs include three sections and accept English feedback',()=>{
  assert.deepEqual(sections.map(s=>s.name),['Reading','Writing','Speaking']);
  for(const bank of [passages,testForms,sentenceSets,writingTests,speakingPractice.repeat,speakingPractice.interview])assert.ok(bank.length);
  assert.equal(isForeignExplanation('Your answer explains the main reason with a specific example.'),false);
});
test('a fresh server exposes the English app and starts with empty progress',async()=>{
  process.env.WORDWISE_PORT='24318';
  const {createApp,PORT}=await import('../server.mjs');
  const dir=await mkdtemp(path.join(tmpdir(),'wordwise-test-'));
  const app=await createApp({dataDir:dir});
  try{
    await app.listen();
    const url='http://127.0.0.1:'+PORT;
    assert.match(await (await fetch(url)).text(),/<html lang="en">/);
    assert.ok((await (await fetch(url+'/english.json')).json())['Genel bakış']);
    assert.equal((await (await fetch(url+'/api/state')).json()).state,null);
    assert.equal((await fetch(url+'/data/progress.json')).status,404);
  }finally{
    if(app.server.listening) await new Promise(resolve=>app.server.close(resolve));
    await rm(dir,{recursive:true,force:true});
  }
});
