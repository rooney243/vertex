"use client"

import { useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { RefreshCcw } from "lucide-react"
import FilterSection from "./FilterSection"
import FilterCheckbox from "./FilterCheckbox"



interface filterSheetPropsType{
filters:{
  subCategories:{
    id:string
    title:string
  }[]
  tags:{
    id:string
    title:string
  }[]
  hasFreeCourses:boolean
  hasPaidCourses:boolean
}
}
export default function FilterSheet({ filters }:filterSheetPropsType) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([])
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [selectedPrices, setSelectedPrices] = useState<string[]>([])

  const handleApply = () => {
    const params = new URLSearchParams(searchParams)

    params.delete("subCategory")
    params.delete("tag")
    params.delete("price")

    selectedSubCategories.forEach((id) => {
      params.append("subCategory", id)
    })

    selectedTags.forEach((id) => {
      params.append("tag", id)
    })

    selectedPrices.forEach((price) => {
      params.append("price", price)
    })

    router.push(`${pathname}?${params.toString()}`)
  }

  const handleReset = () => {
    setSelectedSubCategories([])
    setSelectedTags([])
    setSelectedPrices([])
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="capitalize">
          Filter
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-full sm:max-w-md"
      >
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>

          <SheetDescription>
            Refine your courses
          </SheetDescription>

          <Button
            variant="ghost"
            className="w-fit text-xs"
            onClick={handleReset}
          >
            <RefreshCcw />
            Reset
          </Button>
        </SheetHeader>

        <div className="no-scrollbar overflow-y-auto px-4">
          <div className="space-y-6">
            <Separator />

            <FilterSection title="Subcategory">
              {filters?.subCategories?.map((item) => (
                <FilterCheckbox
                  key={item.id}
                  item={item}
                  checked={selectedSubCategories.includes(item.id)}
                  onCheckedChange={(checked) => {
                    setSelectedSubCategories((prev) =>
                      checked
                        ? [...prev, item.id]
                        : prev.filter((id) => id !== item.id)
                    )
                  }}
                />
              ))}
            </FilterSection>

            <Separator />

            <FilterSection title="Tags">
              {filters?.tags?.map((item) => (
                <FilterCheckbox
                  key={item.id}
                  item={item}
                  checked={selectedTags.includes(item.id)}
                  onCheckedChange={(checked) => {
                    setSelectedTags((prev) =>
                      checked
                        ? [...prev, item.id]
                        : prev.filter((id) => id !== item.id)
                    )
                  }}
                />
              ))}
            </FilterSection>

            <Separator />

            <FilterSection title="Price">
              {filters?.hasFreeCourses && (
                <FilterCheckbox
                  item={{ title: "Free", id: "free" }}
                  checked={selectedPrices.includes("free")}
                  onCheckedChange={(checked) => {
                    setSelectedPrices((prev) =>
                      checked
                        ? [...prev, "free"]
                        : prev.filter((price) => price !== "free")
                    )
                  }}
                />
              )}

              {filters?.hasPaidCourses && (
                <FilterCheckbox
                  item={{ title: "Paid", id: "paid" }}
                  checked={selectedPrices.includes("paid")}
                  onCheckedChange={(checked) => {
                    setSelectedPrices((prev) =>
                      checked
                        ? [...prev, "paid"]
                        : prev.filter((price) => price !== "paid")
                    )
                  }}
                />
              )}
            </FilterSection>
          </div>
        </div>

        <div className="p-4">
          <Button
            className="w-full"
            onClick={handleApply}
          >
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}