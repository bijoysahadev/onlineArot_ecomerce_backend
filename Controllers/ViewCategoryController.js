const category=require('../Models/categorySchema')

const viewCategoryController= async (req,res)=>{
  let allCategory=await category.find({}).populate("categoryownerid")
  res.send(allCategory)
}
module.exports=viewCategoryController