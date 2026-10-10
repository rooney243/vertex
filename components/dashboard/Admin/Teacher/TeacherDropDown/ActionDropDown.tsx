import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { MoreHorizontal } from 'lucide-react'
import { redirect, RedirectType } from 'next/navigation'
import React from 'react'

const ActionDropDown = ({instructorId}:{instructorId:string}) => {
return (
<DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="w-5 h-5" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-40">

          {/* View */}
          <DropdownMenuItem
            onClick={() =>redirect(`teachers/${instructorId}`,RedirectType.push)            }
          >
            View Profile
          </DropdownMenuItem>

            <DropdownMenuItem
              className="text-red-600"
            >
              Disable
            </DropdownMenuItem>


        </DropdownMenuContent>
      </DropdownMenu>  )
}

export default ActionDropDown