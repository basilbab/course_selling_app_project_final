import type { NextFunction, Request, Response } from "express";
const jwt = require("jsonwebtoken");

const JWT_SECRET = "SomeRandomString";

export async function AuthMiddleWare(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "Authorization header missing"
            });
        }

        const token = authHeader.split(" ")[1];
      
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token missing"
            });
        }

        

        const decoded = jwt.verify(token, JWT_SECRET) as {
            userid: number
        };

        if (!decoded || !decoded.userid) {
            return res.status(401).json({
                success: false,
                message: "Invalid User"
            });
        }

        req.userid = decoded.userid;
        req.token = token;

        next();

    } catch (error) {

        console.log(error);

        return res.status(401).json({
            success: false,
            message: "Invalid User"
        });
    }
}