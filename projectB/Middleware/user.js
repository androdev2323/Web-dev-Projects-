import { User } from "../database/index.js";
async function UserMiddleware(req,res,next) {
    const {username,password} = req.headers
    if(!username || !password){
    return res.status(400).send({message:"Invalid Username or Password"})
    }
    const user = await  User.findOne({username:username,password:password })
    if(!user ){
        return res.status(401).send({message:"User Not Found Based On Given Credentials"})
    }
    else{
        req.user = user
        next()
    }
}

export default UserMiddleware