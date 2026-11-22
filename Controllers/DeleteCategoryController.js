const mongoose = require("mongoose");
const categorySchema = require("../Models/categorySchema");

const deleteCategoryController = async (req, res) => {
  const { categoryId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    return res.status(400).send({ error: "Invalid category ID" });
  }

  try {
    const deletedCategory = await categorySchema.findByIdAndDelete(categoryId);

    if (!deletedCategory) {
      return res.status(404).send({ error: "Category not found" });
    }

    return res.send({ success: "Category Deleted!" });
  } catch (error) {
    console.error("Failed to delete category:", error);
    return res.status(500).send({ error: "Failed to delete category" });
  }
};

module.exports = deleteCategoryController;
