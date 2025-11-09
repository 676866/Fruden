import express from "express";
import { createBooking, getBookings } from "../controllers/bookingController";
import { protect } from "../middleware/authMiddleware";
import { updateBookingStatus, assignDriver, getDriverBookings } from "../controllers/bookingController";

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/", protect, getBookings);
router.patch("/:bookingId/status", protect, updateBookingStatus);
router.patch("/:bookingId/assign-driver", protect, assignDriver);
router.get("/driver", protect, getDriverBookings);

export default router;
