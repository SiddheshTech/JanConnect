const express = require("express");
const { addPoint, getHeatmapData, getHotspots, getAreaSummary } = require("./controller");
const { authenticate } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get("/", authenticate, getHeatmapData);
router.get("/heatmap", authenticate, getHeatmapData);
router.get("/hotspots", authenticate, getHotspots);
router.get("/area-summary/:location", authenticate, getAreaSummary);
router.post("/", authenticate, addPoint);

module.exports = router;
