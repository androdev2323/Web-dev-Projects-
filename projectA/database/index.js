import mongoose from "mongoose"

const adminSchema = new  mongoose.Schema({
  username:{type:String,require:true} ,
  password:{type:String,require:true},
  courses:[{type:mongoose.Schema.Types.ObjectId,ref:"Course"}]
})

const UserSchema = new  mongoose.Schema({
    username:{type:String,require:true},
    password:{type:String,require:true},
    courses:[{type:mongoose.Schema.Types.ObjectId , ref:"Course"}]
})

const CourseSchema = new  mongoose.Schema({
    title:{type:String,require:true},
    description: {type:String,require:true},
    price:{type:Number},
    image:String,
    owner:{type:mongoose.Schema.Types.ObjectId,ref:"Admin"},
    published:{type:Boolean,default:false}

     

})

const PurchaseSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
  course:{type:mongoose.Schema.Types.ObjectId , ref:"Course"},
  purchaseDate: {type:Date, default:Date.now}
})


export const Course = mongoose.model("Course",CourseSchema)
export const User = mongoose.model("User",UserSchema)
export const Admin = mongoose.model("Admin",adminSchema)
export const Purchases = mongoose.model("Purchases",PurchaseSchema)

