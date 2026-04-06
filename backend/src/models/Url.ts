import mongoose from "mongoose";
import { timeStamp } from "node:console";

interface IUrl {
    originalUrl: string;
    shortUrl: string;
    userId: mongoose.Types.ObjectId;
}

const urlSchema = new mongoose.Schema<IUrl>({
    originalUrl: { type: String, required: true },
    shortUrl: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });
export default mongoose.model("Url", urlSchema);