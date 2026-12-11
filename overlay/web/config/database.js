import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // Connect to MongoDB 
    // Remove the fallback to localhost if MONGO_URI is set in the environment variables
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/shopify-app", {
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });
    console.log(`MongoDB connected`);
  } catch (error) {
    console.error(`Database Initialization Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};
