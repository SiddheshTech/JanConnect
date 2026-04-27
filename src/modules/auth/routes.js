const express = require("express");
const { register, login } = require("./controller");
const { validate } = require("../../middlewares/validate.middleware");
const { loginSchema, registerSchema } = require("./validation");

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

module.exports = router;
