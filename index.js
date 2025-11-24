require('dotenv').config();
const express=require("express");
const app=express();
// const jwt=require("jsonwebtoken");
// const jwt_user_secret="ilove_nivedya";
app.use(express.json());
const mongoose=require("mongoose");
const{userRouter}=require("./routes/user_routes");
const{adminRouter}=require("./routes/admin_routes");
const{courseRouter}=require("./routes/course_routes");

app.use("/user",userRouter);
app.use("/admin",adminRouter);
app.use("/course",courseRouter);
async  function main(){
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(3000);
    console.log(process.env.MONGO_URL)
}
main()


