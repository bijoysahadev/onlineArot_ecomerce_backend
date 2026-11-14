const mongoose =require("mongoose");
const {Schema}=mongoose
const categorySchema = new Schema ({
categoryname :{
    type:String,
    require:true,
    uniqure:true,


},
categoryid : {
    type:mongoose.Schema.Types.ObjectId,
    ref:"userlist"
}
})
module.exports=mongoose.model("Category",categorySchema)