import express from "express";
import helmet from "helmet";
import studentRouter from "./routes/studentRoutes.js";

const app = express();
app.use(helmet());

app.use(express.json());

app.use("/students", studentRouter);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});