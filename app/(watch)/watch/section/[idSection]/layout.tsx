import { getSideLesson } from "@/actions/lesson/get-side-lesson";
import {
  SidebarProvider,
  SidebarInset,
} from "@/components/ui/sidebar";
import { WatchSidebar } from "@/components/watch/WatchSidebar";

const layout =async ({
  children,params
}: {
   params: Promise<{idSection:string}> ,
  children: React.ReactNode;
}) =>
{

const {idSection}=await params
const sideLessons=await getSideLesson(idSection)

  return (
   
          <SidebarProvider defaultOpen >
            {/* wrapper */}
            <div className="flex min-h-screen w-full max-w-full overflow-hidden">
              
              {/* Sidebar */}
              <WatchSidebar sideLessons={sideLessons} />

              {/* Content */}
              <SidebarInset className="flex-1 min-w-0 max-w-full">


                <main className="flex-1 max-w-full  overflow-x-hidden">
                  {children}
                </main>

              </SidebarInset>

            </div>
          </SidebarProvider>
  );
}
export default layout