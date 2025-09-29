import express from "express";
import { config } from "dotenv";
import morgan from "morgan";
import logger from "./config/logger.js";
import connectToDb from "./config/db.js";
import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/users.route.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

config();

app.use(express.json());

const morganFormat = ":method :url :status :response-time ms";

app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);

connectToDb();

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  logger.info(`App is listening at ${PORT}`);
});
