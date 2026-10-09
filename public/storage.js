import {seed} from './model.js';
const KEY='castle-tire-demo-v1';
export function load(){const value=localStorage.getItem(KEY);if(!value)return seed();const state=JSON.parse(value);if(state.version!==1||!Array.isArray(state.jobs))throw Error('Unsupported saved data. Export or reset your demo.');return state;}
export function save(state){localStorage.setItem(KEY,JSON.stringify(state));}
let db;
export async function database(){if(db)return db;db=await new Promise((resolve,reject)=>{const r=indexedDB.open('castle-tire-media-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('media',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});return db;}
export async function mediaOperation(mode,operation){const d=await database();return new Promise((resolve,reject)=>{let result;const tx=d.transaction('media',mode);const req=operation(tx.objectStore('media'));req.onsuccess=()=>{result=req.result;};tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Storage write aborted'));});}
export const allMedia=()=>mediaOperation('readonly',s=>s.getAll());
export const putMedia=record=>mediaOperation('readwrite',s=>s.put(record));
export const deleteMedia=id=>mediaOperation('readwrite',s=>s.delete(id));
export const clearMedia=()=>mediaOperation('readwrite',s=>s.clear());
