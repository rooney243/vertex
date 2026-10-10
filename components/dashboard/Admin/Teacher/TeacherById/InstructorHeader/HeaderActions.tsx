'use client'
import { EditInstructor } from '@/actions/admin/instructor/edit-instructor'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import React from 'react'

const HeaderActions = ({cvFile,accountStatus}:{cvFile:string,accountStatus:string}) => {

 const {id} =useParams<{id:string}>()
 const router=useRouter()
    const submitHandler=async()=>{
        await EditInstructor({
            id,
            accountStatus:(accountStatus === 'DISABLE')?'ACTIVE':'DISABLE'})

            router.refresh()
            
    }

  return (
 <div className="flex items-center gap-2">

          {accountStatus==='ACTIVE'?
            <Button variant="destructive" size="sm" className='uppercase' onClick={submitHandler}>
            Disable
          </Button>:
          <Button variant="default" size="sm" onClick={submitHandler}>
            Active
          </Button>
          }

          <Button variant="outline" size="sm" asChild>
            <Link href={cvFile || "#"} target="_blank">
              View CV
            </Link>
          </Button>

        </div>
  )
}

export default HeaderActions