const jwt=require("jsonwebtoken");
const{jwt_user_secret}=require("../config");
function userMiddleware(req,res,next){
    const token=req.headers.token;
    const decoded=jwt.verify(token,jwt_user_secret)
    if(decoded){
        req.userId=decoded.id;
        next();
    }else{
        res.status(403).json({message:"you are not signed in as a user!!!!cannot process further requests"})
    }

}

module.exports=userMiddleware