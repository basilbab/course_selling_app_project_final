import type { Request, Response } from "express";
import { RequiredAdminCouseAddSchema, RequiredAdminCouseContentSchema, RequiredSignupSchema } from "../../Types/type";
import { prisma } from "../../Db/db";
import { success } from "zod";
export async function AdminAddCourse(req: Request, res: Response) {
    const parsedWithSuccess = RequiredAdminCouseAddSchema.safeParse(req.body)
    if (!parsedWithSuccess.success) {
        return res.json({
            message: "Message incorrect format",
            error: parsedWithSuccess.error.issues.map(e => e.message)
        })
    }
    const response = await prisma.courses.create({
        data: {
            title: parsedWithSuccess.data.title,
            description: parsedWithSuccess.data.description,
            thumbnail: parsedWithSuccess.data.thumbnail
        }
    })
    res.status(200).send({
        success: true,
        message: 'Course Created Successfully',
        courseid: response.id
    })
}

export async function AdminUpdateCourse(req: Request, res: Response) {
    const parsedWithSuccess = RequiredAdminCouseAddSchema.safeParse(req.body)
    const { courseId } = req.params;

    if (!courseId || Array.isArray(courseId)) {
        return res.json({
            success: false,
            message: "Invalid course id",
        });
    }

    if (!parsedWithSuccess.success) {
        return res.json({
            message: "Message incorrect format",
            error: parsedWithSuccess.error.issues.map(e => e.message)
        })
    }
    const response = await prisma.courses.update({
        data: {
            title: parsedWithSuccess.data.title,
            description: parsedWithSuccess.data.description,
            thumbnail: parsedWithSuccess.data.thumbnail
        },
        where: {
            id: parseInt(courseId)
        }
    })
    if (!response) {
        res.status(400).send({
            success: false,
            message: 'Course Updatin Failed!',

        })
    }
    res.status(200).send({
        success: true,
        message: 'Course Updated Successfully',
        courseid: response.id
    })
}

export async function AdminAddCourseContent(req: Request, res: Response) {
    const parsedWithSuccess = RequiredAdminCouseContentSchema.safeParse(req.body)
    if (!parsedWithSuccess.success) {
        return res.json({
            message: "Message incorrect format",
            error: parsedWithSuccess.error.issues.map(e => e.message)
        })
    }
    const response = await prisma.courseContent.create({
        data: {
            title: parsedWithSuccess.data.title,
            courseId: parseInt(parsedWithSuccess.data.courseid),
            videoUrl: parsedWithSuccess.data.thumbnail
        }
    })
    res.status(200).send({
        success: true,
        message: 'Course Content Added Successfully',
        courseid: response.id
    })
}

export async function AdminAnalyticsTotalEnrollment(req: Request, res: Response) {

    type enrollmentListType = {
        id: number,
        username: string,
        courseid: number
    }
    let enrollmentList: enrollmentListType[] = []
    const response = await prisma.enrollments.findMany({})
    if (!response) {
        res.status(400).send({
            success: false,
            message: "No enrollment found"
        })
    }
    const enrollments = await prisma.enrollments.findMany({
        include: {
            user: {
                select: {
                    username: true
                }
            },
            course: {
                select: {
                    id: true
                }
            }
        }
    });
    enrollments.forEach(element => {
        enrollmentList.push({
            id: element.id,
            username:element.user.username,
            courseid:element.courseId
        })
    });
     res.status(200).send({
            success: true,
            count:enrollments.length,
            message: enrollmentList
        })



}


export async function AdminGetAllCourses(req:Request,res:Response){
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