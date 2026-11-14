const categorySchema = require("../Models/categorySchema");

const createCategoryController= async (req,res)=>{
let {categoryname}=req.body
console.log(categoryname);
  let existingCategory = await categorySchema.find({categoryname:categoryname})
  console.log(existingCategory);
  if(existingCategory.length>0){
    res.send({error:"Already Category Exits!"})
  }
  else {


  let category = new categorySchema({
    categoryname:categoryname
  
  })
category.save()
res.send({success:"Category Created!"})
  }
  

}
module.exports=createCategoryController