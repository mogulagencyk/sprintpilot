import {validateTask} from './model.mjs';
const key='sprintpilot-simple-v1';
export function load(storage){
 const data=JSON.parse(storage.getItem(key)??'[]');
 if(!Array.isArray(data))throw Error('Invalid saved data');
 const ids=new Set();
 return data.map(t=>{if(typeof t.id!=='string'||!t.id||ids.has(t.id))throw Error('Invalid task ID');ids.add(t.id);return {...validateTask(t),id:t.id};});
}
export function save(storage,tasks){storage.setItem(key,JSON.stringify(tasks));}