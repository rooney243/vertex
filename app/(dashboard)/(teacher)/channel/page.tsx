import { getChannel } from '@/actions/channel/get-channel'
import Channel from '@/components/dashboard/Teacher/channel/Channel'
import React from 'react'

const page = async({searchParams}:{searchParams:Record<string,string>}) => {

const {search:name}=await searchParams
const {page}=await searchParams

  const channel=await getChannel(name || '',5,Number(page) || 1 )
  
  if(!channel || !channel.user  )
  {
    return( <>  not found</>)
  }

  return (
      <Channel channel={channel}/>
  )
}

export default page