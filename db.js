const mongoose=require("mongoose");
mongoose.connect("mongodb+srv://rohithvankhade:rohit1243@cluster0.idbxw0i.mongodb.net/course_app")
const Schema=mongoose.Schema;
const ObjectId=mongoose.ObjectId;
const userSchema=new Schema({
    email:String,
    password:String,
    firstName:String,
    lastName:String,

})
const adminSchema=new Schema({
    email:String,
    password:String,
    firstName:String,
    lastName:String,

})
const coursesSchema=new Schema({
    title:String,
    description:String,
    price:Number,
    imageurl:String,
    creatorId:ObjectId
})
const purchaseSchema=new Schema({
    userId:ObjectId,
    courseId:ObjectId
    
})

const userModel=mongoose.model("userscollection",userSchema)
const adminModel=mongoose.model("admincollection",adminSchema)
const courseModel=mongoose.model("coursecollection",coursesSchema)
const purchaseModel=mongoose.model("purchasecollection",purchaseSchema)

module.exports={userModel,adminModel,courseModel,purchaseModel};