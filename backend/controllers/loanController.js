import LoanRequest from "../models/LoanRequest.js";
import Equipment from "../models/Equipment.js";

export const createLoan = async (req, res) => {
  try {
    const { userId, equipmentId, quantity } = req.body;
    const loan = new LoanRequest({ user: userId, equipment: equipmentId, quantity });
    await loan.save();
    res.status(201).json(loan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllLoans = async (req, res) => {
  try {
    const loans = await LoanRequest.find().populate("user equipment");
    res.json(loans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const approveLoan = async (req, res) => {
  try {
    const loan = await LoanRequest.findById(req.params.id);
    const equipment = await Equipment.findById(loan.equipment);
    if (equipment.availableQty < loan.quantity) {
      return res.status(400).json({ message: "Not enough stock" });
    }
    equipment.availableQty -= loan.quantity;
    await equipment.save();
    loan.status = "approved";
    await loan.save();
    res.json(loan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const rejectLoan = async (req, res) => {
  try {
    const loan = await LoanRequest.findById(req.params.id);
    loan.status = "rejected";
    await loan.save();
    res.json(loan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const markReturned = async (req, res) => {
  try {
    const loan = await LoanRequest.findById(req.params.id);
    const equipment = await Equipment.findById(loan.equipment);
    equipment.availableQty += loan.quantity;
    await equipment.save();
    loan.status = "returned";
    await loan.save();
    res.json(loan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
