import Link from 'next/link'
export default function CourseCard({ course }: { course: any }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
      <p className="text-gray-600 mb-4">{course.description}</p>
      <Link href="/login" className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Enroll
      </Link>
    </div>
  )
}