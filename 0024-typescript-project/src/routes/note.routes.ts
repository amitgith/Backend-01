import { Router } from "express";
import { createNoteController } from "../controller/notes.controller.js";

const router = Router();
// req.body: {title: string, content: string}
router.post("/",createNoteController);
export default router;
