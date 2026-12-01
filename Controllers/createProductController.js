
const Product=require('../Models/productSchema')
const createProductController= async (req,res)=>{
    
    let{name,description,image,regularprice,sellprice,slug}=req.body
    console.log(name,description,image,slug,regularprice,sellprice);
    
let existingProduct=await Product.find({name:name})
if(existingProduct.length >0) {
    res.send({error:"Product Exits"})
}
else{
   let product = new Product({
    name,description,image,regularprice,sellprice,slug
    })
    product.save()
    res.send({success:"Product Created!"})
}

}
module.exports=createProductController