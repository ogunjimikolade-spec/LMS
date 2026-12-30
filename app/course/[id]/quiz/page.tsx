"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useParams} from "next/navigation";
const quizzes:Record<string,{title:string;questions:{q:string;options:string[];answer:number}[]}>={
 "1":{title:"Introduction to React",questions:[
  {q:"What is a React component?",options:["A reusable piece of UI","A database table","A CSS file"],answer:0},
  {q:"Which hook stores changing data in a component?",options:["useEffect","useState","useRouter"],answer:1},
  {q:"How do you pass data into a component?",options:["With props","With localStorage only","With a password"],answer:0}]},
 "2":{title:"Next.js Basics",questions:[
  {q:"In Next.js, a page.tsx file creates what?",options:["A route/page","A database","An image"],answer:0},
  {q:"Which component is used for page links?",options:["<a> only","Link from next/link","Button"],answer:1},
  {q:"A folder named [id] means what?",options:["A hidden folder","A dynamic route value","An error"],answer:1}]},
 "3":{title:"Tailwind CSS",questions:[
  {q:"What does className=\"p-6\" do?",options:["Adds padding","Adds a password","Makes text bold"],answer:0},
  {q:"Which class makes text bold?",options:["text-bold","font-bold","bold-text"],answer:1},
  {q:"bg-blue-600 changes what?",options:["Background colour","Font size","Page route"],answer:0}]}
};
export default function QuizPage(){
 const params=useParams(); const id=String(params.id||"1");
 const quiz=quizzes[id]||quizzes["1"];
 const [picked,setPicked]=useState<Record<number,number>>({});
 const [score,setScore]=useState<number|null>(null);
 const [saved,setSaved]=useState<string|null>(null);
 useEffect(()=>{setSaved(localStorage.getItem(`quiz-${id}`));},[id]);
 function submit(){let s=0;quiz.questions.forEach((item,i)=>{if(picked[i]===item.answer)s++;});
  setScore(s);const text=`${s}/${quiz.questions.length}`;
  localStorage.setItem(`quiz-${id}`,text);setSaved(text);}
 const allAnswered=Object.keys(picked).length===quiz.questions.length;
 return (<main className="p-6 space-y-4">
  <h1 className="text-2xl font-bold">{quiz.title} — Quiz</h1>
  {saved && <p>Last score: {saved}</p>}
  {quiz.questions.map((item,i)=>(<div key={i} className="border rounded p-4">
   <p className="font-semibold">{i+1}. {item.q}</p>
   {item.options.map((opt,j)=>(<button key={j} onClick={()=>setPicked({...picked,[i]:j})}
    className={`block w-full text-left border rounded px-4 py-2 mt-2 ${score!==null && picked[i]===j ? (j===item.answer?"bg-green-600 text-white":"bg-red-600 text-white") : picked[i]===j?"bg-blue-600 text-white":""}`}
   >{opt}</button>))}
  </div>))}
  <button disabled={!allAnswered} onClick={submit}
   className="bg-green-600 text-white rounded px-4 py-2 disabled:opacity-50">Submit Quiz</button>
  {score!==null && <p className="font-bold">Your score: {score}/{quiz.questions.length}</p>}
  <p><Link href={`/course/${id}`} className="underline">Back to course</Link>{" · "}
  <Link href="/dashboard" className="underline">Dashboard</Link></p>
 </main>);}

