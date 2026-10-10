import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'
import UserIdentity from './UserIdentity'

type AboutProps = {
  user: {
    id:string
    name: string
    email: string
    image?: string | null
    role?: string 
  }
}

const About = ({ user }: AboutProps) => {
  
  return (
    <Card className="border-border/60 bg-linear-to-br from-background via-background to-muted/30">
      <CardHeader >
        <CardTitle className="text-xl font-semibold tracking-tight">About</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <UserIdentity  user={{ ...user, role: user.role! }} />

        



      </CardContent>
    </Card>
  )
}

export default About
