const express=require("express");
const app=express();
const adminMiddleware=require("../middleware/admin")
const { Router}=require("express");
const adminRouter=Router();
const{z}=require("zod");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcrypt");
const {jwt_admin_secret}=require("../config")
const{adminModel, courseModel}=require("../db");


adminRouter.post("/signup",async function(req,res){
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
        await adminModel.create({
            email,
            password:hashedPassword,
            firstName,   
            lastName   
        })
        res.json({message:"admin signed up"})
    }

})
adminRouter.post("/signin",async function(req,res){
    const {email,password}=req.body;
    const admin=await adminModel.findOne({
        email:email,
       
    })
   
    const comparingPassword=await bcrypt.compare(password,admin.password)
    if(comparingPassword){
        const token=jwt.sign({id:admin._id},jwt_admin_secret);
        res.json({"token":token,
            message:"admin signed in"
        })
    }else{
        
        res.status(403).json({message:"invalid details"})
    }
    
})
adminRouter.post("/course",adminMiddleware,async function(req,res){
    const creatorId=req.adminId;
    const {title,description,price,imageurl}=req.body;
    const course=await courseModel.create({
        title:title,
        description:description,
        price:price,
        imageurl:imageurl,
        creatorId:creatorId
    })
    res.json({message:"course created by the admin with",
        creatorId:course.creatorId
    })
    

})
adminRouter.put("/course",adminMiddleware,async function(req,res){
    const creatorId=req.adminId;
    const {title,description,price,imageurl,courseId}=req.body;
    const course=await courseModel.updateOne({_id:courseId,creatorId:creatorId},{
        title:title,
        description:description,
        price:price,
        imageurl:imageurl,
        
    })
    res.json({message:"course updated by the admin with",
        creatorId:course.creatorId
    })
    

})
adminRouter.get("/courses/bulk",adminMiddleware,async function(req,res){
    const creatorId=req.adminId;
  
    const courses=await courseModel.find({creatorId:creatorId})
    res.json({message:"here are all the courses",
        courses
    })
})









module.exports={adminRouter:adminRouter};
