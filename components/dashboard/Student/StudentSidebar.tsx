import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
 
} from "@/components/ui/sidebar";


import Link from "next/link";
import { links } from "./StudentSideBarLinks";

export function StudentSidebar() {

  return (
    <Sidebar collapsible="icon" variant="sidebar">

      {/* Header */}
      <SidebarHeader className="flex flex-row items-center">
        <SidebarTrigger />

        <h2 className="group-data-[collapsible=icon]:hidden">
          Student Dashboard
        </h2>
      </SidebarHeader>

      {/* Content */}
      <SidebarContent>

        {/* Main */}
        <SidebarGroup>

          <SidebarMenu>

            {links.map((item) => {

              const Icon = item.icon;

              return (
                <SidebarMenuItem key={item.href}>

                  <SidebarMenuButton asChild>
                    <Link href={item.href}>
                      <Icon className="size-4" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>

                </SidebarMenuItem>
              );
            })}

          </SidebarMenu>

        </SidebarGroup>

      </SidebarContent>

    </Sidebar>
  );
}