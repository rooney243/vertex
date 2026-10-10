import { getCourse } from '@/actions/admin/reception/course/get-course';
import { getRequest } from '@/actions/request/get-request';
import ReceptionCourse from '@/components/dashboard/Admin/Reception/ReceptionCourseComponent/ReceptionCourse'

const page = async({params}:{params:{id:string}}) => {

    const {id}=await params;
const request =await getRequest(id)

const course = await getCourse(request?.targetId || '')



  return (
    <>
    
    <ReceptionCourse course={course} />

    </>
    )
}

export default page