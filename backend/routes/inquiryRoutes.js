const express = require("express");
const router = express.Router();
const controller = require("../controllers/inquiryController");


router.get("/", controller.getInquiries);

router.post("/", controller.createInquiry);

router.post("/:id/convert", controller.convertInquiry);

router.delete("/:id", controller.deleteInquiry);


module.exports = router;