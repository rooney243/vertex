import { getUsers } from '@/actions/admin/user/get-users'
import Users from '@/components/dashboard/Admin/Users/Users';

const page = async({searchParams}:{searchParams:Record<string, 'active'|'disactive' | "all">}) => {


  const {page,status}=await searchParams

  const users=await getUsers(status,Number(page ?? 1  ) ,5)



  return (
    <Users data={users}/>
  )
}

export default page