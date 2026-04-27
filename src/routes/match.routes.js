const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware");
const { matchVolunteers } = require("../modules/volunteerMatching/controller");

const router = express.Router();

router.get("/:taskId", authenticate, matchVolunteers);

module.exports = router;
