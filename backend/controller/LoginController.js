import User from "../module/UserSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import AsyncHandler from "../util/AsyncHandler.js";

const LoginUser = AsyncHandler(async (req, res) => {
  const { Email, Password } = req.body;

  if (!Email || !Password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const user = await User.findOne({ email: Email });
  const isMatch = await bcrypt.compare(Password, user.password);
  if (!user || !isMatch) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  return res.status(200).json({
    message: "Login successful",
    token,
    user: { id: user._id, username: user.username, email: user.email },
  });
});

export default LoginUser;
