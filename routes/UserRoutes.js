import { Router } from "express";
import { createUser, deleteUser, getAllUsers, getUserById, updateUser } from "../Controller/UserController.js";

const router = Router();

/* CREATE */
router.post("/", createUser);

/* READ */
router.get("/", getAllUsers);       // GET ALL
router.get("/:id", getUserById);    // GET BY ID

/* UPDATE */
router.put("/:id", updateUser);

/* DELETE */
router.delete("/:id", deleteUser);

export default router;
