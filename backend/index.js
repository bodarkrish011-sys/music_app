import "dotenv/config";
import express from "express";
import ContectDB from "./config/db.js";
import AuthController from "./controller/CreateUserController.js";

const app = express();
app.use(express.json());

const port = process.env.PORT || 5000;
ContectDB();

app.get("/", (req, res) => {
  res.send("Hello World..");
});

app.use("/auth/regi", AuthController);

app.listen(5000);
