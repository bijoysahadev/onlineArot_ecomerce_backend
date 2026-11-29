const subCategorySchema =require("../Models/subCategorySchema")

const createSubCategoryController= async (req,res)=>{
let {subcategoryname,categoryid,subcategoryownerid}=req.body
 let subcategory= new  subCategorySchema ({
    subcategoryname,categoryid,subcategoryownerid
  })
  subcategory.save()
  res.send({success:"Sub Category Created!"})
}
module.exports=createSubCategoryController