'use client'
import React from 'react'
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import { useRouter, useSearchParams } from 'next/navigation'

const ProjectFilters = () => {

const searchParams= useSearchParams()
const router=useRouter()

const handleChange = (value: string) => {
  const params = new URLSearchParams(searchParams.toString())

  params.set("type", value)

router.replace(`?${params.toString()}`, { scroll: false })}



  return (
    <Tabs onValueChange={handleChange} defaultValue="all">
      <TabsList>
        <TabsTrigger value="all">
          All
        </TabsTrigger>

        <TabsTrigger value="pending">
          Pending Review
        </TabsTrigger>

        <TabsTrigger value="completed">
          Completed
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}

export default ProjectFilters