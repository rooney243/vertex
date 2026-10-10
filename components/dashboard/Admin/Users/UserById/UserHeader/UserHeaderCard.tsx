import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Mail, UserCheck, Ban } from "lucide-react"
import HeaderButton from "./HeaderButton"

interface UserHeaderProps {
  user: {
    id:string
    name: string;
    email: string;
    role: string;
    accountStatus: string;
    image: string | null;
  }
}

export function UserHeaderCard({ user }: UserHeaderProps) {
  // const isBanned = user.accountStatus === 'BANNED';

  return (
    <div className="w-full bg-card rounded-xl overflow-hidden border border-border/50 shadow-sm">
      {/* Mini Cover/Banner */}
      <div className="h-24 w-full bg-gradient-to-r from-slate-900 to-slate-800 dark:from-zinc-900 dark:to-zinc-800" />
      
      <div className="p-6 relative">
        {/* Avatar */}
        <div className="absolute -top-12 left-6">
          <Avatar className="h-20 w-20 border-4 border-card shadow-md">
            <AvatarImage src={user.image || ""} alt={user.name} />
            <AvatarFallback className="bg-muted text-lg font-bold">
              {user.name.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* User Meta Info */}
        <div className="pt-8 space-y-4 text-left">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight capitalize flex items-center gap-2">
              {user?.name}
              <Badge variant={user?.role === 'admin' ? 'destructive' : 'secondary'} className="text-xs font-semibold py-0">
                {user?.role}
              </Badge>
            </h2>
            
            <div className="flex flex-col gap-1.5 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                {user.email}
              </span>
              <span className="flex items-center gap-2">
                {user?.accountStatus!='ACTIVE' ? (
                  <>
                    <Ban className="h-4 w-4 text-destructive shrink-0" />
                    <span className="text-destructive font-medium">Banned Account</span>
                  </>
                ) : (
                  <>
                    <UserCheck className="h-4 w-4 text-green-600 shrink-0" />
                    <span className="text-green-600 dark:text-green-400 font-medium">Active Account</span>
                  </>
                )}
              </span>
            </div>
          </div>

          {/* Admin Action Buttons */}
          <HeaderButton id={user?.id} accountStatus={user?.accountStatus} />
        </div>
      </div>
    </div>
  )
}