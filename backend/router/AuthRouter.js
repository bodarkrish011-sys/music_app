import express from "express";
import CreateUser from "../controller/CreateUserController.js";
import { ChangePassword } from "../controller/ChangePasswordController.js";

const router = express.Router();

router.post("/register", CreateUser);
router.post("/changepassword", ChangePassword);

export default router;
