import z, { string } from 'zod'
export const RequiredSignupSchema=z.object({
    username:z.string().min(1),
    password:z.string().min(1)
})

export const RequiredAdminCouseAddSchema=z.object({
    title:z.string().min(1),
    description:z.string().min(1),
    thumbnail:z.string().min(1)
})

export const RequiredAdminCouseContentSchema=z.object({
    courseid:z.string().min(1),
    title:z.string().min(1),
    thumbnail:z.string().min(1)
})

export const RequiredUserCourseEnrollSchema=z.object({
    courseid:z.string().min(1),
    })
