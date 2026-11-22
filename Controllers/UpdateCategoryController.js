const mongoose = require("mongoose");
const categorySchema = require("../Models/categorySchema");

const updateCategoryController = async (req, res) => {
  const { categoryId } = req.params;
  const categoryname = req.body?.categoryname;

  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    return res.status(400).send({ error: "Invalid category ID" });
  }

  if (typeof categoryname !== "string" || !categoryname.trim()) {
    return res.status(400).send({ error: "Category name is required" });
  }

  try {
    const updatedCategory = await categorySchema.findByIdAndUpdate(
      categoryId,
      { categoryname: categoryname.trim() },
      { new: true, runValidators: true }
    );

    if (!updatedCategory) {
      return res.status(404).send({ error: "Category not found" });
    }

    return res.send({ success: "Category Updated!", category: updatedCategory });
  } catch (error) {
    console.error("Failed to update category:", error);
    return res.status(500).send({ error: "Failed to update category" });
  }
};

module.exports = updateCategoryController;
