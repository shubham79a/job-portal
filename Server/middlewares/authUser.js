import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

const authUser = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({
                message: "User not authorized",
                success: false,
            });
        }

        const decode = jwt.verify(token, process.env.SECRET_KEY);
        if (!decode) {
            return res.status(401).json({
                message: "Invalid token",
                success: false,
            });
        }

        req.id = decode.userId;
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({
            message: "Invalid or expired token",
            success: false,
        });
    }
};

export const requireRole = (...roles) => async (req, res, next) => {
    try {
        const user = await User.findById(req.id).select("role");
        if (!user) {
            return res.status(401).json({
                message: "User not authorized",
                success: false,
            });
        }
        if (!roles.includes(user.role)) {
            return res.status(403).json({
                message: "Forbidden: insufficient permissions",
                success: false,
            });
        }
        req.userRole = user.role;
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};

export default authUser;
