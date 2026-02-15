// src/controllers/record.controller.js
import Record from "../models/Record.model.js";
import redisClient from "../config/redis.js";

export const insertLargeData = async (req, res) => {
    const size = Number(req.body.size) || 10000;
    const data = [];

    for (let i = 0; i < size; i++) {
        data.push({
            name: `User ${i}`,
            email: `user${i}@test.com`,
            index: i,
        });
    }

    await Record.insertMany(data);

    // ❌ Invalidate cache
    await redisClient.del("records:all");

    res.json({ message: `${size} records inserted` });
};


export const getLargeData = async (req, res) => {
    const cacheKey = "records:all";

    console.time("Response Time");

    // 1️⃣ Check Redis
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
        console.timeEnd("Response Time");
        console.log("⚡ Cache Hit");
        return res.json(JSON.parse(cachedData));
    }

    // 2️⃣ Fetch from MongoDB
    console.log("🐢 Cache Miss");
    const records = await Record.find();

    // 3️⃣ Save to Redis (TTL 60s)
    await redisClient.setEx(cacheKey, 60, JSON.stringify(records));

    console.timeEnd("Response Time");
    res.json(records);
};
