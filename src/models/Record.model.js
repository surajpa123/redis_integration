// src/models/Record.model.js
import mongoose from "mongoose";

const recordSchema = new mongoose.Schema({
    name: String,
    email: String,
    index: Number,
});

export default mongoose.model("Record", recordSchema);
