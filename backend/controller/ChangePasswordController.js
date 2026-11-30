import User from "../module/UserSchema.js";
import bcrypt from "bcrypt";
import AsyncHanlder from "../util/AsyncHandler.js";

export const ChangePassword = AsyncHanlder(async (req, res) => {
  const { OldPassword, NewPassword } = req.body;

  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(400).json({ message: "Current Password Incorrect !" });
  }

  const isMatch = await bcrypt.compare(OldPassword, user.password);

  if (!isMatch) {
    return res.status(400).json("Current Password Incorrect !");
  }

  const HashedPassword = await bcrypt.hash(NewPassword, 10);
  const ischangepass = await User.findByIdAndUpdate(req.user.id, {
    password: HashedPassword,
  });
  return res.status(200).json({ message: "Password changed successfully" });
});
