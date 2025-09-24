import { Router } from "express";
import { Course, User } from "../database/index.js";
import UserMiddleware from "../Middleware/user.js";
import  jwt  from "jsonwebtoken"
import { JWT_SECRET } from "../config.js";
const UserRouter = Router()
UserRouter.post("/signup", async (req,res) => {
    const {username,password} = req.body;
    if(!username||!password){
        return res.status(400).send({message:"All Feilds Are Required"})
    }
         const user = await User.findOne({username:username})
         if(user){
            return res.status(409).send({message:"Username already Exists"})
         }
         try{
            User.create({
                username:username,
                password:password
            })
            return res.status(201).send({message:"User Account Created"})
         }
         catch(error){
               return res.status(500).send({message:"An Error Ocurred While Creating An User",error:error})
         }

} )

UserRouter.post("/login",(req,res)=> {
    const {username,password} = req.body

    try{
           const user = User.findOne({username:username,password:password})
           if(!user){
            return res.status(401).json({
                message:"Invalid username"
            })
           }
           const token  = jwt.sign({username:username},JWT_SECRET)
           return res.status(200).json({
            message:"Account logged in",
            token:token
           })

    }
    catch(error){
     return res.status(500).send({message:"An Error Ocurred While Creating An User",error:error})
    }
})

UserRouter.get("/courses",async (req,res)=> {
    try{
        const course=await Course.find();
        res.status(200).send({course:course})
    }
    catch(error){
           res.status(500).send({message:"An Error Ocurred",error:error})
    }
})

UserRouter.get("/courses/:courseId",UserMiddleware,async(req,res) => {
    const courses=req.params.courseId
      if (!courses) {
    return res.status(404).send({ message: "Course id is required" });
  }
    try{
        const course = await Course.findById(courses)
        if(!course){
           return  res.status(404).send({message:"Course Not Found"})
        }
        const user =await  User.findById(req.user._id)
       if(user.courses.includes(course._id)){
        return res.status(400).send({message:"You already have this course in your library"})
       }
       user.courses.push(course._id)
       await user.save()
        res.status(200).send({message:"Course  Purchased"})
    }
    catch{
        res.status(500).send({message:"An Error Ocurred"})
    }
})

UserRouter.get("/purchasedcourses",UserMiddleware, async(req,res)=>{
   
   try{ 
    const userid= req.user._id
    const courselist = await User.findById(userid).populate("courses")

    return res.status(200).send({
           purchasedcourses:courselist.courses
    })
}
catch(error){
return res.status(500).send({
    message:"An error ocurred",
    error:error
})
}
})

export default UserRouter