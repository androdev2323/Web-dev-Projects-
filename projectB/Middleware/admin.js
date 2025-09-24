
import { Admin} from "../database/index.js"

async function AdminMiddleware(req,res,next){

const{username,password} = req.headers
if(!username || !password){
    return res.status(400).send({message:"Invalid Username or Password"})

}
const admin = await Admin.findOne({username:username,password:password})
if(!admin){
    return res.status(401).send({message:"Admin not Found"})
}
else{
    req.admin = admin
    next();
}
}
export default AdminMiddleware