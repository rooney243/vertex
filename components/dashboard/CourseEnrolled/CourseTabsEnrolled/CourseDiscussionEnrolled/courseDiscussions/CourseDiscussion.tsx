import { AddQuesForm } from './AddQuesForm'
import { getDiscussion } from '@/actions/discussion/get-discussion'
import CardDiscussion from './CardDiscussion'

const CourseDiscussion = async ({ idCourse }: { idCourse: string }) => {
  const Discussion = await getDiscussion(idCourse)

  return (
    <div className="min-h-screen bg-background">
      {/* Filters Area */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-foreground">
            All Questions
          </h2>
          <AddQuesForm />
        </div>
      </div>

      {/* Discussions List */}
      <CardDiscussion Discussion={Discussion} />
    </div>
  )
}

export default CourseDiscussion