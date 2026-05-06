const express = require("express");
const router = express.Router();
const controller = require("../controllers/applicationController");

router.get("/", controller.getApplications);
router.post("/", controller.createApplication);
router.patch("/:id", controller.updateStatus);
router.delete("/:id", controller.deleteApplication);

module.exports = router;