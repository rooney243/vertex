'use server'
import { getActivityLog } from "../../activitylog/get-activitylog";
import { getSession } from "../../session/get-session";
import { getDashboardStats } from "./get-dashboard-stats";
import { getEnrollmentChart } from "./get-enrollment-chart";

export const getAdmin = async () => {

  const session = await getSession();

  if (!session?.user?.id) return null;

  const [cardProfile, enrollmentChart,activityLog] = await Promise.all([
    getDashboardStats(),
    getEnrollmentChart(),
    getActivityLog()
  ]);


  return {
    cardProfile,
    enrollmentChart,
    activityLog,
    user: session.user,
  };
};