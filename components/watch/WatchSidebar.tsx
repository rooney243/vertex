'use client'

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import Link from "next/link";
import { Lock } from "lucide-react";


interface watchSidebarPropsType{

  sideLessons:{
    courseId: string

    id: string

    title: string

    description: string

    content: {
 id:string
 title:string
          order: number
          accessAble: boolean
          type:string
    }[]
} 
  };


export function WatchSidebar({ sideLessons }:watchSidebarPropsType) {



  return (
    <Sidebar collapsible="offcanvas" variant="floating">

      {/* Header */}
      <SidebarHeader className="px-4 py-3 text-lg font-bold">
        Watch Lesson
      </SidebarHeader>

      {/* Content */}
      <SidebarContent>

        {/* Main */}
        <SidebarGroup>

          <SidebarGroupLabel>
            {sideLessons?.title}
          </SidebarGroupLabel>

          <SidebarMenu>

            {sideLessons?.content?.map((i, index) => {

              return (
                <SidebarMenuItem key={index}>

                  <SidebarMenuButton asChild>

                    {i?.accessAble ? (
                      <Link
                        href={
                          i?.type === 'lesson'
                            ? `/watch/section/${sideLessons?.id}/lesson/${i.id}`
                            : `/assignment/${i.id}`
                        }
                      >
                        {i.title}
                      </Link>
                    ) : (
                      <div className="flex w-full items-center justify-between ">
                        <span>{i.title}</span>
                        <Lock className="h-4 w-4" />
                      </div>
                    )}

                  </SidebarMenuButton>

                </SidebarMenuItem>
              )
            })}

          </SidebarMenu>

        </SidebarGroup>

      </SidebarContent>

    </Sidebar>
  );
}