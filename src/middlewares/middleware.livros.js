import * as livrosModel from "../models/livros.model.js"
import * as emprestimosModel from "../models/emprestimos.model.js"

async function verificarExemplarDisponivel(req, res, next) {
  const { livro } = req.body;

  const livroEncontrado = await livrosModel.buscarPorId(livro);
  if (!livroEncontrado) {
    return res
      .status(404)
      .json({ error: true, message: "Livro não encontrado!" });
  }

  const todos = await emprestimosModel.buscarTodas()

  const emprestimosAbertos = todos.filter(
    (e) => String(e.livro) === String(livro) && !e.devolvido
  ).length;


  if (emprestimosAbertos >= livroEncontrado.exemplares) {
    return res.status(422).json({
      error: true,
      message: "Exemplar indisponível!",
    });
  }

  next();
}

export { verificarExemplarDisponivel };
