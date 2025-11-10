import express from "express";
import { getAllEquipment, addEquipment, updateEquipment, deleteEquipment } from "../controllers/equipmentController.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = express.Router();

router.get("/", getAllEquipment);
router.post("/", requireAdmin, addEquipment);
router.put("/:id", requireAdmin, updateEquipment);
router.delete("/:id", requireAdmin, deleteEquipment);

export default router;
