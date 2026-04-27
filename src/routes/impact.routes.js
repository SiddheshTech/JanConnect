const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware");
const { getImpactSummary, getImpactTask, getImpactArea } = require("../modules/impactAnalytics/controller");

const router = express.Router();

router.get("/summary", authenticate, getImpactSummary);
router.get("/task/:id", authenticate, getImpactTask);
router.get("/area/:location", authenticate, getImpactArea);

module.exports = router;
