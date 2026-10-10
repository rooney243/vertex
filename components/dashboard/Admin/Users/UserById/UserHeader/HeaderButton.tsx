'use client'
import { editUser } from '@/actions/admin/user/edit-user'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import React from 'react'
import { toast } from 'sonner'

const HeaderButton = ({id,accountStatus}:{id:string,accountStatus:string}) => {


  const router=useRouter()

    const changeUserStatus=async()=>{

        let status ='ACTIVE';
        if(accountStatus==='ACTIVE')
        {
            status='BANNED'
        }
      
        const editedUser=await editUser({id,accountStatus:status as "ACTIVE" | "BANNED"})

        if(status==='BANNED')
        toast.error(`user is ${status}`,{position:'bottom-right'})
        else
          toast.success(`user is ${status}`,{position:'bottom-right'})

        router.refresh()
      }

  return (
<div className="border-t border-border/60 pt-4 flex gap-2">
            
            <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg text-xs font-medium">
              Change Role
            </Button>

            <Button 
              variant={accountStatus != 'ACTIVE' ? 'outline' : 'destructive'} 
              size="sm" 
              onClick={()=>{changeUserStatus()}}
              className="h-9 px-4 rounded-lg text-xs font-medium"
            >

              {accountStatus!='ACTIVE' ? 'Unblock User' : 'Block User'}
            
            </Button>
          
          </div>  )
}

export default HeaderButton