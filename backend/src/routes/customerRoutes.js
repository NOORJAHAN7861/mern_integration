import express from "express";
import Customer from "../models/Customer.js";
import { requireAuth } from "../middleware/auth.js";
import { customerValidator } from "../validation/customerValidation.js";
import { validationResult } from "express-validator";

const router = express.Router();

// All routes require auth
router.use(requireAuth);

// Create
router.post("/", customerValidator, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const payload = { ...req.body , owner: req.user._id };
  const customer = await Customer.create(payload);
  res.status(201).json(customer);
});

// Read list (owned)
router.get("/", async (req, res) => {
  const customers = await Customer.find({ owner: req.user._id }).sort({ createdAt: -1 });
  res.json(customers);
});

// Read by id
router.get("/:id", async (req, res) => {
  const c = await Customer.findOne({ _id: req.params.id, owner: req.user._id });
  if (!c) return res.status(404).json({ message: "Customer not found" });
  res.json(c);
});

// Update
router.put("/:id", customerValidator, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const updated = await Customer.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    req.body,
    { new: true }
  );
  if (!updated) return res.status(404).json({ message: "Customer not found" });
  res.json(updated);
});

// Delete
router.delete("/:id", async (req, res) => {
  const deleted = await Customer.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!deleted) return res.status(404).json({ message: "Customer not found" });
  res.json({ message: "Deleted successfully" });
});

export default router;