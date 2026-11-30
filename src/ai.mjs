// Model runs in the browser; no task data is sent to an inference service.
let generatorPromise;
export function buildPrompt(tasks){
 const open=tasks.filter(t=>t.status!=='Done');
 if(!open.length)throw Error('Add an outstanding task first.');
 if(open.length>10)throw Error('AI plans support up to 10 outstanding tasks.');
 return 'Tasks:\n'+open.map(t=>'- '+t.title+' ('+t.priority+' priority, '+t.status+')').join('\n')+'\nQuestion: What should I do first, and what should I do next? Give practical advice.\nAnswer:';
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
 const options={max_new_tokens:100,min_new_tokens:12,do_sample:false,truncation:true,repetition_penalty:1.15};
 const read=result=>typeof result?.[0]?.generated_text==='string'?result[0].generated_text.trim():'';
 let plan=read(await generator(prompt,options));
 if(!plan){
  onProgress({status:'retrying'});
  const open=tasks.filter(t=>t.status!=='Done');
  const shortPrompt='Give one practical next step for this work: '+open.map(t=>t.title+' ('+t.status+', '+t.priority+')').join('; ')+'. Advice:';
  plan=read(await generator(shortPrompt,{...options,min_new_tokens:5,do_sample:true,temperature:0.8,top_k:30}));
 }
 if(!plan)throw Error('AI produced no readable text after two attempts. Try shorter task names or fewer tasks.');
 return plan;
}