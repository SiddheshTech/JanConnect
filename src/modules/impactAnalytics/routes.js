const express = require("express");
const { createMetric, listMetrics, getImpactSummary, getImpactTask, getImpactArea } = require("./controller");
const { authenticate } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get("/", authenticate, listMetrics);
router.get("/summary", authenticate, getImpactSummary);
router.get("/task/:id", authenticate, getImpactTask);
router.get("/area/:location", authenticate, getImpactArea);
router.post("/", authenticate, createMetric);

module.exports = router;
