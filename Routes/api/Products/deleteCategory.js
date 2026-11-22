const express = require("express");
const router = express.Router();
const deleteCategoryController = require("../../../Controllers/DeleteCategoryController");

router.delete("/deletecategory/:categoryId", deleteCategoryController);

module.exports = router;
