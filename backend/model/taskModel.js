import mongoose from "mongoose";

const taskSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        taskCode: {
            type: Number,
            required: true,
        },
        taskDesc: {
            type: String,
            required: false,
        }
    },
    {
        timestamp: true,
    }
);
const Task = mongoose.model("Task",taskSchema);
export default Task;