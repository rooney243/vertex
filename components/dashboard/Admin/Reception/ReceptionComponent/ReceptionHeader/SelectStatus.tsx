'use client'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectItem } from '@/components/ui/select';
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react'

const SelectStatus = () => {

const router = useRouter();
const searchParams = useSearchParams();



  return (
<Select 
  defaultValue={searchParams.get("status") || "all"}
  onValueChange={(value) => {
const params = new URLSearchParams(searchParams.toString());

params.set("status", value);

router.push(`/reception?${params.toString()}`);  }}
>  
<SelectTrigger className="w-44">
    <SelectValue placeholder="All" />
  </SelectTrigger>

  <SelectContent>
    <SelectGroup>
      <SelectItem value="all">All</SelectItem>
      <SelectItem value="pending">Pending</SelectItem>
      <SelectItem value="archived">Archived</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>



)
}

export default SelectStatus