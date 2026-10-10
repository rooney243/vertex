import { getPlatform } from '@/actions/admin/settings/platform/get-platform';
import { getUser } from '@/actions/admin/user/get-user';
import UserById from '@/components/dashboard/Admin/Users/UserById/UserById'
import React from 'react'

const page = async({params}:{params:Promise<{ id: string }>}) => {

    const {id}=await params;
const platform=await getPlatform()
    const user=await getUser(id)


  return (
<UserById user={user} platform={platform} />
)
}

export default page