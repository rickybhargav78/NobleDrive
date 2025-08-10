import mongoose from "mongoose";
//to store any data in mongodb we have to create the models
const {ObjectId}=mongoose.Schema.Types

const bookingSchema=new mongoose.Schema({
    car:{type:ObjectId, ref:"Car",required:true},
    user:{type:ObjectId, ref:"User",required:true},
    owner:{type:ObjectId, ref:"User",required:true},
    pickupDate:{type:Date,required:true},
    returnDate:{type:Date,required:true},
    status:{type:String,enum:["pending","confirmed","cancelled"],default:
        "pending"},
    price: {type:Number,required:true}    

},{timestamps:true})

//using this schema we will create a model

const Booking= mongoose.model('Booking',bookingSchema)

export default Booking