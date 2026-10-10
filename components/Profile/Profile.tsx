import React from 'react'
import About from '../Profile/About/About'
import CoursesLists from './CompletedCoursesLists/CoursesLists'
import Stats from './Stats/Stats'


interface profileType{
   user: {
    id:string
    name: string
    email: string
    image?: string | null
    role?: string
  }
  completedCourses:{
        id:string
        image:string
        title:string
        progress:number
    }[]

  enrolledCourses:{
        id:string
        image:string
        title:string
        progress:number
    }[]
}
const Profile = ({profile}:{profile:profileType}) => {
  return (
<div className='my-10 mx-16 flex flex-col gap-5'>
<About user={profile.user}/>
<CoursesLists CompletedCourses={profile.completedCourses} title={'Completed'}  />
<CoursesLists CompletedCourses={profile.enrolledCourses}  title={'Enrolled'} />

<Stats/>
</div>
)
}

export default Profile