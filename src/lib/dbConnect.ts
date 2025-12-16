import mongoose from "mongoose"

const MONGO_URL=process.env.MONGODB_URL as string;

if(!MONGO_URL){
    throw new Error("Please check the url")
}

let isConnected=false;
export const dbConnect=async()=>{
    if(isConnected)return;

    try{
        const db=await mongoose.connect(MONGO_URL);
        isConnected=!!db.connections[0].readyState;
        console.log("Mongodb Connected");
        
    }catch(error){
        console.log("Mongodb Connection Problem");
        throw error;
        
    }
}