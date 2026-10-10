import CourseDescription from "@/components/dashboard/Course/CourseDescription"
import CourseHeader from "@/components/dashboard/Course/CourseHeader/CourseHeader"
import CourseContentEnrolled from "@/components/dashboard/CourseEnrolled/CourseTabsEnrolled/CourseContentEnrolled/CourseContentEnrolled"

interface ReceptionCoursePropsType{
  course:{
    description:string
  title:string
  price :number
  image:string

        sections:{
    id:string
    title:string,
    lessons:{
      title:string
      id:string
      type:'project' | 'lesson'
      accessAble:boolean
      duration:string
    }[]
  }[],
  contentStats:{
    sectionsCount:number
    lessonsCount:number
    totalDuration:number
  },
      

      instructor:{
        image?:string
        name:string
        specialization:string
        id:string
      }


  }
}
const ReceptionCourse = ({course}:ReceptionCoursePropsType) => {



  return (
<div className="space-y-15">
<CourseHeader course={course}/>
<CourseContentEnrolled instructor={course?.instructor} contentStats={course?.contentStats}  sections={course?.sections} />
<CourseDescription description={course?.description} />
</div>
)
}

export default ReceptionCourse