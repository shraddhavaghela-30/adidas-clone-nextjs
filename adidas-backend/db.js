import mongoose from "mongoose";

const connectDB = async() => {
    try{
        await mongoose.connect("mongodb://localhost:27017/adidas");
        console.log("Database connected");
    }catch(error){
        console.log("Database not connected");
    }
}

export default connectDB;