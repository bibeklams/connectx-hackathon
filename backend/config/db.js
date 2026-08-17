import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongodb is connected");
  } catch (error) {
    console.log("failed to connected to mongoDb", error.message);
  }
};

export default connectDb;
