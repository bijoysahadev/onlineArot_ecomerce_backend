const mongoose =require("mongoose");
const {Schema}=mongoose
const categorySchema = new Schema ({
categoryname :{
    type:String,
    required:true,
    unique:true,


},
categoryownerid : {
    type:mongoose.Schema.Types.ObjectId,
    ref:"UserList"
}
})
module.exports=mongoose.model("Category",categorySchema)