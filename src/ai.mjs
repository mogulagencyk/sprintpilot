// Model runs in the browser; no task data is sent to an inference service.
let generatorPromise;
export function buildPrompt(tasks){
 const open=tasks.filter(t=>t.status!=='Done');
 if(!open.length)throw Error('Add an outstanding task first.');
 if(open.length>10)throw Error('AI plans support up to 10 outstanding tasks.');
 return 'Suggest a short practical work plan for these tasks. Prioritize blockers and important work. Do not invent deadlines. Tasks: '+open.map(t=>JSON.stringify({title:t.title,priority:t.priority,status:t.status})).join(' ');
}
async function getGenerator(progress){
 if(!generatorPromise)generatorPromise=(async()=>{
  const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
  env.allowLocalModels=false;
  return pipeline('text2text-generation','Xenova/flan-t5-small',{device:'wasm',dtype:'q8',progress_callback:progress});
 })().catch(err=>{generatorPromise=undefined;throw err;});
 return generatorPromise;
}
export async function generatePlan(tasks,{loadModel=getGenerator,onProgress=()=>{}}={}){
 const prompt=buildPrompt(tasks);
 const generator=await loadModel(onProgress);
 onProgress({status:'generating'});
 const result=await generator(prompt,{max_new_tokens:100,do_sample:false,truncation:true});
 const plan=result?.[0]?.generated_text;
 if(typeof plan!=='string'||!plan.trim())throw Error('The model returned an empty plan.');
 return plan.trim();
}