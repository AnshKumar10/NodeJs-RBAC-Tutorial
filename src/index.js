import express from "express";
import { config } from "dotenv";

const app = express();

config();

app.use(express.json());

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log("App is listening at ", PORT);
});
