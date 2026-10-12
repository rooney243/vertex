import { AddQuesForm } from './AddQuesForm'
import { getDiscussion } from '@/actions/discussion/get-discussion'
import CardDiscussion from './CardDiscussion'

const CourseDiscussion = async ({ idCourse }: { idCourse: string }) => {
  const Discussion = await getDiscussion(idCourse)

  return (
    <div className="min-h-screen bg-background w-full min-w-0">

      {/* Filters Area */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">

          <h2 className="text-lg sm:text-xl font-bold text-foreground">
            All Questions
          </h2>

          <div className="w-full sm:w-auto">
            <AddQuesForm />
          </div>

        </div>
      </div>

      {/* Discussions List */}
      <div className="w-full min-w-0">
        <CardDiscussion Discussion={Discussion} />
      </div>

    </div>
  )
}

export default CourseDiscussion