'use client'
import React from 'react'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

const GetStartedButton = () => {

const router=useRouter()

 const GetStartedHandler=()=>{
    router.push('teachingform')
  }

return (
<Button
    variant="outline"
    className="mt-4 px-8 py-5 text-base font-semibold border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition"
    onClick={GetStartedHandler}
  >
    Get Started
  </Button>  )
}

export default GetStartedButton