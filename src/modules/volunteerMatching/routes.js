const express = require("express");
const { createMatch, listMatches, matchVolunteers } = require("./controller");
const { authenticate } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get("/", authenticate, listMatches);
router.post("/", authenticate, createMatch);
router.get("/match-volunteers/:taskId", authenticate, matchVolunteers);

module.exports = router;
