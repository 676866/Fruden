import { Request, Response } from "express";
import prisma from "../config/database";

// ========================
// Add New Vehicle (Admin)
// ========================
export const createVehicle = async (req: Request, res: Response) => {
  try {
    const { name, type, capacity, pricePerKm } = req.body;

    if (!name || !type || !capacity || !pricePerKm) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const vehicle = await prisma.vehicle.create({
      data: {
        name,
        type,
        capacity: parseFloat(capacity),
        pricePerKm: parseFloat(pricePerKm),
      },
    });

    res.status(201).json({ message: "Vehicle created successfully", vehicle });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating vehicle" });
  }
};

// ========================
// Get All Vehicles
// ========================
export const getVehicles = async (req: Request, res: Response) => {
  try {
    const vehicles = await prisma.vehicle.findMany();
    res.status(200).json(vehicles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching vehicles" });
  }
};

// ========================
// Get Single Vehicle
// ========================
export const getVehicleById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const vehicle = await prisma.vehicle.findUnique({
      where: { id: parseInt(id) },
    });

    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    res.status(200).json(vehicle);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching vehicle" });
  }
};

// ========================
// Update Vehicle (Admin)
// ========================
export const updateVehicle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, type, capacity, pricePerKm, status } = req.body;

    const vehicle = await prisma.vehicle.update({
      where: { id: parseInt(id) },
      data: {
        name,
        type,
        capacity: capacity ? parseFloat(capacity) : undefined,
        pricePerKm: pricePerKm ? parseFloat(pricePerKm) : undefined,
        status,
      },
    });

    res.status(200).json({ message: "Vehicle updated", vehicle });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating vehicle" });
  }
};

// ========================
// Delete Vehicle (Admin)
// ========================
export const deleteVehicle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.vehicle.delete({
      where: { id: parseInt(id) },
    });

    res.status(200).json({ message: "Vehicle deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting vehicle" });
  }
};
