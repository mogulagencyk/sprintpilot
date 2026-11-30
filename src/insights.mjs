// Explainable priority rules; blocked tasks take precedence.
export function recommend(tasks){
 return tasks.filter(t=>t.status!=='Done').map(t=>({title:t.title,rank:t.status==='Blocked'?0:t.priority==='High'?1:t.priority==='Medium'?2:3,reason:t.status==='Blocked'?'Resolve the blocker first.':t.priority==='High'?'Prioritize this high-priority task.':t.priority==='Medium'?'Schedule this task next.':'Complete after higher-priority work.'})).sort((a,b)=>a.rank-b.rank).slice(0,3);
}