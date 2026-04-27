const jwt = require("jsonwebtoken");
const { User } = require("../modules/userRole/models");

function authenticate(req, _res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next({ statusCode: 401, message: "Missing or invalid authorization token" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "change_me");
    req.user = decoded;
    return next();
  } catch (_error) {
    return next({ statusCode: 401, message: "Invalid or expired token" });
  }
}

function authorize(allowedRoles = []) {
  return async (req, _res, next) => {
    try {
      if (!req.user?.id) {
        return next({ statusCode: 401, message: "Unauthorized" });
      }

      const user = await User.findByPk(req.user.id);
      if (!user) {
        return next({ statusCode: 401, message: "User not found" });
      }

      if (!allowedRoles.includes(user.role)) {
        return next({ statusCode: 403, message: "Forbidden" });
      }

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

module.exports = { authenticate, authorize };
