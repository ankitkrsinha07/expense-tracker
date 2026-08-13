import express from "express";
import { Expense } from "../models/expense.js";
import protect from "../middleware/protect.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    const expenses = await Expense.find({
      userId: req.user.userId,
    });

    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching expenses",
      error: error.message,
    });
  }
});

router.post("/", protect, async (req, res) => {
  try {
    const newExpense = new Expense({
      ...req.body,
      userId: req.user.userId,
    });

    const savedExpense = await newExpense.save();

    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedExpense = await Expense.findOneAndDelete({
      _id: id,
      userId: req.user.userId,
    });

    if (!deletedExpense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    res.status(200).json({
      message: "Expense deleted successfully",
      deletedExpense,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

router.get("/stats", protect, async (req, res) => {
  try {
    const expenses = await Expense.find({
      userId: req.user.userId,
    });

    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    const byCategory = expenses.reduce((counts, exp) =>{
      counts[exp.category] = (counts[exp.category] || 0)+ exp.amount
      return counts
    },{})

    res.status(200).json({
      total,
      byCategory,
      count: expenses.length
    })
  } catch (error) {
    res.status(500).json({ error: error.message})
  }
});

export default router;
