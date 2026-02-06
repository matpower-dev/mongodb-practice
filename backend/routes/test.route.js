import express from "express";
import {
  getTestData,
  addTestData
} from "../controllers/test.controller.js";

const router = express.Router();

router.get("/:TestId", addTestData)
router.get("/", getTestData)

export default router;