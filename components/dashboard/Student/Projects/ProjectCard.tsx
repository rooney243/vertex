import React from 'react'
import { ArrowRight, CheckCircle2, Clock3 } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface ProjectCardProps {
 projects:{  
  image: string
  title: string
  courseName: string
  grade:number
  feedBack:string 
  isPending:boolean
  status: 'pending' | 'completed' | 'DRAFT'}[]
 

}

const ProjectCard = ({projects}:ProjectCardProps) => {

  return (
projects?.map((project,index)=>(

            

    <Card className="overflow-hidden" key={index}>

      <CardContent className="space-y-4 p-5">
        <div>
          <h3 className="line-clamp-1 font-semibold">
            {project?.title}
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {project?.courseName}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm">
          {project?.isPending ? (
            <>
              <Clock3 className="size-4" />
              <span>Pending Review</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="size-4" />
              <span>Completed</span>
              
            </>
          )}
        </div>
          <span>{project?.grade}</span>
          <div>{project?.feedBack}</div>
        <Button className="w-full">
          {project?.isPending ? 'View Submission' : 'View Project'}
          <ArrowRight />
        </Button>
      </CardContent>
    </Card>



        ))
        
  )
}

export default ProjectCard