const express = require("express");
const { createTask, listTasks } = require("./controller");
const { authenticate } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get("/", authenticate, listTasks);
router.post("/", authenticate, createTask);

module.exports = router;
