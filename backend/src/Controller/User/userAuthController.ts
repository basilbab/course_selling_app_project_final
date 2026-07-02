import type { Request, Response } from "express";
import { RequiredSignupSchema } from "../../Types/type";
import { prisma } from "../../Db/db";
const bcrypt = require("bcrypt");
const JWT_SECRET = 'SomeRandomString'
const jwt = require('jsonwebtoken')
export async function UserSignup(req: Request, res: Response) {
    try {
        const parsedWithSuccess = RequiredSignupSchema.safeParse(req.body)
        if (!parsedWithSuccess.success) {
            return res.json({
                message: "Message incorrect format",
                error: parsedWithSuccess.error.issues.map(e => e.message)
            })
        }
        const existingUser = await prisma.users.findFirst({
            where: {
                username: parsedWithSuccess.data.username
            }
        })
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Username already exist!'
            })
        }
        const hashedPassword = await bcrypt.hash(parsedWithSuccess.data.password, 10)
        const response = await prisma.users.create({
            data: {
                username: parsedWithSuccess.data.username,
                password: hashedPassword
            }
        })

        res.status(200).send({
            success: true,
            message: 'User Registration Successfull!',
            userid: response.id
        })
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Server Error'
        })
    }

}

export async function UserSignin(req: Request, res: Response) {
    try {
        
        const parsedWithSuccess = RequiredSignupSchema.safeParse(req.body)
        if (!parsedWithSuccess.success) {
            return res.json({
                message: "Message incorrect format",
                error: parsedWithSuccess.error.issues.map(e => e.message)
            })
        }
        const existingUser = await prisma.users.findFirst({
            where: {
                username: parsedWithSuccess.data.username,

            }
        })
        if (!existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Credentials'
            })
        }

        const userPassword = existingUser.password
       
        const passwordMatch = await bcrypt.compare(
            parsedWithSuccess.data.password,
            userPassword
        );
        if (!passwordMatch) {
            return res.json({
                success: false,
                message: "Invalid Credentials",

            })
        }
        const token = jwt.sign(
            {
                userid: existingUser.id
            },
            JWT_SECRET
        );
        res.send({
            success: true,
            message: "User signin successfull",
            token: token
        })
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Server Error'
        })
    }

}