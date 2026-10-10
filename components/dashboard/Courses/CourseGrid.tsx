import CourseCard from "./CourseCard"

  // {
  //   id: "1",
  //   title: "Next.js 16 Full Course",
  //   category: "Programming",
  //   subcategory: "Frontend",
  //   price: 39,
  //   rating: 4.8,
  //   students: 1200,
  // },

interface courseGridPropsType{
  courses:{
  id: string
  title: string
  subtitle: string
  price: number | null
  image: string | null
  averageRating: number
  enrollmentCount: number
  tags: {
    id: string
    title: string
  }[]
  instructor: {
    id: string
    name: string
    image: string | null
  }
}[]
}

export default function CourseGrid({courses}:courseGridPropsType) {
  return (
    <div className="grid  px-5  gap-5 sm:grid-cols-2  xl:grid-cols-3">
      {courses.map((course,index) => (
        <CourseCard key={index} course={course} />
      ))}
    </div>
  )
}