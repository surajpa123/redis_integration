// src/routes/record.routes.js
import express from "express";
import {
    insertLargeData,
    getLargeData,
} from "../controller/records.controller.js";

const router = express.Router();

router.post("/insert", insertLargeData);
router.get("/", getLargeData);

export default router;
