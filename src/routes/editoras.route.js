import { Router } from "express";
import {
    buscarEditoras,
    buscarEditoraPorID,
    adicionarEditora,
    atualizarEditora,
    deletarEditora,
} from "../controllers/editoras.controller.js";

const editorasRouter = Router();

editorasRouter.get("/editoras", buscarEditoras);
editorasRouter.get("/editoras/:id", buscarEditoraPorID);
editorasRouter.post("/editoras", adicionarEditora);
editorasRouter.put("/editoras/:id", atualizarEditora);
editorasRouter.delete("/editoras/:id", deletarEditora);

export { editorasRouter };
