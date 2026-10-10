import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import Link from "next/link";
import { links } from "./AdminSideBarLinks";

export function AdminSidebar() {

  return (
    <Sidebar collapsible="icon" variant="sidebar">

      {/* Header */}
      <SidebarHeader className="flex flex-row items-center">
        <SidebarTrigger />

        <h2 className="group-data-[collapsible=icon]:hidden">
          Admin Dashboard
        </h2>
      </SidebarHeader>

      {/* Content */}
      <SidebarContent>

        {/* Main */}
        <SidebarGroup>

          <SidebarMenu>

            {links.map((item) => {

              // Settings / Items with children
              if (item.children) {
                const Icon = item.icon;

                return (
                  <Collapsible
                    key={item.label}
                    asChild
                    className="group/collapsible"
                  >

                    <SidebarMenuItem>

                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton>
                          {Icon && <Icon className="size-4" />}

                          <span>{item.label}</span>

                          <span className="ml-auto">
                            ˅
                          </span>
                        </SidebarMenuButton>
                      </CollapsibleTrigger>

                      <CollapsibleContent>

                        <SidebarMenuSub>

                          {item.children.map((child) => (
                            <SidebarMenuSubItem key={child.href}>

                              <SidebarMenuSubButton asChild>
                                <Link href={child.href}>
                                  <span>{child.label}</span>
                                </Link>
                              </SidebarMenuSubButton>

                            </SidebarMenuSubItem>
                          ))}

                        </SidebarMenuSub>

                      </CollapsibleContent>

                    </SidebarMenuItem>

                  </Collapsible>
                );
              }

              // Normal links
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