import React from 'react'
import ProjectCard from './ProjectCard'
import ProjectFilters from './ProjectFilters'

interface myProjectsPropsType{
   projects:{  
  image: string
  title: string
  courseName: string
  grade:number
  feedBack:string
  isPending:boolean
  status: 'pending' | 'completed' }[]
 
}

const MyProjects = ({projects}:myProjectsPropsType) => {
  
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">
          My Projects
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Track your submitted projects and their review status.
        </p>
      </div>

      <ProjectFilters />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <ProjectCard
                             projects={projects}
                />
        

      </div>
    </div>
  )
}

export default MyProjects