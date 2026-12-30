import Link from "next/link";

const courses = [
 {id:"1",title:"Introduction to React",description:"Learn React fundamentals.",lessons:[{id:"1",title:"What is React?"},{id:"2",title:"Components"},{id:"3",title:"Props and State"}]},
 {id:"2",title:"Next.js Basics",description:"Build apps with Next.js.",lessons:[{id:"1",title:"Routing"},{id:"2",title:"Pages"},{id:"3",title:"Data Fetching"}]},
 {id:"3",title:"Tailwind CSS",description:"Style with Tailwind.",lessons:[{id:"1",title:"Utility Classes"},{id:"2",title:"Layout"},{id:"3",title:"Responsive Design"}]},
];

export default async function CoursePage({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;
 const course=courses.find(c=>c.id===id)||courses[0];
 return (
  <div className="max-w-3xl mx-auto py-16 px-4">
   <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
   <p className="text-gray-600 mb-8">{course.description}</p>
   <h2 className="text-xl font-bold mb-4">Lessons</h2>
   {course.lessons.map((lesson,index)=>(
    <Link key={lesson.id} href={`/course/${course.id}/lesson/${lesson.id}`} className="block border rounded p-4 mb-3">
     {index+1}. {lesson.title}
    </Link>
   ))}
  </div>
 );
}

