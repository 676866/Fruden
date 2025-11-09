import { Request, Response } from "express";
import prisma from "../config/database";

// ✅ Create Booking
export const createBooking = async (req: any, res: Response) => {
  try {
    const { vehicleId, pickup, destination, loadWeight, bookingDate, distanceKm } = req.body;
    const userId = req.user.id;

    // Check if vehicle exists
    const vehicle = await prisma.vehicle.findUnique({ where: { id: vehicleId } });
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    // Cost calculation
    const costPerKm = 50;
    const costPerKg = 5;
    const cost = costPerKm * distanceKm;
    const totalCost = cost + loadWeight * costPerKg;

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        userId,
        vehicleId,
        pickup,
        destination,
        distanceKm,
        loadWeight,
        cost,
        totalCost,
        bookingDate: new Date(bookingDate),
        status: "pending",
      },
      include: { vehicle: true },
    });

    res.status(201).json({ message: "Booking created successfully", booking });
  } catch (err: any) {
    console.error("❌ Booking creation error:", err);
    res.status(500).json({ message: "Error creating booking", error: err.message });
  }
};

// ✅ Get Bookings for Logged-in User
export const getBookings = async (req: any, res: Response) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: { userId: req.user.id },
      include: { vehicle: true },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(bookings);
  } catch (err: any) {
    console.error("❌ Error fetching bookings:", err);
    res.status(500).json({ message: "Error fetching bookings", error: err.message });
  }
};

// ✅ Update Booking Status
export const updateBookingStatus = async (req: any, res: Response) => {
  try {
    const bookingId = Number(req.params.bookingId);
    const { status } = req.body;

    const existing = await prisma.booking.findUnique({ where: { id: bookingId } });
    if (!existing) {
      return res.status(404).json({ message: `No booking found with ID ${bookingId}` });
    }

    const booking = await prisma.booking.update({
      where: { id: bookingId },
      data: { status },
    });

    res.json({ message: "Booking status updated successfully", booking });
  } catch (err: any) {
    console.error("❌ Booking update error:", err);
    res.status(500).json({ message: "Error updating booking", error: err.message });
  }
};

// ✅ Assign Driver to Booking
export const assignDriver = async (req: any, res: Response) => {
  try {
    const bookingId = Number(req.params.bookingId);
    const { driverId } = req.body;

    const existingBooking = await prisma.booking.findUnique({ where: { id: bookingId } });
    if (!existingBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const updatedBooking = await prisma.booking.update({
      where: { id: bookingId },
      data: { driverId },
      include: { vehicle: true, user: true },
    });

    res.json({ message: "Driver assigned successfully", booking: updatedBooking });
  } catch (err: any) {
    console.error("❌ Assign driver error:", err);
    res.status(500).json({ message: "Error assigning driver", error: err.message });
  }
};

// ✅ Get Bookings for Driver
export const getDriverBookings = async (req: any, res: Response) => {
  try {
    const driverId = req.user.id;
    const bookings = await prisma.booking.findMany({
      where: { driverId },
      include: { vehicle: true, user: true },
      orderBy: { bookingDate: "asc" },
    });

    res.json(bookings);
  } catch (err: any) {
    console.error("❌ Driver bookings fetch error:", err);
    res.status(500).json({ message: "Error fetching driver bookings", error: err.message });
  }
};
