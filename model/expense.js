import mongoose, { Schema } from "mongoose";

const expenseSchema = new Schema(
  {
    
    amount: {
      type: Number,
      required: true,
    },
    
    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },
    
    date: {
      type: Date,
      required: true,
    },
  },
);

const Expense = mongoose.model("Expense", expenseSchema);
export default Expense;