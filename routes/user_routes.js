const express=require("express");
const app=express();
const{z}=require("zod");
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken");
const {jwt_user_secret}=require("../config")
app.use(express.json());
const {userModel, purchaseModel, courseModel}=require("../db")
const userRouter=express.Router();
const userMiddleware=require("../middleware/user")
userRouter.post("/signup",async function(req,res){
    const schemaCheck=z.object({
        email:z.string().email().min(3).max(20),
        password:z.string().min(6).max(10),
        firstName:z.string(),
        lastName:z.string(),

    })
    const parsedSchema=schemaCheck.safeParse(req.body)
    if(!parsedSchema.success){
        res.json({message:"invalid format of the data"})
    }else{
        const email=req.body.email;
        const password=req.body.password;
        const firstName=req.body.firstName;
        const lastName=req.body.lastName
        const hashedPassword=await bcrypt.hash(password,3)
        await userModel.create({
            email,
            password:hashedPassword,
            firstName,   
            lastName   
        })
        res.json({message:"user signed up"})
    }

})
userRouter.post("/signin",async function(req,res){
    const {email,password}=req.body;
    const user=await userModel.findOne({
        email:email,
       
    })
   
    const comparingPassword=await bcrypt.compare(password,user.password)
    if(comparingPassword){
        const token=jwt.sign({id:user._id},jwt_user_secret);
        res.json({"token":token})
    }else{
        
        res.status(403).json({message:"invalid details"})
    }
    
        
    

})
userRouter.get("/purchases",userMiddleware,async function(req,res){
    const userId=req.userId;
    const purchases=await purchaseModel.find({userId});
    let purchasedcourseId=[];
    for(let i=0;i<purchases.length;i++){
        purchasedcourseId.push(purchases[i].courseId)
    }
    const courseData=await courseModel.find({_id:{$in:purchasedcourseId}})
    res.json({
        purchases,
        courseData
    })
    
})

module.exports={userRouter:userRouter}
