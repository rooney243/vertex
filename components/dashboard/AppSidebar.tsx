'use client'
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth-client";

import {
  Home,
  Settings,
  User,
  BookOpen,
  LogOut,
} from "lucide-react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSidebar } from "@/components/ui/sidebar"
export function AppSidebar() {
  
    const router = useRouter();
  
  
    const {
    setOpen,setOpenMobile
  } = useSidebar()

  

const logout = async () => {
  try {
    await authClient.signOut()
    setOpen(false)    
    setOpenMobile(false)
    router.push("/log-in") 
  } catch (error) {
    console.error("Logout failed:", error)
  }
}



  return (
    <Sidebar collapsible="offcanvas" variant="sidebar" >
      
      {/* Header */}
      <SidebarHeader className="px-4 py-3 text-lg font-bold">
        Dashboard
      </SidebarHeader>

      {/* Content */}
      <SidebarContent>

        {/* Main */}
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>

          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/">
                  <Home />
                  <span>Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/courses">
                  <BookOpen />
                  <span>explore</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

           
          </SidebarMenu>
        </SidebarGroup>

        {/* Account */}
        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href={`/profile`}>
                  <User />
                  <span>Profile</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            


          </SidebarMenu>
        </SidebarGroup>

      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="px-4 py-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={logout} className="text-red-500">
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        
      </SidebarFooter>
    </Sidebar>
  );
}
