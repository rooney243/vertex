import UserIdentity from '@/components/Profile/About/UserIdentity'
import { Card, CardContent } from '@/components/ui/card'
import React from 'react'
import BioAbout from './BioAbout/BioAbout'


interface channelAboutPropsType{
user:{
  id:string 
  name:string
  email:string
  image?:string | null
  role:string 
}
instructor:{
    id:string
    bio:string
    specialization:string | null
}
}
const ChannelAbout = ({user,instructor}:channelAboutPropsType) => {
    


  return (
<Card>
    <CardContent className='flex  justify-between '>
        <UserIdentity user={user} />
        <BioAbout instructor={instructor}/>
    </CardContent>
</Card>  
)
}

export default ChannelAbout