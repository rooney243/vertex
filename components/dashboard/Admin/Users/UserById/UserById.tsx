import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { UserHeaderCard } from "./UserHeader/UserHeaderCard"
import { UserEnrollmentsTable } from "./UserEnrollmentsTable"
import { formatDateInTimezone } from "@/lib/formatedDateInTimezone"

interface UserDetailPageProps {
  user: {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    image: string | null;
    createdAt: string | Date;
    updatedAt: string | Date;
    role: string;
    accountStatus: string;
    enrollments:  {
  id: string;
  courseId: string;
  enrollmentDate: Date | string;
  status: string;
  completedLessons: number;
  totalLessons: number;
  progress: number;
  course?: {
    id: string;
    image: string;
    title: string;
  }; 
}[]
   
  }
   platform:{ id: string; name: string; timezone: string | null; description: string | null; logoURL: string; defaultCurrency: string; defaultLanguage: string; contactEmail: string; } |null
}

export default function UserDetailPage({ user , platform }: UserDetailPageProps) {


  return (
    <div className="container mx-auto p-6 space-y-6">
      
      {/* Header Section */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">User Details</h1>
        <p className="text-muted-foreground text-sm">
          Manage user account profile, status, and enrolled courses.
        </p>
      </div>

      {/* Main Layout: Sidebar (Card) & Main Content (Tabs) */}
      <div className="flex flex-col gap-6 items-start">
        
        {/* User Profile Header Card */}
          <UserHeaderCard user={user} />

        {/* User Details Tabs */}
          <Tabs defaultValue="courses" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="courses">
                Enrolled Courses ({user.enrollments?.length || 0})
              </TabsTrigger>
              <TabsTrigger value="details">Additional Info</TabsTrigger>
            </TabsList>
            
            {/* Courses Tab */}
            <TabsContent value="courses">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Enrollment History</CardTitle>
                  <CardDescription>
                    A list of all courses this student is currently active in.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <UserEnrollmentsTable enrollments={user.enrollments}  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* Additional Info Tab */}
            <TabsContent value="details">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">System Logs & Dates</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-muted-foreground">Account Created:</span>
                    <span className="font-medium">
                      { formatDateInTimezone(user.createdAt,platform?.timezone ?? '') }
                    </span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-muted-foreground">Last Updated:</span>
                    <span className="font-medium">
                      {
                       formatDateInTimezone(user.updatedAt,platform?.timezone ?? '') 
                     }
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email Verification:</span>
                    <span className="font-medium">
                      {user.emailVerified ? (
                        <span className="text-green-600 font-semibold">Verified</span>
                      ) : (
                        <span className="text-amber-600 font-semibold">Unverified</span>
                      )}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

      </div>
  )
}