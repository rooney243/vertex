'use server'

// import { getAdmin } from "../admin/dashboard/get-admin";
// import { getInstructor } from "../admin/instructor/get-instructor";
import { getSession } from "../session/get-session";
import { getStudentProfile } from "./get-student-profile";

export const getProfile=async()=>{    
const session= await getSession()

const role=session?.user.role;

if(role==='user')
{

const studentProfile=await getStudentProfile()

return studentProfile

}

// else if(role === 'teacher' )
// {
//     const teacherProfile=await getInstructor()
//     return teacherProfile
// }
// else if(role ==='admin')
// {
    
// const adminProfile=await getAdmin()
// return adminProfile
// }


}


