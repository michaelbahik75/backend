import express from "express"
import { getAllCategory } from "../controllers/categoryController.js";

const router = express().router;

router.get("/get",getAllCategory)

export default router