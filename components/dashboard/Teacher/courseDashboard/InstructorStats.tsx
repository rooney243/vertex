import { Button } from "@/components/ui/button";
import { Users, Star, Wallet, Edit, Eye } from "lucide-react";
import Link from "next/link";

interface InstructorStatsPropsType{
  idCourse:string
  stats:{
    enrollmentsCount:number
    averageRatings:number
    totalEarnings:number
    
  }
}
const InstructorStats = ({idCourse,stats}:InstructorStatsPropsType) => {
  // هدول البيانات المفروض تجيبهم من الـ API تبعك (Prisma)
  

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
      
      {/* 1. Total Enrollments Card */}
      <div className=" p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className=" text-sm font-medium uppercase tracking-wider">Total Enrollments</span>
          <div className="p-2  rounded-lg text-blue-600">
            <Users size={20} />
          </div>
        </div>
        <div className="mt-4">
          <h3 className="text-2xl font-bold ">{stats?.enrollmentsCount}</h3>
          <p className="text-xs text-green-500 mt-1">Students enrolled</p>
        </div>
      </div>

      {/* 2. Average Rating Card */}
      <div className=" p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className=" text-sm font-medium uppercase tracking-wider">Average Rating</span>
          <div className="p-2  rounded-lg text-yellow-500">
            <Star size={20} />
          </div>
        </div>
        <div className="mt-4">
          <h3 className="text-2xl font-bold ">{stats?.averageRatings}</h3>
          <p className="text-xs  mt-1">Out of 5 stars</p>
        </div>
      </div>

      {/* 3. Total Revenue Card */}
      <div className=" p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className=" text-sm font-medium uppercase tracking-wider">Total Revenue</span>
          <div className="p-2  rounded-lg text-green-600">
            <Wallet size={20} />
          </div>
        </div>
        <div className="mt-4">
          <h3 className="text-2xl font-bold ">${stats?.totalEarnings}</h3>
          <p className="text-xs text-green-500 mt-1">Net earnings</p>
        </div>
      </div>

      {/* 4. Action Card (Edit & View) - هاد اللي بيسكر الفراغ */}
      <div className="flex flex-col gap-3 justify-center">
        <Button variant={"default"} asChild>
          <Link href={`/edit-course/${idCourse}`}>
          <Edit size={18} />
          Edit Course
          </Link>
        </Button>
        
        <Button variant={"default"}>
          <Eye size={18} />
          View as Student
        </Button>
      </div>

    </div>
  );
};

export default InstructorStats