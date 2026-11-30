import {stat} from 'node:fs/promises';
// Authored catalog registration changes must be visible without a process restart.
export async function loadWritingCatalog(source=new URL('./public/writing-data.js',import.meta.url)){
 const url=new URL(source);const info=await stat(url);
 url.searchParams.set('revision',info.mtimeMs+'-'+info.size);
 return import(url.href);
}

export async function findWritingEvaluationTask(type,id) {
 if(type!=='email'&&type!=='discussion')return undefined;
 const {findWritingPractice,allWritingTests}=await loadWritingCatalog();
 return findWritingPractice(type,id)||allWritingTests.find(form=>form[type].id===id)?.[type];
}
