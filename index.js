import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import bodyParser from "body-parser";
import chalk from "chalk";
import { config, currentIPAddress, currentTime } from "./util/envHelper/envHelper.js";
import { connectDB } from "./db.js";

import stateRoute from "./route/stateRoute/StateRoute.js"
import districtRoute from "./route/districRoute/DistricRoute.js"
import tahsilRoute from "./route/tahsilRoute/tahsilRoute.js"
import villageRoute from "./route/villageRoute/villageRoute.js"


dotenv.config();

const app = express();
connectDB()
// Middleware setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(
    cors({
        origin: "*",
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE"],
    })
);
app.use(morgan("dev"));
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(
    rateLimit({
        windowMs: 10 * 60 * 1000, // 10 minutes
        max: 100,
    })
);



app.use("/api/v1/state", stateRoute);
app.use("/api/v1/district", districtRoute);
app.use("/api/v1/tahsil", tahsilRoute);
app.use("/api/v1/village", villageRoute);

// Default route
app.get("/", (req, res) => {
    res.status(200).json({
        status: true,
        message: "Welcome to the Village List API 🚀",
    });
});





// Start server
app.listen(config.get("PORT"), () => {
    console.log(
        `Server running at ${chalk.bold.red(currentIPAddress())}:${chalk.bold.red(config.get("PORT"))} ${chalk.bold.red(currentTime)}`);
});
