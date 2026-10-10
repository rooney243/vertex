import ChannelAbout from './channelAbout/ChannelAbout'
import { getPlatform } from '@/actions/admin/settings/platform/get-platform'
import CoursesTable from './CoursesTable/CoursesTable'


interface ChannelPropsType{
    channel:{
        user:{
  id:string 
  name:string
  email:string
  image?:string | null 
  role:string 
  emailVerified: boolean;
  createdAt: Date; 
  updatedAt: Date; 
  accountStatus: string; 
}
instructor:{
    id:string
    bio:string
    specialization:string | null
}
        data:{
            courses:{
            
  id: string
  title: string
  price: number
  status: string
          

            }[]
            total:number
            page:number
            limit:number
            totalPages:number
        }
        categories:{id:string , title:string}[]
        tags:{id:string, title:string}[]
    }
}

const Channel = async({channel}:ChannelPropsType) => {


            const platform=await getPlatform()


  return (
<div className='my-10 mx-16 flex flex-col gap-20 '>
    <ChannelAbout  user={channel?.user}    instructor={channel?.instructor} />
    <CoursesTable platform={platform}  channel={channel} />
</div>     
)
}

export default Channel

