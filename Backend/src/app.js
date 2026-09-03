const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const cors = require("cors");

app.set("trust proxy", 1);

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: [
        "http://localhost:5173",
        // "https://price-owl-olive.vercel.app" // apna actual Vercel URL
    ],
    credentials: true
}));

const farmerRoutes = require("./routes/farmer.routes");
app.use("/api/farmer", farmerRoutes);

const adminRoutes = require("./routes/admin.routes");
app.use("/api/admin", adminRoutes);

const operatorRoutes = require("./routes/operator.routes");
app.use("/api/operator", operatorRoutes);

const notificationRoutes = require("./routes/notification.routes");
app.use("/api/notifications", notificationRoutes);

module.exports= app;