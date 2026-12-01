
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const supabase = require("./supabase");
const productRoutes = require("./routes/products");
const orderRoutes = require("./routes/orders");

const app = express();

// Allow requests from your Vercel frontend

// Allow requests from your Vercel frontend
app.use(cors({
    origin: [
        "https://freshcart-fullstack-frontend.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));


app.use(express.json());

// Health check
app.get("/api/health", (_req, res) => {
    res.json({
        status: "ok",
        service: "FreshCart API"
    });
});

// API routes
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Error handling
app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({
        error: "Internal server error"
    });
});

// Start server
const port = Number(process.env.PORT) || 5000;

const server = app.listen(port, () => {
    console.log(`FreshCart API running on port ${port}`);
});

process.on("SIGINT", () => {
    server.close(() => process.exit(0));
});
