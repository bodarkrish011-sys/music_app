import express from "express";
import AuthController from "../controller/CreateUserController";

const router = express.Router();

router.post("/auth/regi", AuthController);

export default router;
