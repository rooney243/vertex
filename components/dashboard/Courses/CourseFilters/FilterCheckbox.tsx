"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

type Props = {
  item: {
    id: string
    title: string
  }
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export default function FilterCheckbox({
  item,
  checked,
  onCheckedChange,
}: Props) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox
        id={item.id}
        checked={checked}
        onCheckedChange={onCheckedChange}
      />

      <Label
        htmlFor={item.id}
        className="cursor-pointer text-sm font-normal"
      >
        {item.title}
      </Label>
    </div>
  )
}