
import mongoose, { Model, Schema } from "mongoose";

export interface dailyReport extends Document{
    taskId:mongoose.Types.ObjectId;
    userId:mongoose.Types.ObjectId;
    date:Date;
    progress:string;
    blockers?:string;
    nextPlan?:string;

}
const dailyReportSchema:Schema<dailyReport>=new Schema({
  taskId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Task",
    required:true
  },
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },
  date:{
    type:Date,
    default:Date.now
  } ,
  progress:{
    type:String,
    required:true
  },
  blockers:{
    type:String
  },
  nextPlan:{
    type:String
  }
  
},{timestamps:true}
)

const dailyReport:Model<dailyReport>=mongoose.models.dailyReport||mongoose.model<dailyReport>("DailyReport",dailyReportSchema)
export default dailyReport;