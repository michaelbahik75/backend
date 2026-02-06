import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import expenseRoutes from "./routes/expenseRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import dbConnection from "./config/dbConnection.js";

const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());

dbConnection();

app.use("/expenses", expenseRoutes);
app.use("/category", categoryRoutes);

app.get("/", (req, res) => {
  res.send("Server is running fine!");
});

app.listen(8080, () => {
  console.log("Server is running on http://localhost:8080");
});