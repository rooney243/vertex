import { ModeToggle } from "./ModeToggle";
import { DropDownMenu } from "./DropDownMenu";
import SearchComponent from "./SearchComponent";
import { getSession } from "@/actions/session/get-session";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ExploreMenu from "./ExploreMenu";
import { getCategories } from "@/actions/admin/category/get-category";
import { NotificationBell } from "./Notification/NotificationBell";
import { getAllNotification } from "@/actions/notification/get-all-notification";
import Image from "next/image";
import { getPlatform } from "@/actions/admin/settings/platform/get-platform";
import SearchIconComponent from "./SearchIconComponent";

export default async function Header() {
  const session = await getSession();
  const categories = await getCategories();
  const notifications = await getAllNotification();
  const platform = await getPlatform();

  return (
    <>

<header className="sticky top-0 z-40 flex items-center border-b bg-background/60 backdrop-blur px-3 sm:px-6 py-2">
      {/* Left */}
      <div className="flex flex-1 items-center gap-5">

        <Link href="/" className="block h-8 w-24 sm:h-10 sm:w-32 shrink-0">
         {platform?.logoURL && <Image
            src={`${platform?.logoURL}` }
            width={128}
            height={40}
            alt="logo platform"
            className="h-full w-full object-contain"
            priority
          />}
        </Link>

              <div className="hidden sm:block">
                <ExploreMenu categories={categories} />
              </div>
      </div>

      {/* Center */}
      
        {/* <SearchComponent /> */}

          


      {/* Right */}
      <div className="flex flex-1 justify-end items-center gap-3 md:gap-5">

        {session?.user.role === "user" && (
          <Button variant="outline" asChild className="hidden md:inline-flex">
            <Link href="/teaching">Teach On MyApp</Link>
          </Button>
        )}

      <SearchIconComponent/>

        <NotificationBell notifications={notifications} />

        <ModeToggle />

        {session?.user ? (
          <DropDownMenu />
        ) : (
          <Button variant="outline" asChild>
            <Link href="/log-in">Log In</Link>
          </Button>
        )}

      </div>

    </header>      
      


    </>


  );
}