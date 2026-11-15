const express =require("express")
const router=express.Router()

const viewCategoryController = require("../../../Controllers/ViewCategoryController")








router.get("/viewCateogory",viewCategoryController)
module.exports=router