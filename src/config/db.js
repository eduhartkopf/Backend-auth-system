import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("Intentando conectar a Mongo...");
    console.log("URI:", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log("MongoDB Atlas conectado");
  } catch (error) {
    console.error("❌ Error MongoDB:", error.message);
  }
};

export default connectDB;
