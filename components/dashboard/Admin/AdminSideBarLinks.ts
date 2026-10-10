import {
  FolderTree,
  LayoutDashboard,
  ChartColumn,
  Inbox,
  GraduationCap,
  Users,
  Settings,
  Tag,
  Banknote 
  
} from "lucide-react";

export const links = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/analytics",
    label: "Analytics",
    icon: ChartColumn,
  },
  {
    href: "/reception",
    label: "Reception",
    icon: Inbox,
  },
  {
    href: "/teachers",
    label: "Teachers",
    icon: GraduationCap,
  },
  {
    href: "/users",
    label: "Users",
    icon: Users,
  },
  {
    href: "/payments",
    label: "Payments",
    icon: Banknote,
  },
  {
    href: "/category",
    label: "Category",
    icon: FolderTree,
  },
{
    href: "/tag",
    label: "Tag",
    icon: Tag,
  },
  {
    href: "/platform-settings",
    label: "Settings",
    icon: Settings,
     children: [
    {
      href: "/platform-settings/general",
      label: "General",
    },
    {
      href: "/platform-settings/course-rules",
      label: "Course Rules",
    },
    {
      href: "/platform-settings/home-page",
      label: "Home Page",
    },
    {
      href: "/platform-settings/maintenance",
      label: "Maintenance",
    },
  ],
  },
];
