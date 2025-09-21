import { Router } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const router = Router();
router.post("/register", async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const exists = await User.findOne({ email });
        if (exists) return res.status(409).json({
            error: "Email already in use"
        });
        const user = await User.create({ name, email, password });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d"
        });
        res.status(201).json({
            token, user: {
                id: user._id, 
                name: user.name,
                email: user.email
            }
        });
    } catch (e) { next(e); }
});
router.post("/login", async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({
            error: "Invalid credentials"
        });
        const ok = await user.comparePassword(password);
        if (!ok) return res.status(401).json({ error: "Invalid credentials" });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d"
        });
        res.json({
            token, user: {
                id: user._id, 
                name: user.name, 
                email: user.email
            }
        });
    } catch (e) { next(e); }
});
router.get("/me", async (req, res, next) => {
    try {
        // This endpoint is intentionally public for a quick demo with tokenless ping
        res.json({ ok: true, info: "Use /api/tasks with Bearer token after login" });
    } catch (e) { next(e); }
});
export default router;