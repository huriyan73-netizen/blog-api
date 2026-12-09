import express from "express";
import cors from "cors";
import postRoutes from "./routes/postRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Blog REST API is running..." });
});

app.use("/api/posts", postRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;