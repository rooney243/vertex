import { getExam } from '@/actions/teacher/exam/get-exam'
import Exam from '@/components/Exam/Exam'

const page = async({ params }: { params: Promise<{lessonId:string}> }) => {

const {lessonId}=await params

const exam=await getExam(lessonId)

    return (

    <Exam exam={exam} />
)
}

export default page