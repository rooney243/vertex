'use client'
import { reviewCourseSubmission } from '@/actions/admin/reception/course/review-course'
import { Button } from '@/components/ui/button'
import RejectedForm from './RejectedForm/RejectedForm'
import { useParams, usePathname } from 'next/navigation'

const ReviewsButton = () => {

const pathname=usePathname()
const { id } = useParams<{ id: string }>()


const onSubmit=async()=>{



    await reviewCourseSubmission('','APPROVED',id,'')


}


const isCourseReviewPage = pathname.includes('/reception/') && pathname.includes('/course/')

return (
<>
{
isCourseReviewPage
&&
    <div className="flex items-center gap-2">
   
      <RejectedForm/>

    <Button 
    onClick={()=>{onSubmit()}}
    size="sm" className="bg-emerald-600 hover:bg-emerald-700 ">
      Approve & Publish
    </Button>
  </div>
}




</>
)
}

export default ReviewsButton