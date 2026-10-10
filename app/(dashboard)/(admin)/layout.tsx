import { AdminSidebar } from '@/components/dashboard/Admin/AdminSidebar';
import HeaderDashboard from '@/components/dashboard/Admin/HeaderDasboard/HeaderDashboard';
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
              <AdminSidebar/>

              {/* Content */}
              <SidebarInset className="flex-1 min-w-0 max-w-full">
                            <HeaderDashboard/>
                
                {children}
              </SidebarInset>

            </div>
              </SidebarProvider  >

  )
}

export default layout