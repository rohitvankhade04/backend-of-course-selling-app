require("dotenv").config();

const jwt_admin_secret=process.env.jwt_admin_secret;
const jwt_user_secret=process.env.jwt_user_secret;
console.log(jwt_user_secret)

module.exports={jwt_admin_secret,jwt_user_secret}