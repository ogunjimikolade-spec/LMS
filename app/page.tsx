import CourseCard from "@/components/CourseCard"

export default function Home() {
  // Sample course data - replace with actual data fetching logic
  const courses = [
    {
      id: 1,
      title: "Introduction to React + Tailwind",
      price: "qr 250",
      category: "Web Dev",
      rating: "4.8",
      description: "Learn the fundamentals of React and build your first application."
    },
    {
      id: 2,
      title: "Advanced TypeScript",
       price: "qr 250",
      category: "Web Dev",
      rating: "4.8",
      description: "Dive deep into TypeScript and master its advanced features."
    }
  ]

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <h1 className="text-3xl font-bold mb-8">Our Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  )
}
