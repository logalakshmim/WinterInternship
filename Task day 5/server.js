// import express from "express";
// import helmet from "helmet";
// import mongoose from "mongoose";
// import dotenv from "dotenv";

// import collegeRoutes from "./routes/collegeRoutes.js";
// import logger from "./middleware/logger.js";
// import checkRole from "./middleware/checkRole.js";

// dotenv.config();

// const app = express();
// app.use(helmet());

// // Middleware
// app.use(express.json());

// // Logger Middleware
// app.use(logger);

// // College Routes
// app.use("/college", collegeRoutes);

// // Admin Route
// app.post("/admin", checkRole, (req, res) => {
//     res.status(200).json({
//         message: "Welcome Admin! Access Granted."
//     });
// });

// // Home Route
// app.get("/", (req, res) => {
//     res.send("Server is running successfully");
// });

// // MongoDB Connection
// const PORT = Number(process.env.PORT) || 5000;

// try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("MongoDB Connected Successfully");

//     app.listen(PORT, () => {
//         console.log(`Server running on port ${PORT}`);
//     });
// } catch (error) {
//     console.log("MongoDB Connection Error:", error);
//     process.exitCode = 1;
// // }
// import express from "express";
// import "./cookie-demo.js";

// const app = express();
// app.listen(5000, () => {
//     console.log("Server running on port 5000");
// });
import express from "express";
import aiRoutes from "./routes/temp.js";
import aiLimiter from "./middleware/aiLimiter.js";
const app = express();
app.use(express.json());
app.use("/api/ai",aiLimiter, aiRoutes);
const PORT=process.env.PORT||5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

