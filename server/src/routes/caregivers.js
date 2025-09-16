import { Router } from "express";
import { z } from "zod";
import CaregiverProfile from "../models/CaregiverProfile.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Upsert caregiver profile
router.post("/profile", requireAuth, async (req, res) => {
  try {
    const payload = req.body;
    payload.skills = (payload.skills || []).map(s => s.trim()).filter(Boolean);
    payload.services = (payload.services || []).map(s => s.trim()).filter(Boolean);

    const existing = await CaregiverProfile.findOne({ user: req.user.id });
    if (existing) {
      await CaregiverProfile.updateOne({ user: req.user.id }, payload);
    } else {
      payload.user = req.user.id;
      await CaregiverProfile.create(payload);
    }
    const doc = await CaregiverProfile.findOne({ user: req.user.id });
    res.json(doc);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

router.get("/profile/me", requireAuth, async (req, res) => {
  const doc = await CaregiverProfile.findOne({ user: req.user.id });
  res.json(doc || null);
});

// Public search with filters
router.get("/", async (req, res) => {
  const { q, city, skill, minRate, maxRate, sort } = req.query;
  const filter = {};
  if (q) {
    filter.$or = [
      { title: new RegExp(q, "i") },
      { bio: new RegExp(q, "i") },
      { skills: { $regex: q, $options: "i" } }
    ];
  }
  if (city) filter.city = new RegExp("^" + city + "$", "i");
  if (skill) filter.skills = { $regex: skill, $options: "i" };
  if (minRate || maxRate) {
    filter.hourlyRate = {};
    if (minRate) filter.hourlyRate.$gte = Number(minRate);
    if (maxRate) filter.hourlyRate.$lte = Number(maxRate);
  }
  const sortMap = {
    relevance: { ratingAvg: -1, ratingCount: -1 },
    rateAsc: { hourlyRate: 1 },
    rateDesc: { hourlyRate: -1 },
    recent: { updatedAt: -1 }
  };
  const sortOption = sortMap[sort] || sortMap.relevance;
  const items = await CaregiverProfile.find(filter).populate("user", "name role").sort(sortOption).limit(100);
  res.json(items);
});

export default router;

// Get my profile
router.get("/profile/me", requireAuth, async (req, res) => {
  const profile = await CaregiverProfile.findOne({ user: req.user.id }).populate("user", "name");
  res.json(profile || {});
});

// Update my profile
router.put("/profile", requireAuth, async (req, res) => {
  const payload = req.body;
  payload.skills = (payload.skills || []).map(s=>s.trim()).filter(Boolean);
  payload.services = (payload.services || []).map(s=>s.trim()).filter(Boolean);
  const updated = await CaregiverProfile.findOneAndUpdate(
    { user: req.user.id },
    { ...payload, user: req.user.id },
    { new: true, upsert: true }
  );
  res.json(updated);
});
