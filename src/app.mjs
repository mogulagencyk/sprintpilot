import {validateTask,metrics,statuses} from './model.mjs';
import {recommend} from './insights.mjs';
import {load,save} from './storage.mjs';
import {generatePlan} from './ai.mjs';
import {sample} from './sample.mjs';
const $=id=>document.getElementById(id);
const node=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;};
let tasks=[],editing=null,storageUsable=true;
const notify=message=>{$('notice').textContent=message;};
try{tasks=load(localStorage);}catch{storageUsable=false;notify('Saved data could not be read. Changes will not persist.');}
function persist(){if(!storageUsable){notify('Changes are in memory only.');return;}try{save(localStorage,tasks);}catch{notify('Unable to save tasks locally.');}}
function button(label,fn){const b=node('button',label,'secondary');b.type='button';b.addEventListener('click',fn);return b;}
function reset(){editing=null;$('taskForm').reset();$('submit').textContent='Add task';$('cancel').hidden=true;}
function render(){
 const m=metrics(tasks);$('metrics').replaceChildren();
 for(const [label,value] of [['Total tasks',m.total],['Completed',m.done],['Outstanding',m.outstanding]]){const el=node('div',undefined,'metric');el.append(node('span',label),node('strong',value));$('metrics').append(el);}
 $('tasks').replaceChildren();if(!tasks.length)$('tasks').append(node('p','No tasks yet. Add your first task.','empty'));
 for(const t of tasks){const row=node('article',undefined,'task'),detail=node('div'),controls=node('div',undefined,'buttons');detail.append(node('h3',t.title),node('small',t.priority+' priority'));const select=node('select');select.setAttribute('aria-label','Status for '+t.title);for(const s of statuses){const opt=node('option',s);opt.value=s;select.append(opt);}select.value=t.status;select.addEventListener('change',()=>{t.status=select.value;persist();render();});controls.append(select,button('Edit',()=>{editing=t.id;for(const k of ['title','priority','status'])$(k).value=t[k];$('submit').textContent='Save task';$('cancel').hidden=false;$('title').focus();}),button('Delete',()=>{if(confirm('Delete this task?')){tasks=tasks.filter(x=>x.id!==t.id);if(editing===t.id)reset();persist();render();}}));row.append(detail,controls);$('tasks').append(row);}
 $('risks').replaceChildren();const suggestions=recommend(tasks);if(!suggestions.length)$('risks').append(node('p','No outstanding tasks.','empty'));for(const r of suggestions){const el=node('article',undefined,'risk'+(r.rank===0?' critical':''));el.append(node('strong',r.title),node('p',r.reason));$('risks').append(el);}
}
$('taskForm').addEventListener('submit',e=>{e.preventDefault();try{const task={...validateTask({title:$('title').value,priority:$('priority').value,status:$('status').value}),id:editing??crypto.randomUUID()};if(editing)tasks=tasks.map(t=>t.id===editing?task:t);else tasks.push(task);reset();notify('Task saved.');persist();render();}catch(err){notify(err.message);}});
$('cancel').addEventListener('click',reset);
$('demo').addEventListener('click',()=>{if(tasks.length&&!confirm('Replace current tasks with sample tasks?'))return;tasks=structuredClone(sample);reset();persist();render();});
render();
$('generateAI').addEventListener('click',async()=>{
 const button=$('generateAI');button.disabled=true;$('aiPlan').textContent='';$('aiStatus').textContent='Generating plan from current tasks…';
 try{$('aiPlan').textContent=await generatePlan(tasks,{onProgress:p=>{$('aiStatus').textContent=p.status==='analyzing'?'Analyzing task '+p.current+' of '+p.total+'…':p.status==='generating'?'Generating AI plan…':p.status==='progress'?'Downloading model: '+Math.round(p.progress??0)+'% (current file)':'Preparing browser AI model…';}});$('aiStatus').textContent='AI-classified tasks with priority rules and suggested next steps. Review before acting.';}
 catch(err){$('aiStatus').textContent='Unable to generate plan: '+err.message+' See README for troubleshooting. Rule-based recommendations remain available.';}
 finally{button.disabled=false;}
});