import express from "express";
import CreateUser from "../controller/CreateUserController.js";
import { ChangePassword } from "../controller/ChangePasswordController.js";
import LoginUser from "../controller/LoginController.js";
import AuthMiddle from "../middleware/AuthMiddle.js";

const router = express.Router();

router.post("/register", CreateUser);
router.put("/changepassword", AuthMiddle, ChangePassword);
router.post("/login", LoginUser);

export default router;
