const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authMiddleware = async (req, res, next) => {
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

    // Find user
    const user = await User.findById(decoded.userId).select("-password_hash");
    if (!user) {
      return res
        .status(401)
        .json({ message: "دسترسی غیرمجاز - کاربر یافت نشد" });
    }

    // Add user to request object
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "دسترسی غیرمجاز - توکن نامعتبر" });
  }
};

module.exports = authMiddleware;
