'use server'
import prisma from "@/lib/prisma";

export const getEnrollmentChart = async () => {

  const students = await prisma.enrollment.findMany({
    where: {

      enrollmentDate: {
        gte: new Date(new Date().getFullYear(), 0, 1),
      },
    },
    select: {
      enrollmentDate: true,
    },
  });

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthCounts: Record<string, number> = {
    Jan: 0,
    Feb: 0,
    Mar: 0,
    Apr: 0,
    May: 0,
    Jun: 0,
    Jul: 0,
    Aug: 0,
    Sep: 0,
    Oct: 0,
    Nov: 0,
    Dec: 0,
  };

  students.forEach((student) => {
    const month = monthNames[student.enrollmentDate.getMonth()];
    monthCounts[month]++;
  });

  return monthNames.map((month) => ({
    month,
    students: monthCounts[month],
  }));
};