
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const supabase = require("./supabase");
const productRoutes = require("./routes/products");
const orderRoutes = require("./routes/orders");

const app = express();

// Allow the production frontend and this project's Vercel previews
const allowedOrigins = [
    "https://freshcart-fullstack-frontend.vercel.app"
];

const corsOptions = {
    origin: function (origin, callback) {
        // Allow requests without an Origin header
        if (!origin) {
            return callback(null, true);
        }

        // Allow the main production website
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        // Allow preview deployments belonging to this Vercel project
        const isVercelPreview =
            /^https:\/\/freshcart-fullstack-frontend-[a-z0-9-]+\.vercel\.app$/.test(origin);

        if (isVercelPreview) {
            return callback(null, true);
        }

        console.log("CORS blocked origin:", origin);
        return callback(new Error("Origin not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204
};

// CORS must be registered before API routes
app.use(cors(corsOptions));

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
    console.error("Server error:", err.message);

    res.status(500).json({
        error: "Internal server error"
    });
});

// Start server
const port = Number(process.env.PORT) || 5000;

const server = app.listen(port, "0.0.0.0", () => {
    console.log(`FreshCart API running on port ${port}`);
});

// Graceful shutdown
function shutdown() {
    console.log("Shutting down FreshCart API...");
    server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
