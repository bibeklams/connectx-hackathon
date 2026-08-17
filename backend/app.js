import express from "express";
import cors from "cors";
import errorMiddleware from "./middleware/errorMiddleware.js";
import mainRoutes from "./routes/mainRotes.js";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api", mainRoutes);
app.use(errorMiddleware);
export default app;
