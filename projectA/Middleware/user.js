import jwt from "jsonwebtoken"
import { User } from "../database/index.js";
import { JWT_SECRET } from "../config.js";
async function UserMiddleware(req,res,next) {
   const payload = req.headers.authorization
   const token = payload.split(" ")[1]

        try{
            const verify = jwt.verify(token,JWT_SECRET)
            const user = await User.findOne({username:verify.username})
            if(!user){
             return   res.status(401).json({message:"Invald Token"})
            }
            req.user = user
            next()

        }
        catch(error){
            res.status(500).json({
                message:"An error ocurred",
                error:error.message
            })
        }

}

export default UserMiddleware