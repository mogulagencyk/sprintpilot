// Real neural inference: classify task intent using a pretrained NLI model.
// Action descriptions are templates, not generated text.
let modelPromise;
export const labels=['planning and coordination','testing and troubleshooting','writing and documentation','communication and follow-up','implementation and execution'];
const actions=['Define the expected outcome, identify dependencies and schedule the next milestone.','Reproduce the issue, check prerequisites and document the result.','Gather relevant information, draft the deliverable and review it for accuracy.','Identify the recipient, send a clear request or update, and track the response.','Identify the first concrete deliverable, complete it and verify the result.'];
export function getOpenTasks(tasks){
 const open=tasks.filter(t=>t.status!=='Done');
 if(!open.length)throw Error('Add an outstanding task first.');
 if(open.length>10)throw Error('AI plans support up to 10 outstanding tasks.');
 return open;
}
async function getClassifier(progress){
 if(!modelPromise)modelPromise=(async()=>{
  const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
  env.allowLocalModels=false;
  return pipeline('zero-shot-classification','Xenova/mobilebert-uncased-mnli',{device:'wasm',dtype:'q8',progress_callback:progress});
 })().catch(err=>{modelPromise=undefined;throw err;});
 return modelPromise;
}
export async function generatePlan(tasks,{loadModel=getClassifier,onProgress=()=>{}}={}){
 const open=getOpenTasks(tasks);
 const classify=await loadModel(onProgress);
 const assessed=[];
 for(let i=0;i<open.length;i++){
  const task=open[i];
  onProgress({status:'analyzing',current:i+1,total:open.length});
  const result=await classify(task.title,labels,{hypothesis_template:'This task involves {}.'});
  const label=result?.labels?.[0], score=result?.scores?.[0];
  const index=labels.indexOf(label);
  if(index<0||!Number.isFinite(score))throw Error('AI classification returned invalid results.');
  const rank=(task.status==='Blocked'?100:0)+({High:30,Medium:20,Low:10}[task.priority]??0)+(index===1?3:index===0?2:1);
  assessed.push({task,label,score,rank,action:actions[index]});
 }
 assessed.sort((a,b)=>b.rank-a.rank);
 return assessed.map(({task,label,score,action},i)=>
  (i+1)+'. '+task.title+' — '+task.priority+' priority, '+task.status+'\nAI category: '+label+' ('+Math.round(score*100)+'% model score)\nNext step: '+(task.status==='Blocked'?'Identify the blocker and request the access, decision or support needed. ': '')+action
 ).join('\n\n');
}