const express = require("express");
const router = express.Router();
const updateCategoryController = require("../../../Controllers/UpdateCategoryController");

router.put("/updatecategory/:categoryId", updateCategoryController);

module.exports = router;
