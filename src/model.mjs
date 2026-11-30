export const statuses=['To do','In progress','Blocked','Done'];
export const priorities=['Low','Medium','High'];
// Validate data before it enters the task list.
export function validateTask(raw){
 const title=String(raw.title??'').trim();
 if(!title||title.length>120)throw Error('Enter a task name of 1–120 characters.');
 if(!statuses.includes(raw.status)||!priorities.includes(raw.priority))throw Error('Select a valid status and priority.');
 return {title,priority:raw.priority,status:raw.status};
}
export function metrics(tasks){
 const done=tasks.filter(t=>t.status==='Done').length;
 return {total:tasks.length,done,outstanding:tasks.length-done};
}