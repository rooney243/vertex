import { BookOpen, GraduationCap, Users, Wallet } from 'lucide-react'
import React from 'react'


interface   cardProfileType{
   growthPercentage:number
    totalSales:number
    toalPlatformEarnings:number
    salesNumber:number
    totalStudents:number
    studentCountMonth:number
    activeCoursesCount:number
    pendingCoursesCount:number
    teacherCount:number
    pendingUpgradedToTeacher:number
  } 
const StatCard = ({cardProfile}:{cardProfile:cardProfileType}) => {

    
  return (
<div className="grid grid-cols-1 md:grid-cols-4 gap-6 ">

  {/* 1. Total Students Card */}
  <div className=" p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
    <div className="flex items-center justify-between">
      <span className=" text-sm font-medium uppercase tracking-wider">
        Total Students
      </span>

      <div className="p-2  rounded-lg text-blue-600">
        <Users size={20} />
      </div>
    </div>

    <div className="mt-4">
      <h3 className="text-2xl font-bold ">
        {cardProfile?.totalStudents}
      </h3>

      <p className="text-xs text-green-500 mt-1">
       +{cardProfile?.studentCountMonth} Registered students  this month
      </p>
    </div>
  </div>

  {/* 2. Total Teachers Card */}
  <div className=" p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
    <div className="flex items-center justify-between">
      <span className=" text-sm font-medium uppercase tracking-wider">
        Total Teachers
      </span>

      <div className="p-2  rounded-lg text-purple-600">
        <GraduationCap size={20} />
      </div>
    </div>

    <div className="mt-4">
      <h3 className="text-2xl font-bold ">
        {cardProfile?.teacherCount}
      </h3>

      <p className="text-xs text-gray-400 mt-1">
        {cardProfile?.pendingUpgradedToTeacher} Upgrade Requests
      </p>
    </div>
  </div>

  {/* 3. Active Courses Card */}
  <div className=" p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
    <div className="flex items-center justify-between">
      <span className=" text-sm font-medium uppercase tracking-wider">
        Active Courses
      </span>

      <div className="p-2  rounded-lg text-orange-600">
        <BookOpen size={20} />
      </div>
    </div>

    <div className="mt-4">
      <h3 className="text-2xl font-bold ">
        {cardProfile?.activeCoursesCount}
      </h3>

      <p className="text-xs text-gray-400 mt-1">
        {cardProfile?.pendingCoursesCount}  pending courses
      </p>
    </div>
  </div>

  {/* 4. Total Revenue Card */}
  <div className=" p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
    <div className="flex items-center justify-between">
      <span className=" text-sm font-medium uppercase tracking-wider">
        Total Revenue
      </span>

      <div className="p-2  rounded-lg text-green-600">
        <Wallet size={20} />
      </div>
    </div>

    <div className="mt-4">
      <h3 className="text-2xl font-bold ">
        {cardProfile?.totalSales}
      </h3>

      <p className="text-xs text-green-500 mt-1">
       {cardProfile?.toalPlatformEarnings}  Net earnings
      </p>
    </div>
  </div>

</div>)
}

export default StatCard