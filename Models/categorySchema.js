const mongoose =require("mongoose");
const {Schema}=mongoose
const categorySchema = new Schema ({
categoryname :{
    type:String,
    require:true,
    uniqure:true,


},
categoryownerid : {
    type:mongoose.Schema.Types.ObjectId,
    ref:"Category"
}
})
module.exports=mongoose.model("Category",categorySchema)