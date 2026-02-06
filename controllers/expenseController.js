import Expense from "../model/expense.js";

export const getExpense = async (req, res) => {
  try {
    const expense = await Expense.find();
    res.json(expense);
  } catch (error) {
    res.json({ error: error.message });
  }
};

export const createExpense = async (req, res) => {
  try {
    const createdExpense = await Expense.create(req.body);
    res.json(createdExpense);
  } catch (error) {
    res.json({ error: error.message });
  }
};

export const updateExpense = async (req, res) => {
  try {
    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    res.json(updatedExpense);
  } catch (error) {
    res.json({ error: error.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.send("Expense deleted successfully");
  } catch (error) {
    res.json({ error: error.message });
  }
};