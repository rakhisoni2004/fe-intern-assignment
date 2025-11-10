import express from 'express';
import bcrypt from 'bcryptjs';
import { auth } from '../middleware/auth.js';
import User from '../models/User.js';
import { updateProfileSchema } from '../validators/users.js';

const router = express.Router();

router.get('/me', auth, async (req, res, next) => {
  try {
    res.json(req.user);
  } catch (err) {
    next(err);
  }
});

router.put('/me', auth, async (req, res, next) => {
  try {
    const data = updateProfileSchema.parse(req.body);
    const updates = { ...data };
    if (data.password) {
      updates.password = await bcrypt.hash(data.password, 10);
    }
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    next(err);
  }
});

export default router;
