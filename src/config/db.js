import mongoose from "mongoose";
import logger from "./logger.js";

const connectToDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    logger.info("Db connection successful");
  } catch (error) {
    logger.error(error);
  }
};

export default connectToDb;
