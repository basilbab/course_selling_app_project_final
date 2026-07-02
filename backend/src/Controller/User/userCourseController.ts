import type { Request, Response } from "express";
import { RequiredSignupSchema, RequiredUserCourseEnrollSchema } from "../../Types/type";
import { prisma } from "../../Db/db";

export async function UserGetAllCourses(req:Request,res:Response){
    try {
        const response=await prisma.courses.findMany({})
        if(!response)
        {
            return res.status(400).send({
                success:false,
                message:'No courses found!'
            })
        }
        return res.status(200).send({
                success:true,
                message:response
            })

    } catch (error) {
        
    }
}

export async function UserEnrollCourse(req:Request,res:Response){
    try {
        const parsedWithSuccess=RequiredUserCourseEnrollSchema.safeParse(req.body)
        const userid=req.userid
        if(!parsedWithSuccess.success)
        {
            return res.json({
                message: "Message incorrect format",
                error: parsedWithSuccess.error.issues.map(e => e.message)
            })
        }
        const response=await prisma.enrollments.create({
            data:{
                courseId:parseInt(parsedWithSuccess.data.courseid),
                userId:userid
            }
        })
        if(!response)
        {
             return res.json({
                success:false,
                message: "Enrollment failed",
               
            })
        }
         return res.json({
                success:true,
                message: "Enrollment Successfull",
                enrollment_id:response.id
               
            })

    } catch (error) {
        
    }
}

export async function UserGetCourseContent(req:Request,res:Response){
    try {
        const parsedWithSuccess=RequiredUserCourseEnrollSchema.safeParse(req.body)
        const { courseid } = req.params;
         if (!courseid || Array.isArray(courseid)) {
        return res.json({
            success: false,
            message: "Invalid course id",
        });
    }
        const validUser=await prisma.enrollments.findFirst({
            where:{
                courseId:parseInt(courseid),
                userId:req.userid
            }
        })
        if(!validUser)
        {
              return res.json({
                success:false,
                message: "You have not enrolled for this course!",
               
            })
        }
        
        const response=await prisma.courseContent.findMany({
            where:{
                courseId:parseInt(courseid)
            }
        })
        if(!response)
        {
             return res.json({
                success:false,
                message: "No Contents Found",
               
            })
        }
         return res.json({
                success:true,
                contents:response
               
            })

    } catch (error) {
        
    }
}