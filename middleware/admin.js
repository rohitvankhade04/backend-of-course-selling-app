const jwt=require("jsonwebtoken");
const{jwt_admin_secret}=require("../config");
function adminMiddleware(req,res,next){
    const token=req.headers.token;
    const decoded=jwt.verify(token,jwt_admin_secret)
    if(decoded){
        req.adminId=decoded.id;
        
    }else{
        res.status(403).json({message:"you are not signed in as admin!!!cannot make further requests"})
    }
    next();

}

module.exports=adminMiddleware;