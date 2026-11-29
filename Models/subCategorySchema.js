const mongoose =require("mongoose");
const {Schema}=mongoose
const subCategorySchema = new Schema ({
subcategoryname :{
    type:String,
    require:true,
    uniqure:true,


},
subcategoryownerid : {
    type:mongoose.Schema.Types.ObjectId,
    ref:"UserList"
},
categoryid:{
 type:mongoose.Schema.Types.ObjectId,
    ref:"Category"
}
})
module.exports=mongoose.model("SubCategory",subCategorySchema)