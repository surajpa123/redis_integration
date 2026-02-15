// src/server.js
import app from "./app.js";
import { connectDB } from "./config/db.js";
import "./config/redis.js";
console.log(process.env.MONGO_URI)
connectDB();

app.listen(5000, () => {
    console.log("🚀 Server running on port 5000");
});
