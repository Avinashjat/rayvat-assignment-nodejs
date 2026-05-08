import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController.js";

const router = express.Router();

router.post("/", authMiddleware, adminMiddleware, createEvent);

router.get("/", getEvents);

router.put("/:id", authMiddleware, adminMiddleware, updateEvent);

router.delete("/:id", authMiddleware, adminMiddleware, deleteEvent);

export default router;
