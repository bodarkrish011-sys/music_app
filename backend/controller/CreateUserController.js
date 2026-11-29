import User from "../module/UserSchema.js";
import AsyncHandler from "../util/AsyncHandler.js";

const CreateUser = AsyncHandler(async (req, res) => {
  const { username, email, dob, gender, password } = req.body;

  if (!username || !email || !dob || !gender || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const existingUser = await User.findOne({ email: email });
  if (existingUser) {
    return res.status(409).json("User Exits Already..");
  }

  const user = await User.create({ username, email, dob, gender, password });

  res.status(201).json({
    message: "User Create SuccesFully..",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      dob: user.dob,
      gender: user.gender,
    },
  });
});

export default CreateUser;
