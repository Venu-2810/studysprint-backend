import mongoose from "mongoose";
const TaskSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, ref: "User", required:true},
    title: { type: String, required: true, trim: true },
    status: {type: String, enum: ["todo", "doing", "done"], default: "todo"},
    tags: [{ type: String }],
    dueDate: { type: Date },
    notes: { type: String, default: "" }
}, { timestamps: true });
export default mongoose.model("Task", TaskSchema);