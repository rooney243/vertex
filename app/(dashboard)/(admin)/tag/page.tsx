import { getTags } from '@/actions/admin/tag/get-tags'
import Tag from '@/components/dashboard/Admin/Tag/Tag'
import React from 'react'

const page = async({
  searchParams,
}: {
  searchParams: Promise<{
    [key: string]: string 
  }>
}) => {
 
const {search}=await searchParams
const {page}=await searchParams || 1
const tags=await getTags(search,page ?? 1 ,5)


    return (
        <>
        
            <Tag tags={tags}/>
        </>
        
)
}

export default page