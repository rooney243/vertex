import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const CourseHeaderEnrolled = () => {
  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview">
          Course
        </TabsTrigger>
        <TabsTrigger value="code">
          Discussion
        </TabsTrigger>
      </TabsList>
      <TabsContent value='preview'>
        hello 
        </TabsContent>
        <TabsContent value='code'>
          world
        </TabsContent>
        
    </Tabs>
  
  )
}

export default CourseHeaderEnrolled