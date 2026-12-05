import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma.js";

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: "JOB_SEEKER" | "EMPLOYER" | "ADMIN";
  };
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  let decoded: AuthRequest["user"];

  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const token = authHeader.split(" ")[1];

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return res.status(500).json({
        success: false,
        message: "JWT secret is not configured",
      });
    }

    decoded = jwt.verify(token, jwtSecret) as AuthRequest["user"];
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }

  if (!decoded?.userId) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { isActive: true },
    });

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "This account is deactivated or no longer exists.",
      });
    }

    req.user = decoded;
    next();
  } catch (error) {
    console.error("Authentication user lookup error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to authenticate user.",
    });
  }
};



// export const authorize = (
//   ...allowedRoles: Array<"JOB_SEEKER" | "EMPLOYER" | "ADMIN">
// ) => {
  
//   return (
//     req: AuthRequest,
//     res: Response,
//     next: NextFunction
//   ) => {
//     if (!req.user) {
//       return res.status(401).json({
//         success: false,
//         message: "Authentication required",
//       });
//     }

//     if (!allowedRoles.includes(req.user.role)) {
//       return res.status(403).json({
//         success: false,
//         message: "Access denied",
//       });
//     }

//     next();
//     console.log("User role:", req.user?.role);
// console.log("Allowed roles:", allowedRoles);
//   };
// };

export const authorize = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    next();
  };
};