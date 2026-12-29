import {initializeTestEnvironment,assertFails,assertSucceeds} from '@firebase/rules-unit-testing';
import {doc,collection,addDoc,setDoc,getDoc,getDocs,updateDoc,writeBatch,deleteDoc,serverTimestamp,Timestamp} from 'firebase/firestore';
import fs from 'fs';
const env=await initializeTestEnvironment({projectId:'demo-dining',firestore:{rules:fs.readFileSync('firestore.rules','utf8'),host:'127.0.0.1',port:8080}});
await env.clearFirestore();
const put=(p,d)=>env.withSecurityRulesDisabled(c=>setDoc(doc(c.firestore(),p),d));
await put('researchers/r@x.test',{});await put('responses/seed',{group:'other'});
const anon=env.unauthenticatedContext().firestore(),res=env.authenticatedContext('r',{email:'r@x.test',email_verified:true}).firestore(),out=env.authenticatedContext('o',{email:'o@x.test',email_verified:true}).firestore(),unv=env.authenticatedContext('u',{email:'r@x.test',email_verified:false}).firestore();
const good=()=>({consent:true,version:'form-1',submittedAt:serverTimestamp(),group:'medical',age:20,gender:'female',year:'2',residence:'hosteler',mealPhone:'most',sas:Array(10).fill(6),aebq:Array(7).fill(5),meq:Array(10).fill(4)});
const send=(db,x={})=>addDoc(collection(db,'responses'),{...good(),...x});
let n=0;const ok=async p=>{await assertSucceeds(p);n++},no=async p=>{await assertFails(p);n++};
await no(send(anon));                                   // no status yet
await put('public/status',{open:false});await no(send(anon));
await put('public/status',{open:true});await ok(send(anon));
const {year,residence,mealPhone,...rest}=good();await ok(addDoc(collection(anon,'responses'),{...rest,group:'working',submittedAt:serverTimestamp()}));await no(addDoc(collection(anon,'responses'),{...rest,submittedAt:serverTimestamp()}));
for(const x of [{consent:false},{name:'Someone'},{medication:'yes'},{group:'free text'},{group:'working'},{age:17},{age:'20'},{age:20.5},{gender:'x'},{year:'5'},{residence:''},{mealPhone:'x'},{sas:Array(9).fill(1)},{sas:Array(10).fill(7)},{sas:Array(10).fill('hello')},{sas:'1'},{aebq:Array(7).fill(6)},{meq:Array(10).fill(0)},{meq:Array(11).fill(1)},{version:''},{submittedAt:Timestamp.fromMillis(0)}]) await no(send(anon,x));
for(const db of [anon,out,unv]){await no(getDocs(collection(db,'responses')));await no(getDoc(doc(db,'responses/seed')));await no(setDoc(doc(db,'public/status'),{open:false}));await no(setDoc(doc(db,'public/summary'),{a:1}));await no(setDoc(doc(db,'researchers/o@x.test'),{}));}
await ok(getDocs(collection(res,'responses')));await ok(setDoc(doc(res,'public/summary'),{a:1}));await ok(setDoc(doc(res,'public/status'),{open:false}));await ok(getDoc(doc(anon,'public/summary')));await ok(getDoc(doc(out,'researchers/o@x.test')));
await no(getDoc(doc(out,'researchers/r@x.test')));await no(updateDoc(doc(res,'responses/seed'),{a:1}));await no(deleteDoc(doc(res,'responses/seed')));await no(setDoc(doc(res,'public/other'),{}));await no(setDoc(doc(res,'researchers/new@x.test'),{}));
await put('public/status',{open:true});
let k=0;const both=(db,person,withAnswer=true,id='p'+k++)=>{const b=writeBatch(db);if(withAnswer)b.set(doc(db,'responses',id),good());b.set(doc(db,'participants',id),{submittedAt:serverTimestamp(),...person});return b.commit()};
await ok(both(anon,{name:'A B',email:'a@b.co'}));await ok(both(anon,{email:'a@b.co'}));
await no(both(anon,{}));await no(both(anon,{name:'x'},false));await no(both(anon,{name:'x'},false,'seed'));await no(both(anon,{email:'nope'}));await no(both(anon,{name:'x'.repeat(101)}));await no(both(anon,{name:'x',phone:'1'}));
for(const db of [anon,out,unv]){await no(getDocs(collection(db,'participants')));await no(getDoc(doc(db,'participants/p0')))}
await ok(getDocs(collection(res,'participants')));await no(deleteDoc(doc(res,'participants/p0')));
console.log('rules ok',n);await env.cleanup();process.exit(0);
