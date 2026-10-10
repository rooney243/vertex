import {
  LayoutDashboard,
  UserIcon,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link";
import { getSession } from "@/actions/session/get-session";
import LogoutButton from "./LogoutButton";

export async function DropDownMenu() {

  const session = await getSession()

  const roleConfig = {
    admin: {
      href: "/dashboard",
      label: "Dashboard",
    },
    teacher: {
      href: "/channel",
      label: "channel",
    },
    user: {
      href: "/overview",
      label: "dashboard",
    },
  };

  const currentRole =
    roleConfig[session?.user?.role as keyof typeof roleConfig];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="h-8 w-8 cursor-pointer">
          <AvatarImage
            src={session?.user?.image || ""}
            alt="User"
          />

          <AvatarFallback>
            {session?.user?.name?.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="center" className="w-56">
        <div className="px-6 py-5 mb-3 rounded-lg flex flex-col items-center gap-3 border">

          <div className="group relative">
            <Avatar className="h-16 w-16 ring-2 ring-blue-300">
              <AvatarImage
                src={session?.user?.image || ""}
                alt="User"
              />

              <AvatarFallback className="bg-blue-400 text-white text-lg font-bold">
                {session?.user?.name?.charAt(0)?.toUpperCase()}
              </AvatarFallback>
            </Avatar>

           <div
  className="
    absolute inset-0
    rounded-full
    bg-black/30
    opacity-0
    transition-opacity
    duration-200
    group-hover:opacity-100
    cursor-pointer
    flex items-end justify-center
    text-white text-xs font-medium
  "
>
  Edit
</div>
          </div>

          <div className="text-center">
            <p className="font-semibold text-sm">
              {session?.user?.name}
            </p>

            <p className="text-xs truncate max-w-40">
              {session?.user?.email}
            </p>
          </div>
        </div>

        {currentRole && (
          <DropdownMenuItem>
            <LayoutDashboard className="mr-2 h-4 w-4" />

            <Link href={currentRole.href}>
              {currentRole.label}
            </Link>
          </DropdownMenuItem>
        )}

        {session?.user.role === "user" && (
          <DropdownMenuItem>
            <UserIcon className="mr-2 h-4 w-4" />

            <Link href="/profile">
              Profile
            </Link>
          </DropdownMenuItem>
        )}

        {/*
        <DropdownMenuItem>
          <SettingsIcon className="mr-2 h-4 w-4" />

          <Link href="settings">
            Settings
          </Link>
        </DropdownMenuItem>
        */}

        <DropdownMenuSeparator />

        <LogoutButton />

      </DropdownMenuContent>
    </DropdownMenu>
  )
}