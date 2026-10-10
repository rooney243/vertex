
import {
  FieldGroup,
  FieldLegend,
  FieldSet,
  FieldTitle
} from '@/components/ui/field'
import { Separator } from '@/components/ui/separator'
import React from 'react'
import EditCourseChapter from '../../EditCourseChapter/EditCourseChapter'
import CourseStepActions from '../CourseStepActions'


interface courseCurriculumPropsType{
  initialData:{
    sections?:{
  id: string;
  courseId: string;
  title: string;
  description: string | null;
}[]
  }
courseRequired:{
      description:boolean,
  image:boolean,
  category:boolean,
  tag:boolean,
  section:boolean,
  lesson:boolean,
  project:boolean,
  quiz:boolean,
  }

}
const CourseCurriculum = ({ initialData ,courseRequired}:courseCurriculumPropsType) => {

  
  return (
    <FieldSet>
      <FieldLegend>
        <FieldTitle className="text-2xl pb-5">
          Course Curriculum
        </FieldTitle>
      </FieldLegend>

      <Separator />

      <FieldGroup className="py-8">
        <EditCourseChapter
          initialData={initialData?.sections ?? []}
        />
      </FieldGroup>

<CourseStepActions
  data={{
    sections:initialData?.sections ?? [],
  }}
  courseRequired={courseRequired}
/>
    </FieldSet>
  )
}

export default CourseCurriculum
