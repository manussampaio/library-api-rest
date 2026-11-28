import { livrosRouter } from "./routes/livros.route.js";
import { leitoresRouter } from "./routes/leitores.route.js";
import { emprestimosRouter } from "./routes/emprestimos.route.js";
import { editorasRouter } from './routes/editoras.route.js';

import express from "express";

const app = express();

app.use(express.json());

app.use("/", livrosRouter);
app.use("/", leitoresRouter);
app.use("/", emprestimosRouter);
app.use("/", editorasRouter);

export { app };
