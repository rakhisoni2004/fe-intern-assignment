import express from 'express';
import { auth } from '../middleware/auth.js';
import Task from '../models/Task.js';
import { createTaskSchema, updateTaskSchema } from '../validators/tasks.js';

const router = express.Router();

// Create
router.post('/', auth, async (req, res, next) => {
  try {
    const data = createTaskSchema.parse(req.body);
    const task = await Task.create({ ...data, owner: req.user._id });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

// List with search & filter & pagination
router.get('/', auth, async (req, res, next) => {
  try {
    const { q, status, priority, page = 1, limit = 10 } = req.query;
    const filter = { owner: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (q) filter.title = { $regex: q, $options: 'i' };

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Task.countDocuments(filter),
    ]);
    res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    next(err);
  }
});

// Read single
router.get('/:id', auth, async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// Update
router.put('/:id', auth, async (req, res, next) => {
  try {
    const data = updateTaskSchema.parse(req.body);
    const task = await Task.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, data, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// Delete
router.delete('/:id', auth, async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
