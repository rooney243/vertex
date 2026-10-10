import { getCourse } from '@/actions/teacher/course/get-course'
import HeaderCourseManage from './HeaderCourseManage/HeaderCourseManage'
import { getCourseApprovalForTeacher } from '@/actions/admin/settings/courseRules/courseApproval/get-course-approval-for-teacher'
import { getCoursePricingForTeacher } from '@/actions/admin/settings/courseRules/coursePricing/get-course-pricing-for-teacher'
import { getCourseRequireForTeacher } from '@/actions/admin/settings/courseRules/courseRequirement/get-course-require-for-teacher'


const EditCoursePage =async ({idCourse}:{idCourse:string}) => {

const [
  course,
  courseApprove,
  coursePricing,
  courseRequired,
] = await Promise.all([
  getCourse(idCourse),
  getCourseApprovalForTeacher(),
  getCoursePricingForTeacher(),
  getCourseRequireForTeacher(),
])
  return (

      <div className='flex flex-col px-8 py-8 gap-4 '>

          <HeaderCourseManage initialData={course}
           courseApprove={courseApprove} 
          coursePricing={coursePricing} 
          courseRequired={courseRequired}
          />

      </div>

  )
}

export default EditCoursePage