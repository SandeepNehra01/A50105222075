import { Router } from "express";
import { auth } from "../middleware/auth.js";
import {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem
} from "../controllers/item.controller.js";

const router = Router();

router.get("/", getItems);
router.post("/", auth, createItem);
router.get("/:id", getItem);
router.patch("/:id", auth, updateItem);
router.delete("/:id", auth, deleteItem);

export default router;
