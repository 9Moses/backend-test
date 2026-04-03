import {Router} from "express";
import { createuser, deleteUser, getUserRole, updateUser } from "../controllers/user.Controller";

const router = Router();

router.get("/users", getUserRole);
router.post("/users", createuser);
router.patch("/users/:userId", updateUser);
router.delete("/users/:userId", deleteUser);


export default router;