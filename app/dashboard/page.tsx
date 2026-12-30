"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useAuth} from "../../context/AuthContext";
const courses=["Introduction to React","Next.js Basics","Tailwind CSS"];
const users=[{name:"Demo Student",role:"student"},{name:"Demo Teacher",role:"teacher"},{name:"Demo Admin",role:"admin"}];
export default function DashboardPage(){
 const {user,logout}=useAuth(); const router=useRouter();
 const [enrolled,setEnrolled]=useState<Record<number,boolean>>({});
 const [done,setDone]=useState<Record<number,number>>({});
 const [hidden,setHidden]=useState<Record<number,boolean>>({});
 const [inactive,setInactive]=useState<Record<string,boolean>>({});
 const [quiz,setQuiz]=useState<Record<number,string>>({});
 useEffect(()=>{const e:Record<number,boolean>={};const d:Record<number,number>={};const h:Record<number,boolean>={};const u:Record<string,boolean>={};const q:Record<number,string>={};
  courses.forEach((_,i)=>{const id=i+1;e[id]=localStorage.getItem(`enrolled-${id}`)==="yes";h[id]=localStorage.getItem(`hidden-${id}`)==="yes";d[id]=[1,2,3].filter(l=>localStorage.getItem(`complete-${id}-${l}`)==="yes").length;q[id]=localStorage.getItem(`quiz-${id}`)||"";});
  users.forEach(x=>{u[x.role]=localStorage.getItem(`inactive-${x.role}`)==="yes";});
  setEnrolled(e);setDone(d);setHidden(h);setInactive(u);setQuiz(q);},[]);
 function toggleEnrol(id:number){const next=!enrolled[id];localStorage.setItem(`enrolled-${id}`,next?"yes":"no");setEnrolled({...enrolled,[id]:next});}
 function toggleHidden(id:number){const next=!hidden[id];localStorage.setItem(`hidden-${id}`,next?"yes":"no");setHidden({...hidden,[id]:next});}
 function toggleUser(role:string){const next=!inactive[role];localStorage.setItem(`inactive-${role}`,next?"yes":"no");setInactive({...inactive,[role]:next});}
 if(!user) return <main className="p-6">Please login first. <button className="underline" onClick={()=>router.push("/login")}>Login</button></main>;
 return (<main className="p-6 space-y-4">
  <h1 className="text-2xl font-bold">{user.role} Dashboard</h1><p>Welcome, {user.name}</p>
  {user.role==="student" && <div><p>My Courses and Progress</p>{courses.map((c,i)=>{const id=i+1;if(hidden[id])return null;const pct=Math.round(((done[id]||0)/3)*100);
   return <div key={c} className="border rounded p-4 mt-3"><Link href={`/course/${id}`} className="font-semibold">{c}</Link>
   <p>{enrolled[id]?"✓ Enrolled":"Not enrolled"} · Progress: {done[id]||0}/3 lessons ({pct}%)</p>
   <div className="h-2 bg-gray-200 rounded mt-2"><div className="h-2 bg-green-600 rounded" style={{width:`${pct}%`}} /></div>
   <p className="mt-2">Quiz: {quiz[id]||"Not taken"}</p>
   <button className="bg-blue-600 text-white rounded px-4 py-2 mt-3" onClick={()=>toggleEnrol(id)}>{enrolled[id]?"Unenrol":"Enrol"}</button>
   <Link href={`/course/${id}/quiz`} className="bg-green-600 text-white rounded px-4 py-2 mt-3 ml-2 inline-block">Take Quiz</Link></div>;})}</div>}
  {user.role==="teacher" && <div><p>Create and Manage Courses</p>{courses.map((c,i)=>hidden[i+1]?null:<Link key={c} href={`/course/${i+1}`} className="block border rounded p-4 mt-3">{c} — 3 lessons</Link>)}</div>}
  {user.role==="admin" && <div><p className="font-bold">Manage Users</p>
   {users.map(x=><div key={x.role} className="border rounded p-4 mt-3"><p>{x.name} — {x.role} — {inactive[x.role]?"Inactive":"Active"}</p>
   <button className="bg-blue-600 text-white rounded px-4 py-2 mt-2" onClick={()=>toggleUser(x.role)}>{inactive[x.role]?"Activate":"Deactivate"}</button></div>)}
   <p className="font-bold mt-6">Manage Courses</p>
   {courses.map((c,i)=>{const id=i+1;return <div key={c} className="border rounded p-4 mt-3"><p>{c} — 3 lessons — {hidden[id]?"Hidden":"Visible"}</p>
   <button className="bg-blue-600 text-white rounded px-4 py-2 mt-2" onClick={()=>toggleHidden(id)}>{hidden[id]?"Show":"Hide"}</button></div>;})}
   <p className="mt-4">Courses: 3 · Lessons: 9 · Demo users: 3</p></div>}
  <button className="bg-red-600 text-white rounded p-3" onClick={()=>{logout();router.push("/login")}}>Logout</button>
 </main>);}

