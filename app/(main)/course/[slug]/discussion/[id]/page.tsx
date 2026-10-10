import { getDiscussionById } from "@/actions/discussion/get-discussion-by-id";
import QuestionDiscussionBody from "@/components/dashboard/CourseEnrolled/CourseTabsEnrolled/CourseDiscussionEnrolled/courseDiscussionId/QuesDiscusBody/QuesDiscusBody";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  const discussion=await getDiscussionById(id)

if (!discussion) {
  return <p>No discussion found.</p>;
}
  
  
  return (
        <>
            <QuestionDiscussionBody discussion={discussion}/>
          </>
  )
}

export default Page
