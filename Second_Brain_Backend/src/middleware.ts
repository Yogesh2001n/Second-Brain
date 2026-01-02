import type { Request, Response, NextFunction } from "express";
import Jwt, { type JwtPayload } from "jsonwebtoken";

import { JWT_PASSWORD } from "./config.js"



export const userMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const header = req.headers["authorization"]
    const decoded = Jwt.verify(header as string, JWT_PASSWORD)
    if (decoded) {
        req.userId = (decoded as JwtPayload).id;
        next()
    } else {
        res.status(403).json({
            message: "You are not logged in"
        })
    }
}