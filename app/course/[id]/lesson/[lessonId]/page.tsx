"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useParams} from "next/navigation";

const lessons:Record<string,{title:string;content:string}> = {
 "1-1":{title:"What is React?",content:"React is a JavaScript library for building user interfaces with components."},
 "1-2":{title:"Components",content:"Components are reusable pieces of UI. Each component returns JSX."},
 "1-3":{title:"Props and State",content:"Props pass data in. State stores data that changes."},
 "2-1":{title:"Routing",content:"Next.js uses folders in app for routes."},
 "2-2":{title:"Pages",content:"A page.tsx file creates a page."},
 "2-3":{title:"Data Fetching",content:"Fetch data in server components with async/await."},
 "3-1":{title:"Utility Classes",content:"Tailwind classes style elements directly in JSX."},
 "3-2":{title:"Layout",content:"Use flex and grid classes for layout."},
 "3-3":{title:"Responsive Design",content:"Use sm, md and lg prefixes for screen sizes."},
};

export default function LessonPage(){
 const params=useParams();
 const key=`${params.id}-${params.lessonId}`;
 const lesson=lessons[key]||lessons["1-1"];
 const [done,setDone]=useState(false);
 useEffect(()=>{setDone(localStorage.getItem(`complete-${key}`)==="yes")},[key]);
 function markComplete(){localStorage.setItem(`complete-${key}`,"yes");setDone(true)}
 return (
  <div className="max-w-3xl mx-auto py-16 px-4">
   <Link href={`/course/${params.id}`} className="text-blue-600">← Back to lessons</Link>
   <h1 className="text-3xl font-bold my-6">{lesson.title}</h1>
   <p className="text-gray-700 mb-8">{lesson.content}</p>
   <button onClick={markComplete} className="bg-green-600 text-white px-5 py-3 rounded">
    {done?"✓ Completed":"Mark complete"}
   </button>
  </div>
 );
}

