const express = require("express");
const router = express.Router();
const controller = require("../controllers/companyController");

router.get("/", controller.getCompanies);
router.post("/", controller.createCompany);
router.patch("/:id", controller.updateCompany);
router.delete("/:id", controller.deleteCompany);

module.exports = router;