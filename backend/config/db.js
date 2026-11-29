import mongoose from "mongoose";

const ContectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Contected..");
  } catch (error) {
    console.error("MongoDB Contection Failded..", error.message);
    process.exit(1);
  }
};

export default ContectDB;
