// Context is narration, never a response item or a scored recording.
export function repeatContext(task){
 return {id:task.id+'-context',text:task.scenario};
}
export function interviewContext(task){
 return {id:task.id+'-introduction',kind:'interview',audioProfile:'interview-ets-two-tests-v1',text:task.introduction||task.scenario};
}
export function pendingRepeatContext(kind,task,draft){
 let context;
 if(kind==='interview'&&draft.cursor===0)context=interviewContext(task);
 else if(kind==='test'&&draft.cursor===task.repeat.items.length)context=interviewContext(task.interview);
 else if(draft.cursor===0&&['repeat','test'].includes(kind))context=repeatContext(kind==='test'?task.repeat:task);
 else return null;
 return draft.playedContexts?.includes(context.id)?null:context;
}
