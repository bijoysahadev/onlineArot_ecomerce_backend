const express =require("express")
const router=express.Router()

const createProductController = require("../../../Controllers/createProductController")








router.post("/createproduct",createProductController)
module.exports=router