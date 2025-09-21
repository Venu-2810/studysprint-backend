import { Router } from "express";
import Task from "../models/Task.js";
import auth from "../middleware/auth.js";
const router = Router();
router.use(auth);
// Create
router.post("/", async (req, res, next) => {
    try {
        const { title, status, tags, dueDate, notes } = req.body;
        const task = await Task.create({
            userId: req.user.id, title, status,
            tags, dueDate, notes
        });
        res.status(201).json(task);
    } catch (e) { next(e); }
});
// Read (filter + pagination)
router.get("/", async (req, res, next) => {
    try {
        const { q, status, tag, page = 1, limit = 10 } = req.query; 
        const query = { userId: req.user.id };
        if (status) query.status = status;
        if (tag) query.tags = { $in: [tag] };
        if (q) query.title = { $regex: q, $options: "i" };
        const skip = (Number(page) - 1) * Number(limit);
        const [items, total] = await Promise.all([
            Task.find(query).sort({
                createdAt: -1
            }).skip(skip).limit(Number(limit)),
            Task.countDocuments(query)
        ]);
        res.set("X-Total-Count", String(total));
        res.json(items);
    } catch (e) { next(e); }
});
// Update
router.patch("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const updated = await Task.findOneAndUpdate(
            { _id: id, userId: req.user.id },
            req.body,
            { new: true }
        );
        if (!updated) return res.status(404).json({ error: "Not found" });
        res.json(updated);
    } catch (e) { next(e); }
});
// Delete
router.delete("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const deleted = await Task.findOneAndDelete({
            _id: id, userId:
                req.user.id
        });
        if (!deleted) return res.status(404).json({ error: "Not found" });
        res.status(204).send();
    } catch (e) { next(e); }
});
export default router;