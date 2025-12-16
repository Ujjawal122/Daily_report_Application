import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITask extends Document {
  title: string;
  description: string;
  assignedById: mongoose.Types.ObjectId;
  assignedToId: mongoose.Types.ObjectId;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
  createdAt: Date;
}

const taskSchema: Schema<ITask> = new Schema(
  {
    title: { type: String, required: true },

    description: { type: String, required: true },

    assignedById: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    assignedToId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    status: {
      type: String,
      enum: ["PENDING", "IN_PROGRESS", "COMPLETED"],
      default: "PENDING",
    },

    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Task: Model<ITask> =
  mongoose.models.Task || mongoose.model<ITask>("Task", taskSchema);

export default Task;
