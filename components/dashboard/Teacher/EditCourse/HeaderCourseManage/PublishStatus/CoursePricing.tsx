"use client"

import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Props = {
  initialData:{
    status?:string
  }
    coursePricing:{
allowFreeCourses: boolean
  allowPaidCourses: boolean
  minPrice: string
  maxPrice: string
  
    }
  price: string
  setPrice: (value: string) => void
  courseType: "FREE" | "PAID"
  setCourseType: (value: "FREE" | "PAID") => void
}

const CoursePricing = ({
  initialData,
 coursePricing,
  price,
  setPrice,
  courseType,
  setCourseType,
}: Props) => {

const isEditable = !initialData
  ? true
  : initialData.status === "DRAFT" ||
    initialData.status === "EDITING" ?false :true
   
  return (
    <div className="space-y-4">

      <div>
        <label className="text-sm font-medium">
          Course Type
        </label>

        <Select
          value={courseType}
          disabled={ isEditable }
          onValueChange={(value: "FREE" | "PAID") => {
            setCourseType(value)

            if (value === "FREE") {
              setPrice("0")
            }
          }}
        >
          <SelectTrigger className="bg-white">
            <SelectValue placeholder="Select course type" />
          </SelectTrigger>

          <SelectContent>
            {coursePricing?.allowFreeCourses && (
              <SelectItem value="FREE">
                Free
              </SelectItem>
            )}

            {coursePricing?.allowPaidCourses && (
              <SelectItem value="PAID">
                Paid
              </SelectItem>
            )}
          </SelectContent>
        </Select>
      </div>

      {courseType === "PAID" && (
        <div>
          <label className="text-sm font-medium">
            Course Price
          </label>

          <Input
            type="number"
            value={price}
            min={coursePricing?.minPrice}
            max={coursePricing?.maxPrice}
            disabled={ isEditable }
            onChange={(e) => setPrice(e.target.value)}
            placeholder={`e.g. ${coursePricing?.minPrice}`}
            className="bg-white mt-1"
          />

          <span className="text-xs text-muted-foreground">
            Price must be between {coursePricing?.minPrice} and {coursePricing?.maxPrice}.
          </span>
        </div>
      )}

      {courseType === "FREE" && (
        <div className="rounded-md border bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
          This course is free.
        </div>
      )}

    </div>
  )
}

export default CoursePricing