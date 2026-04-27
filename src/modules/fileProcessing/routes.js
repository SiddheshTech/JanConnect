const express = require("express");
const { upload } = require("../../middlewares/upload.middleware");
const { uploadAndProcess, listFiles, processTextInput, processVoiceInput } = require("./controller");
const { authenticate } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get("/", authenticate, listFiles);
router.post("/upload", authenticate, upload.single("file"), uploadAndProcess);
router.post("/input/text", authenticate, processTextInput);
router.post("/input/voice", authenticate, upload.single("voice"), processVoiceInput);

module.exports = router;
