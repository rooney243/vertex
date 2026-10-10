'use client'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useRouter, useSearchParams } from "next/navigation";

export function SelectDemo() {

const router = useRouter();
const searchParams = useSearchParams();


    

  return (
    <Select
    defaultValue={searchParams.get("status") || "all"}
  onValueChange={(value) => {
const params = new URLSearchParams(searchParams.toString());

params.set("status", value);

router.push(`/teachers?${params.toString()}`);  }}
>  
    
      <SelectTrigger className="w-full max-w-48 ">
        <SelectValue placeholder="Select a Status" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
            <SelectItem value="all">All</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="disable">Disable</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
