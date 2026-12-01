const mongoose =require("mongoose");
const {Schema}=mongoose
const productSchema = new Schema ({
name :{
    type:String,
    required:true,
    unique:true,


},
description : {
    type:String,

},
image:{
    type:String,
    required:true
},
sellprice:{
    type:Number,
    required:true
},
regularprice:{
    type:Number,
   
},
slug:{
    type:String,
    required:true
}

})
module.exports=mongoose.model("Product",productSchema)