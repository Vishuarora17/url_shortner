import express  from "express";
import { createShortUrl,redirecturl,getstats } from "../controller/urlController.js";
import {isAuth } from "../middleware/auth.js";

const router = express.Router();

router.post("/short",isAuth,createShortUrl);
router.get("/stats",isAuth,getstats);
router.get("/:shortid",redirecturl)

export default router;