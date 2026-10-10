
import { getProfile } from '@/actions/profile/get-profile';
import Profile from '@/components/Profile/Profile'

const page = async() => {
  
  const profile=await getProfile()
  
  
  
  return (
    <div>

{ profile?.user?.role  === 'user'     &&  <Profile profile={profile}/>   }


{ profile?.user?.role  === 'admin'    &&  <div> hello world! </div>  }


    </div>
  )
}

export default page