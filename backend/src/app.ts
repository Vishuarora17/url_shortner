import express from "express";
import mongoose from "mongoose" ;
import dotenv from "dotenv";
import cors from "cors";
import urlRoutes from "./routes/urlRoutes.js";
import session from "express-session";
import authRoutes from "./routes/authRoutes.js";
dotenv.config();
const app = express();

const corsOptions = {
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));
app.use(session({
    secret:"super-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie:{
        secure:false,
         httpOnly: true,
      sameSite: "lax"
    }
}))
app.use(express.json());
app.use("/api/url", urlRoutes);
app.use("/api/auth", authRoutes);

mongoose.connect(process.env.MONGO_URI as string)
.then(()=>{
    console.log("connected to mongodb")
}
).catch(err => {console.log(err)});

export default app;



