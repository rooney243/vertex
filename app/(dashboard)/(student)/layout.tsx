import Header from '@/components/dashboard/Header/Header';
import { StudentSidebar } from '@/components/dashboard/Student/StudentSidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import React from 'react'

const layout = ({
  children
}: {
  children: React.ReactNode;
  
}) => {

  
  return (
             <SidebarProvider defaultOpen >
          <div className="flex min-h-screen w-full max-w-full overflow-hidden ">
              
              {/* Sidebar */}
              <StudentSidebar/>

              {/* Content */}
              <SidebarInset className="flex-1 min-w-0 max-w-full">
                <Header/>
                {children}
              </SidebarInset>

            </div>
              </SidebarProvider  >

  )
}

export default layout