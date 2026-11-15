const category=require('../Models/categorySchema')
const viewCategoryController= async (req,res)=>{
  let allCategory=await category.find({})
  res.send(allCategory)
}
module.exports=viewCategoryController