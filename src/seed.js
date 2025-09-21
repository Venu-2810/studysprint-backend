import dotenv from "dotenv";
import connectDB from "./db.js";
import User from "./models/User.js";
import Task from "./models/Task.js";
dotenv.config();
async function run() {
    await connectDB();
    await User.deleteMany({});
    await Task.deleteMany({});
    const user = await User.create({
        name: "Demo Student", 
        email: "demo@studysprint.dev", 
        password: "123456"
    });
    const seedTasks = [
        { title: "Read Chapter 3", status: "todo", tags: ["math"], notes: "30 mins", userId: user._id },
        {
            title: "Quiz practice", status: "doing", tags: ["react"], userId: user._id
        },
        {
            title: "Project outline", status: "done", tags: ["final"], userId: user._id
        }
    ];
    await Task.insertMany(seedTasks);
    console.log("✅ Seeded user demo@studysprint.dev / 123456 and 3 tasks");
    process.exit(0);
}
run();