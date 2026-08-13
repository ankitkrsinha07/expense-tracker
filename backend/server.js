import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js"
import expenseRoutes from "./routes/expenseRoutes.js"
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);


await mongoose.connect(process.env.MONGO_URI)
console.log("MongoDB connected")

app.get("/",(req, res)=>{
  res.json({ message: "Expense Tracker API running"})
})

app.use("/auth", authRoutes)
app.use("/expenses", expenseRoutes)

app.use((req, res, next) => {
  res.status(404).json({ error: "Sorry, we couldn't find the page" });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});