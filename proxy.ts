import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getSession } from "./actions/session/get-session"



const roleHome = {
  admin: "/dashboard",
  teacher: "/channel",
  user: "/overview",
}


const roleRoutes = {
  teacher: [
    "/channel",
    "/add-course",
    "/edit-course",
    "/asignmentReception",
    "/asignmnets",
    "/sections",
    "/lessons",
    "/exams"
    // أضف باقي صفحات المدرّب هون
  ],

  admin: [
    "/analytics",
    "/category",
    "/dashboard",
    "/payments",
    "/platform-settings",
    "/reception",
    "/tag",
    "/teachers",
    "/users"
    // أضف باقي صفحات الأدمن هون
  ],


  
  user: [
    "/achievment",
    "/my-courses",
    "/my-projects",
    "/overview"
    // أضف باقي صفحات الطالب هون
  ],
}

const publicRoutes = [
  "/",
  "/log-in",
  "/register",
]

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Public routes
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }

  const session = await getSession()

  // All other routes require login
  if (!session) {
    return NextResponse.redirect(new URL("/log-in", request.url))
  }

  // Check role-specific routes
  for (const [role, routes] of Object.entries(roleRoutes)) {
    const isProtectedRoute = routes.some(
      (route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    )
 const isCourseDashboard =
    role === "teacher" &&
    /^\/courses\/[^/]+\/dashboard$/.test(pathname);

    if (isProtectedRoute || isCourseDashboard) {
      // if (session.user.role !== role) {
      //   return NextResponse.redirect(new URL("/", request.url))
      // }
if (session.user.role !== role) {
  const destination =
    roleHome[session.user.role as keyof typeof roleHome] ?? "/log-in"

  return NextResponse.redirect(new URL(destination, request.url))
}


      break
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next|uploads|favicon.ico).*)"],
}