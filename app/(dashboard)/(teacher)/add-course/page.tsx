import { getChannel } from '@/actions/channel/get-channel'
import AddCourse from '@/components/dashboard/Teacher/AddCourse/AddCourse'
import React from 'react'

const page = async() => {

      const channel=await getChannel('',5, 1 )
    
      


    return (


    <div>
        
        <AddCourse allCategory={channel?.categories ?? []}
allTag={channel?.tags ?? []} />
    </div>
  )
}

export default page