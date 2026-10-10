'use server'
import prisma from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";

export const getDiscussionById = async (id:string) => {


  const discussion = await prisma.discussQues.findFirst({
    where: { id },
    include: {
      DiscussAnss: {
        where:{
          parentId:null
        },
         // جلب التعليقات الأساسية فقط
        include: {
              replies: { // جلب الردود على كل تعليق
            include: {
             
                user: { select: { name: true, image: true } }
         
            }
          },
          
         user: { select: { name: true, image: true } }
         
        }
      },
      user:{ select: { name: true, image: true } },
      _count: {
        select: { DiscussAnss: true }
      },
      
    }
  });

  if (!discussion) return null;

  // 1. معالجة وقت السؤال الأساسي
  return {
    ...discussion,
    
    timeAgo: `asked ${formatDistanceToNow(new Date(discussion.createdAt))} ago`,
    DiscussAnss: discussion.DiscussAnss.map(comment => ({
      ...comment,
      timeAgo: `replied ${formatDistanceToNow(new Date(comment.createdAt))} ago`,
      replies: comment.replies.map(reply => ({
        ...reply,
        timeAgo: `replied ${formatDistanceToNow(new Date(reply.createdAt))} ago`
      }))
    }))
  };

  }
