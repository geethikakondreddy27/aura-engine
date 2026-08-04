import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";

import inventoryRoutes from "./routes/inventoryRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";

const app = express();

/* ----------------------------------
   Global Middlewares
----------------------------------- */

app.use(helmet());

app.use(morgan("dev"));

app.use(cors());

app.use(compression());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

/* ----------------------------------
   Health Check Route
----------------------------------- */

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Aura Engine Backend API is running."
    });
});

/* ----------------------------------
   API Routes
----------------------------------- */

app.use("/api/inventory", inventoryRoutes);

app.use("/api/analytics", analyticsRoutes);

/* ----------------------------------
   404 Route Handler
----------------------------------- */

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found."
    });
});

/* ----------------------------------
   Export App
----------------------------------- */

export default app;