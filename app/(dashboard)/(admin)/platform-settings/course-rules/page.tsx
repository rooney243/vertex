import { getCourseRules } from '@/actions/admin/settings/courseRules/get-course-rules';
import { getPlatform } from '@/actions/admin/settings/platform/get-platform';
import CourseRules from '@/components/dashboard/Admin/Settings/CourseRules/CourseRules'
import React from 'react'

const page = async() => {

  const rules = await getCourseRules();
const platform=await getPlatform()
  return (
<div className="p-6">
      <CourseRules
        initialRules={rules}
        platform={platform}
      />
    </div>
)
}

export default page