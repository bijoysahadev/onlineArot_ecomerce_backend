const express=require("express")
const router =express.Router()
const allAuth =require('./api/index')

router.use(`${process.env.API_URL}`,allAuth)



module.exports=router