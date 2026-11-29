const express =require("express")
const router=express.Router()

const createSubCategoryController = require("../../../Controllers/createSubCategoryController")








router.post("/createsubcategory",createSubCategoryController)
module.exports=router