
import { Admin} from "../database/index.js"
import { JWT_SECRET } from "../config.js"
import jwt from  "jsonwebtoken"

async function AdminMiddleware(req,res,next){

const token = req.headers.authorization
const words = token.split(" ")
const jwttoken = words[1]

try{
 const value = jwt.verify(jwttoken,JWT_SECRET)
    const admin = await Admin.findOne({username:value.username});
   
    if (!admin) {
      return res.status(401).send({ message: "Invalid token" });
    }
     console.log(admin.username)
    req.admin = admin
    next()

}
catch(error){
return res.status(500).json({
    message:"An error ocurred",
    error:error.message
})
}

}
export default AdminMiddleware