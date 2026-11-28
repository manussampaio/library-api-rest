import * as model from "../models/emprestimos.model.js";

const verificarAtraso = async (req, res, next) => {
  const leitor = req.body.leitor;
  const agora = new Date();

  const emprestimos = await model.buscarPorLeitor(leitor)

  if (!emprestimos) {
    res.status(400).json({ message: "ID do leitor inválido" })
    return
  }

  const temAtraso = emprestimos.some(e =>
    e.devolvido === false &&
    new Date(e.dataDevolucao) < agora

  )

  if (temAtraso) {
    return res.status(422).json({
      error: true,
      message: "Leitor possui empréstimos atrasados!",
    })
  };

  next();
}


async function verificarQuantidadeEmprestimos(req, res, next) {
  const leitor = req.body.leitor;

  const emprestimos = await model.buscarPorLeitor(leitor)

  if (!emprestimos) {
    res.status(400).json({ message: "ID do leitor inválido" })
    return
  }

  const todosEmprestimos = emprestimos.filter(e =>
    e.devolvido === false
  )

  if (todosEmprestimos.length >= 3) {
    return res.status(422).json({
      error: true,
      message: "Leitor já possui 3 empréstimos em aberto!",
    })
  };

  next();
}

export { verificarAtraso, verificarQuantidadeEmprestimos }