import { getCourse} from "@/actions/course/get-course";
import { getEnrollment } from "@/actions/enrollment/get-enrollment";

import CourseID from "@/components/dashboard/Course/CourseID";
import CourseIDEnrolled from "@/components/dashboard/CourseEnrolled/CourseIDEnrolled";

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {

  const { slug } = await params;



  
  const course=await getCourse(slug)

  const enroll=await getEnrollment(slug)



  
  return (
        <>
           { !enroll ?
            <CourseID course={course}/>:
            <CourseIDEnrolled course={course}/>
           }
        </>
  )
}

export default Page
