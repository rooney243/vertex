'use client'
import React from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useRouter, useSearchParams } from 'next/navigation'

const CourseFilters = () => {

const router = useRouter()
const searchParams = useSearchParams()

const handleChange = (value: string) => {
  const params = new URLSearchParams(searchParams.toString())

  params.set("type", value)

router.replace(`?${params.toString()}`, { scroll: false })}



  return (
    <Tabs  onValueChange={handleChange} defaultValue="all">
      <TabsList>
        <TabsTrigger value="all">
          All
        </TabsTrigger>

        <TabsTrigger value="progress">
          In Progress
        </TabsTrigger>

        <TabsTrigger value="completed">
          Completed
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}

export default CourseFilters