"use client";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { LogOutIcon } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const LogoutButton = () => {
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.replace("/log-in");
  };

  return (
    <DropdownMenuItem
      variant="destructive"
      onClick={handleLogout}
    >
      <LogOutIcon className="mr-2 h-4 w-4" />
      Log out
    </DropdownMenuItem>
  );
};

export default LogoutButton;