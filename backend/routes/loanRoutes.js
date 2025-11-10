import express from "express";
import { createLoan, getAllLoans, approveLoan, rejectLoan, markReturned } from "../controllers/loanController.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = express.Router();

router.post("/", createLoan);
router.get("/", getAllLoans);
router.put("/:id/approve", requireAdmin, approveLoan);
router.put("/:id/reject", requireAdmin, rejectLoan);
router.put("/:id/return", requireAdmin, markReturned);

export default router;
