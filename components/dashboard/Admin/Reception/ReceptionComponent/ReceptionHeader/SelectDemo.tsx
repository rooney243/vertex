"use client";

import { useRouter, useSearchParams } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function SelectDemo() {


const router = useRouter();
const searchParams = useSearchParams();



return (

<Select 
  defaultValue={searchParams.get("type") || "all"}
  onValueChange={(value) => {
const params = new URLSearchParams(searchParams.toString());

params.set("type", value);

router.push(`/reception?${params.toString()}`);  }}
>  
<SelectTrigger className="w-44">
    <SelectValue placeholder="All" />
  </SelectTrigger>

  <SelectContent>
    <SelectGroup>
      <SelectItem value="all">All</SelectItem>
      <SelectItem value="courses">Courses</SelectItem>
      <SelectItem value="lessons">Lessons</SelectItem>
      <SelectItem value="assignments">Assignments</SelectItem>
      <SelectItem value="upgrade-requests">
        Upgrade Requests
      </SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>


)
}
