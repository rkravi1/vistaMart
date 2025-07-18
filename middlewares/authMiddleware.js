import JWT from "jsonwebtoken";
import userModel from "../models/userModel.js";

// ✅ Middleware to verify JWT token
export const requireSignIn = async (req, res, next) => {
  try {
    const token = req.headers.authorization; // ✅ Extract token from header
    if (!token) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized: No token provided",
      });
    }

    const decode = JWT.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    res.status(401).send({
      success: false,
      message: "Unauthorized: Invalid token",
    });
  }
};

// ✅ Middleware to check admin access
export const isAdmin = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.user._id);
    if (user.role !== 1) {
      return res.status(403).send({
        success: false,
        message: "Forbidden: Admin access required",
      });
    }
    next();
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in admin middleware",
      error,
    });
  }
};
