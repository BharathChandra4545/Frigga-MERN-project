import mongoose from "mongoose";
import Task from "../models/Task.js";
import { validateTask } from "../middleware/validateTask.js";

export async function getTasks(req, res, next) {
  try {
    const filter = {};
    if (req.query.status && ["Pending", "Completed"].includes(req.query.status)) {
      filter.status = req.query.status;
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: tasks });
  } catch (error) { next(error); }
}

export async function createTask(req, res, next) {
  try {
    const errors = validateTask(req.body);
    if (Object.keys(errors).length) {
      return res.status(400).json({ success: false, message: "Please correct the task details", errors });
    }
    const task = await Task.create({
      title: req.body.title.trim(),
      description: req.body.description || ""
    });
    res.status(201).json({ success: true, data: task });
  } catch (error) { next(error); }
}

export async function updateTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }
    const bodyErrors = validateTask(req.body);
    if (bodyErrors.body) {
      return res.status(400).json({
        success: false,
        message: "Please correct the task details",
        errors: { body: bodyErrors.body }
      });
    }
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    const updated = { ...task.toObject(), ...req.body };
    const errors = validateTask(updated);
    if (Object.keys(errors).length) {
      return res.status(400).json({ success: false, message: "Please correct the task details", errors });
    }
    if (req.body.title !== undefined) task.title = req.body.title.trim();
    if (req.body.description !== undefined) task.description = req.body.description;
    if (req.body.status !== undefined) task.status = req.body.status;
    await task.save();
    res.json({ success: true, data: task });
  } catch (error) { next(error); }
}

export async function deleteTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, message: "Task deleted" });
  } catch (error) { next(error); }
}