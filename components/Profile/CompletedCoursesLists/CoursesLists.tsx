import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image';
import { CourseProgress } from './CourseProgress';


interface dataType {

  CompletedCourses:{
        id:string
        image:string
        title:string
        progress:number
    }[]

    title:string

}
const CoursesLists = ({CompletedCourses , title}:dataType) => {
  
  return (
<Card >
<CardHeader>
  <CardTitle>{title} Courses</CardTitle>
  <CardAction > 
    {(CompletedCourses.length > 4 )&&<Button  variant='link' >
      View More
    </Button>}
    
     </CardAction>  
  </CardHeader>

<CardContent className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>

{CompletedCourses.length>0 ? (
  CompletedCourses.map((course) => (
  
  <Card key={course.id}>
    <Image 
                                    width={1000}
                                    height={1000}
                                        src={course.image} 
                                        alt={course.title} 
                                    />
    <CardContent>
      <CardTitle>{course.title}</CardTitle>

    </CardContent>

<CardFooter className='justify-end'>
{title==='Completed'?
<Button variant='outline' size='sm' >View Course</Button> :  
<CourseProgress progress={course.progress} />
}

</CardFooter>

  </Card>

))
):(
<p>No courses found</p>
)}

</CardContent>
</Card>

)
}

export default CoursesLists
