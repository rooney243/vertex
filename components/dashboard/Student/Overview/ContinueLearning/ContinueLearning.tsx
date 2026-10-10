import React from 'react'
import ContinueLearningCard from './ContinueLearningCard'
import { getContinueLearning } from '@/actions/student/overview/get-continue-learning'

const ContinueLearning = async() => {
    const learning=await getContinueLearning()
 

    if (!learning) return null;

    return (
    <section>
      <h2 className="mb-4 text-lg font-semibold">
        Continue Learning
      </h2>

      <ContinueLearningCard
        image={learning.lesson.image}
        courseTitle={learning.course.title}
        sectionTitle={learning.section.title}
        lessonTitle={learning.lesson.title}
        progress={learning.courseProgress}
      />
    </section>
  )
}

export default ContinueLearning