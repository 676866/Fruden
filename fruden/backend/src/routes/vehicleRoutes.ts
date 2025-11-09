import express from "express";
import {
  createVehicle,
  getVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
} from "../controllers/vehicleController";
import { protect } from "../middleware/authMiddleware";

const router = express.Router();

// Public route
router.get("/", getVehicles);
router.get("/:id", getVehicleById);

// Protected (admin only - for now just require login)
router.post("/", protect, createVehicle);
router.put("/:id", protect, updateVehicle);
router.delete("/:id", protect, deleteVehicle);

export default router;
