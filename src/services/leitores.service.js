import * as model from "../models/leitores.model.js";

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
    nome: documento.nome
  };
}

export async function listar() {
  const leitores = await model.buscarTodas();
  return leitores.map(paraFormatoDaApi);
}

export async function listarPorID(id) {
  const leitor = await model.buscarPorId(id)

  if (!leitor) {
    throw new ErroDeValidacao("Leitor não encontrado!");
  }

  return paraFormatoDaApi(leitor);
}

export async function adicionar(leitor) {
  const novoLeitor = leitor;
  const insertedId = await model.inserir(novoLeitor);
  return paraFormatoDaApi({ _id: insertedId, ...novoLeitor });
}

export async function atualizar(id, campos) {
  console.log(`id: ${id}`)
  console.log(`campos: ${campos}`)

  const leitor = await model.buscarPorId(id);

  if (leitor) {
    const atualizado = await model.atualizar(id, campos)

    if (!atualizado) {
      throw new ErroDeValidacao("Não foi possível atualizar o leitor!");
    }

    const leitorAtualizado = await model.buscarPorId(id)
    return paraFormatoDaApi(leitorAtualizado)
  }

  throw new ErroDeValidacao("Leitor não encontrado!");
}

export async function deletar(id) {
  const removido = await model.remover(id);

  if (!removido) {
    throw new ErroDeValidacao("Leitor não encontrado ou não foi possível removê-lo.");
  }

  return { message: "Leitor removido com sucesso" };
}