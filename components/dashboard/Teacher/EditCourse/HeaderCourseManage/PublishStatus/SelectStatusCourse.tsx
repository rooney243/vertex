'use client'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CourseStatus } from '@prisma/client'

interface PublishStatusSelectProps {
  approvalStatus: boolean
  value: string
  initialData: CourseStatus
  onChange: (value: CourseStatus) => void
}

const PublishStatusSelect = ({
  approvalStatus,
  value,
  initialData,
  onChange,
}: PublishStatusSelectProps) => {



  return (
    <Select   value={value || initialData} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue  placeholder="Select status"  />
      </SelectTrigger>

      <SelectContent>
        {/* Published course → edit it */}
        {(initialData === 'PUBLISHED' || initialData === 'EDITING'|| initialData === 'PENDING') && (
          <SelectItem value="EDITING">
            Save as Editing
          </SelectItem>
        )}

        {/* Draft / Editing course → save as Draft */}
        {(initialData === 'DRAFT' ) && (
          <SelectItem value="DRAFT">
            Save as Draft
          </SelectItem>
        )}

        {/* Submit / Publish */}
        {approvalStatus ? (
          (initialData === 'DRAFT' || initialData === 'EDITING') && (
            <SelectItem value="PENDING">
              Submit for Review
            </SelectItem>
          )
        ) : (
          (initialData === 'DRAFT' || initialData === 'EDITING') && (
            <SelectItem value="PUBLISHED">
              Publish Course
            </SelectItem>
          )
        )}
      </SelectContent>
    </Select>
  )
}

export default PublishStatusSelect