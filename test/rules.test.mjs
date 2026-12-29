import {initializeTestEnvironment,assertFails,assertSucceeds} from '@firebase/rules-unit-testing';
import {doc,collection,addDoc,setDoc,getDoc,getDocs,updateDoc,deleteDoc,serverTimestamp,Timestamp} from 'firebase/firestore';
import fs from 'fs';
const env=await initializeTestEnvironment({projectId:'demo-dining',firestore:{rules:fs.readFileSync('firestore.rules','utf8'),host:'127.0.0.1',port:8080}});
await env.clearFirestore();
const put=(p,d)=>env.withSecurityRulesDisabled(c=>setDoc(doc(c.firestore(),p),d));
await put('researchers/r@x.test',{});await put('responses/seed',{group:'other'});
const anon=env.unauthenticatedContext().firestore(),res=env.authenticatedContext('r',{email:'r@x.test',email_verified:true}).firestore(),out=env.authenticatedContext('o',{email:'o@x.test',email_verified:true}).firestore(),unv=env.authenticatedContext('u',{email:'r@x.test',email_verified:false}).firestore();
const good=()=>({consent:true,version:'draft-1',submittedAt:serverTimestamp(),group:'medical',health:['none'],uses:['video','social'],often:'most',items:['sas_1:4','sas_2:1']});
const send=(db,x={})=>addDoc(collection(db,'responses'),{...good(),...x});
let n=0;const ok=async p=>{await assertSucceeds(p);n++},no=async p=>{await assertFails(p);n++};
await no(send(anon));                                   // no status yet
await put('public/status',{open:false});await no(send(anon));
await put('public/status',{open:true});await ok(send(anon));
await ok(addDoc(collection(anon,'responses'),{consent:true,version:'v1',submittedAt:serverTimestamp()}));
for(const x of [{consent:false},{name:'Someone'},{group:'free text here'},{group:5},{uses:['ok','Hello there']},{uses:'video'},{uses:Array(9).fill('a')},{items:[{a:1}]},{version:''},{submittedAt:Timestamp.fromMillis(0)},{often:'x'.repeat(30)}]) await no(send(anon,x));
for(const db of [anon,out,unv]){await no(getDocs(collection(db,'responses')));await no(getDoc(doc(db,'responses/seed')));await no(setDoc(doc(db,'public/status'),{open:false}));await no(setDoc(doc(db,'public/summary'),{a:1}));await no(setDoc(doc(db,'researchers/o@x.test'),{}));}
await ok(getDocs(collection(res,'responses')));await ok(setDoc(doc(res,'public/summary'),{a:1}));await ok(setDoc(doc(res,'public/status'),{open:false}));await ok(getDoc(doc(anon,'public/summary')));await ok(getDoc(doc(out,'researchers/o@x.test')));
await no(getDoc(doc(out,'researchers/r@x.test')));await no(updateDoc(doc(res,'responses/seed'),{a:1}));await no(deleteDoc(doc(res,'responses/seed')));await no(setDoc(doc(res,'public/other'),{}));await no(setDoc(doc(res,'researchers/new@x.test'),{}));
console.log('rules ok',n);await env.cleanup();process.exit(0);
