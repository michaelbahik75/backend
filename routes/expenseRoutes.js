import express from "express";
import {
  getExpense,
  createExpense,
  updateExpense,
  deleteExpense
} from "../controllers/expenseController.js";

const router = express.Router();

router.get("/getExpense", getExpense);
router.post("/createExpense", createExpense);
router.put("/update/:id", updateExpense);
router.delete("/delete/:id", deleteExpense);

export default router;