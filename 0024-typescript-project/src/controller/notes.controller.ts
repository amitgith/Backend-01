import type { Request, Response, NextFunction } from "express";
import type { Note } from "../types/note.type.js";

export async function createNoteController(
  req: Request<{}, {}, Note>,
  res: Response,
) {
    const {title,content} = req.body
    
}
