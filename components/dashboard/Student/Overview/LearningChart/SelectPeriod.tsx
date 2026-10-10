'use client'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useRouter, useSearchParams } from "next/navigation"
const items = [
  { label: "Year", value: "year" },
  { label: "Month", value: "month" },
  { label: "Week", value: "week" },
]

export function SelectPeriod() {
const router = useRouter()
const searchParams = useSearchParams()

const handleChange = (value: string) => {
  const params = new URLSearchParams(searchParams.toString())

  params.set("period", value)

router.replace(`?${params.toString()}`, { scroll: false })}

    return (
    <Select defaultValue="month" onValueChange={handleChange}  >
      <SelectTrigger className="w-full max-w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Periods</SelectLabel>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
