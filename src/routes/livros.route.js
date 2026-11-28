import { Router } from "express";
import {
  buscarLivros,
  buscarLivroPorID,
  adicionarLivro,
  atualizarLivro,
  deletarLivro,
} from "../controllers/livros.controller.js";
const livrosRouter = Router();

livrosRouter.get("/livros", buscarLivros);
livrosRouter.get("/livros/:id", buscarLivroPorID);
livrosRouter.post("/livros", adicionarLivro);
livrosRouter.put("/livros/:id", atualizarLivro);
livrosRouter.delete("/livros/:id", deletarLivro);

export { livrosRouter };
