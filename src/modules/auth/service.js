const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../userRole/models");

async function register(payload) {
  const existing = await User.findOne({ where: { email: payload.email } });
  if (existing) {
    throw { statusCode: 409, message: "Email already exists" };
  }

  const passwordHash = await bcrypt.hash(payload.password, 10);
  const user = await User.create({ ...payload, passwordHash });
  return { id: user.id, fullName: user.fullName, email: user.email, role: user.role };
}

async function login({ email, password }) {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw { statusCode: 401, message: "Invalid credentials" };
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    throw { statusCode: 401, message: "Invalid credentials" };
  }

  const token = jwt.sign(
    { id: user.id, role: user.role, email: user.email },
    process.env.JWT_SECRET || "change_me",
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );

  return { token, user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role } };
}

module.exports = { register, login };
