const jwt = require("jsonwebtoken");
require("dotenv").config();

const adminMiddleware = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res
        .status(401)
        .json({ message: "دسترسی غیرمجاز - توکن یافت نشد" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if token is for admin
    if (decoded.role !== "admin") {
      return res
        .status(403)
        .json({ message: "دسترسی غیرمجاز - شما ادمین نیستید" });
    }

    // Verify admin credentials match .env
    if (decoded.username !== process.env.ADMIN_USERNAME) {
      return res
        .status(403)
        .json({ message: "دسترسی غیرمجاز - اطلاعات ادمین نامعتبر" });
    }

    // Add admin info to request object
    req.admin = {
      username: decoded.username,
      email: decoded.email,
      role: "admin",
    };

    next();
  } catch (error) {
    res.status(401).json({ message: "دسترسی غیرمجاز - توکن نامعتبر" });
  }
};

module.exports = adminMiddleware;
