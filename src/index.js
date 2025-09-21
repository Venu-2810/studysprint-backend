import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./db.js";
import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/tasks.js";
import error from "./middleware/error.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(cors({ origin: ["http://localhost:5173"], credentials: true }));

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use(error);
const PORT = process.env.PORT || 4000;
connectDB()
    .then(() => app.listen(PORT, () => console.log(`🚀 API on
http://localhost:${PORT}`)))
    .catch(err => { console.error(err); process.exit(1); });