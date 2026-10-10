import { getMaintenance } from '@/actions/admin/settings/maintenance/get-maintenance'
import Maintenance from '@/components/dashboard/Admin/Settings/Maintenance/Maintenance'
import React from 'react'

const page = async() => {

const data=await getMaintenance()

  return (
<Maintenance  initialData={data} />
)
}

export default page