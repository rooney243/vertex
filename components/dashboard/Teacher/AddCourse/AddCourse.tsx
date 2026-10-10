
import { getCourseApprovalForTeacher } from '@/actions/admin/settings/courseRules/courseApproval/get-course-approval-for-teacher'
import { getCoursePricingForTeacher } from '@/actions/admin/settings/courseRules/coursePricing/get-course-pricing-for-teacher'
import { getCourseRequireForTeacher } from '@/actions/admin/settings/courseRules/courseRequirement/get-course-require-for-teacher'
import HeaderCourseManage from '@/components/dashboard/Teacher/EditCourse/HeaderCourseManage/HeaderCourseManage' 

type Subcategory = {
  id: string
  title: string
  categoryId: string
  description: string | null
  slug: string
}

type Category = {
  id: string
  title: string
  subCategories: Subcategory[]
}

type Tag = {
  id: string
  title: string
}

interface AddCoursePropsType{
allCategory:Category[]
allTag:Tag[]
}
const AddCourse = async({allCategory,allTag}:AddCoursePropsType) => {

const [
  
  courseApprove,
  coursePricing,
  courseRequired,
] = await Promise.all([
  getCourseApprovalForTeacher(),
  getCoursePricingForTeacher(),
  getCourseRequireForTeacher(),
])

  return (
<div className='flex flex-col px-8 py-8 gap-4 '>

    <HeaderCourseManage 
    courseApprove={courseApprove} 
    coursePricing={coursePricing} 
    courseRequired={courseRequired} 
    initialData={{allCategory,allTag}}  />

</div>

)
}

export default AddCourse