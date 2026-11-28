//src/services/emprestimos.service.js
import * as model from "../models/emprestimos.model.js";
import { ObjectId } from "mongodb";

export class ErroDeValidacao extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = "ErroDeValidacao";
  }
}

// O MongoDB guarda o identificador em `_id` (ObjectId). A API expõe `id` como texto, e é isso que este formato devolve.
function paraFormatoDaApi(documento) {
  return {
    id: documento._id.toHexString(),
    dataEmprestimo: documento.dataEmprestimo,
    dataDevolucao: documento.dataDevolucao,
    livro: documento.livro,
    leitor: documento.leitor,
    devolvido: documento.devolvido
  };
}

export async function listar() {
  const emprestimos = await model.buscarTodas();
  return emprestimos.map(paraFormatoDaApi);
}

export async function listarPorID(id) {
  const emprestimo = await model.buscarPorId(id)

  if (!emprestimo) {
    throw new ErroDeValidacao("Empréstimo não encontrado!");
  }

  return paraFormatoDaApi(emprestimo);
}

export async function listarEmprestimosPorLeitor(id) {
  const emprestimos = await model.buscarPorLeitor(id);
  return emprestimos.map(paraFormatoDaApi);
}

export async function adicionar(emprestimo) {
  const novoEmprestimo = {
    ...emprestimo,
    leitor: new ObjectId(emprestimo.leitor),
    livro: new ObjectId(emprestimo.livro)
  };
  const insertedId = await model.inserir(novoEmprestimo);
  return paraFormatoDaApi({ _id: insertedId, ...novoEmprestimo });
}

export async function devolver(id) {
  const emprestimo = await model.buscarPorId(id);

  if (!emprestimo) {
    throw new ErroDeValidacao("Empréstimo não encontrado!");
  }

  emprestimo.devolvido = true;
  await model.atualizar(id, emprestimo);
  return paraFormatoDaApi(emprestimo);
}