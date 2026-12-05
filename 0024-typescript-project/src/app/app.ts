import express from "express";
import morgan from "morgan";
import notesRouter from "../routes/note.routes.js";
const app = express();

app.use(express.json());
app.use(morgan("dev"));
// app.get("/", (req, res) => {
//   res.send("Hello, World!");
// });

app.use("/api/notes", notesRouter);
export default app;
