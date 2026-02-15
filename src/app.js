// src/app.js
import express from "express";
import recordRoutes from "./routes/record.routes.js";

const app = express();
app.use(express.json());
app.use("/records", recordRoutes);

export default app;
