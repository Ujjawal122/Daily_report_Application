import mongoose, { Schema, Document, Model } from "mongoose";

export interface Task extends Document {
  title: string;
  description: string;

  organizationId: mongoose.Types.ObjectId;
  teamId?: mongoose.Types.ObjectId;

  assignedById: mongoose.Types.ObjectId;
  assignedToId: mongoose.Types.ObjectId;

  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
  dueDate?: Date;

  createdAt: Date;
  updatedAt: Date;
}

const taskSchema: Schema<Task> = new Schema(
  {
    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },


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

    assignedById: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    assignedToId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: ["PENDING", "IN_PROGRESS", "COMPLETED"],
      default: "PENDING"
    },

    dueDate: {
      type: Date
    }
  },
  { timestamps: true }
);

taskSchema.index({ title: 1, organizationId: 1 });

const Task: Model<Task> =
  mongoose.models.Task || mongoose.model<Task>("Task", taskSchema);

export default Task;
