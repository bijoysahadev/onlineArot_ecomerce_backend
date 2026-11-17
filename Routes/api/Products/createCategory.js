const express =require("express")
const router=express.Router()
const createCategoryController = require("../../../Controllers/CreateCategoryController")








router.post("/createcategory",createCategoryController)
module.exports=router