import { Router } from "express";
import {Admin, Course,} from "../database/index.js"
import AdminMiddleware from "../Middleware/admin.js";
import { JWT_SECRET } from "../config.js";
import jwt from "jsonwebtoken"

const AdminRouter = Router()

AdminRouter.post("/signup" , async (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

     if (!username || !password) {
    return res.status(400).send({ message: "All fields are required!" });
  }
    const adminExists= await Admin.findOne({username:username})
    if(adminExists){
       return  res.status(409).send({message:"username already exists"})
    } 
    try{
        await Admin.create({username:username,password:password});
        return res.status(201).send({message:"Account Created Successfully"})
    }
    catch(error){
        return res.status(500).status({message:"Error creating admin account",error:error})
    }
    
    
});
AdminRouter.post("/login",async(req,res) => {
    const {username,password} = req.body
   
        const admin = await Admin.findOne({username:username,password:password})
        if(!admin){
          return   res.status(401).send({
                message:"Admin not found"
            })
        }
        else{
              const token = jwt.sign({username:admin.username} ,JWT_SECRET) 
             return  res.status(200).send({
                token:token
              })
        }
    
})
AdminRouter.post("/course" , AdminMiddleware,async(req,res)=> {
    const {title,description,price,imageLink} = req.body
    try{
        const admin = await Admin.findById(req.admin._id)
        const course = await Course.create({
            published:true,
            description:description,
            image:imageLink,
            price:price,
            owner:admin
        })
        admin.courses.push(course._id)
        await admin.save()
        return res.status(201).send({
            message:"Course Created Successfully",
            course:course._id
        })
    }
    catch(error){
        res.status(500).send({message:"Error creating course", error: error.message})
    }

     
})

AdminRouter.get("/course",AdminMiddleware,async(req,res) => {
    try{
    const admin = req.admin._id

    const courses = await Admin.findById(admin).populate("courses")
    return res.status(200).send({courses:courses.courses})
}
catch(error){
 return res.status(500).send({message:"Error fetching courses" ,error:error.message})
}

})
export default AdminRouter

