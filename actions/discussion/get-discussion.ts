'use server'
import prisma from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";

export const getDiscussion=async(idCourse:string)=>{

const discussions=await prisma.discussQues.findMany({
    where:{
        courseId:idCourse
    },include:{
              user:{
                    select:{
                        name:true,
                        image:true,
                        
                    }
             
        },_count:{
            select:{
                DiscussAnss:true
            }
        }
    }
})
const upd = discussions.map((i) => {
  const time = formatDistanceToNow(new Date(i.createdAt)); 
  // الدالة هنا ستعطي فقط "1 hour" أو "2 days"
  
  return {
    ...i,
    timeAgo: `asked ${time} ago` // نركب الجملة يدوياً
  };
});

return upd

}
