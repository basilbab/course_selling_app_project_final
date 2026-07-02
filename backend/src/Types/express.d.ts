import { Request } from "express";

declare global {
    namespace Express {
        interface Request {
            userid: number;
            token:string;
        }
    }
}

export {};