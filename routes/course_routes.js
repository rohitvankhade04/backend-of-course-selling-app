const express=require("express");
const courseRouter=express.Router();
const {purchaseModel,courseModel}=require("../db")
const userMiddleware=require("../middleware/user")

courseRouter.post("/purchase",userMiddleware,async function(req,res){
    const userId=req.userId;
    const courseId=req.body.courseId;

    await purchaseModel.create({
        userId,
        courseId
    })
    res.json({message:"you have bought the course seccessfully"})

});
courseRouter.get("/preview",async function(req,res){
    const courses=await courseModel.find({});

    res.json({courses})

});

module.exports={courseRouter:courseRouter}