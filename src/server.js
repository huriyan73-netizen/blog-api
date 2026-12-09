import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import postRoutes from "./routes/postRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware & Routes
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Blog API is running..." });
});

app.use("/api/posts", postRoutes);

// Database & Server Start
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running in development mode on http://localhost:${PORT}`);
  });
});