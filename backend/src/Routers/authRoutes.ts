import express from 'express'
import { UserSignin, UserSignup } from '../Controller/User/userAuthController'
import { AuthMiddleWare } from '../Middleware/authMiddleware'
import { AdminSignin } from '../Controller/Admin/adminAuthController'
import { AdminAddCourse, AdminAddCourseContent, AdminAnalyticsTotalEnrollment, AdminGetAllCourses, AdminUpdateCourse } from '../Controller/Admin/adminCourseController'
import { UserEnrollCourse, UserGetAllCourses, UserGetCourseContent } from '../Controller/User/userCourseController'

export const userAuthRouter=express.Router()
export const adminAuthRouter=express.Router()
userAuthRouter.post('/signup',UserSignup)
userAuthRouter.post('/signin',UserSignin)
userAuthRouter.get('/courses',AuthMiddleWare,UserGetAllCourses)
userAuthRouter.post('/enroll',AuthMiddleWare, UserEnrollCourse)
userAuthRouter.post('/course/content/:courseid',AuthMiddleWare, UserGetCourseContent)
adminAuthRouter.post('/signin',AdminSignin)
adminAuthRouter.post('/course',AuthMiddleWare, AdminAddCourse)
adminAuthRouter.put('/course/:courseId',AuthMiddleWare, AdminUpdateCourse)
adminAuthRouter.post('/content',AuthMiddleWare, AdminAddCourseContent)
adminAuthRouter.get('/enrollments',AuthMiddleWare, AdminAnalyticsTotalEnrollment)
adminAuthRouter.get('/courses',AuthMiddleWare,AdminGetAllCourses)

