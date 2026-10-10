import { getHero } from '@/actions/admin/settings/homePage/heroSection/get-hero-home-page'
import HomePage from '@/components/dashboard/Admin/Settings/HomePage/HomePage'
import React from 'react'

const page = async() => {

const data=await getHero()

  return (

        <HomePage initialData={data} />
)
}

export default page