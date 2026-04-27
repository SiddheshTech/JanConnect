const express = require("express");
const { createNeed, listNeeds } = require("./controller");
const { authenticate } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get("/", authenticate, listNeeds);
router.post("/", authenticate, createNeed);

module.exports = router;
