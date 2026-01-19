import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDailyReport extends Document {
  organizationId: mongoose.Types.ObjectId;
  teamId?: mongoose.Types.ObjectId;

  taskId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;

  date: Date;
  progress: string;
  blockers?: string;
  nextPlan?: string;

  status: "SUBMITTED" | "APPROVED" | "REJECTED";

  createdAt: Date;
  updatedAt: Date;
}

const dailyReportSchema: Schema<IDailyReport> = new Schema(
  {
 
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true
    },

    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      index: true
    },

    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    date: {
      type: Date,
      default: Date.now,
      index: true
    },

    progress: {
      type: String,
      required: true
    },

    blockers: {
      type: String
    },

    nextPlan: {
      type: String
    },

    status: {
      type: String,
      enum: ["SUBMITTED", "APPROVED", "REJECTED"],
      default: "SUBMITTED"
    }
  },
  { timestamps: true }
);


dailyReportSchema.index(
  { taskId: 1, userId: 1, date: 1 },
  { unique: true }
);

const DailyReport: Model<IDailyReport> =
  mongoose.models.DailyReport ||
  mongoose.model<IDailyReport>("DailyReport", dailyReportSchema);

export default DailyReport;
