import * as model from "../models/livros.model.js";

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
    titulo: documento.titulo,
    exemplares: documento.exemplares,
    editora: documento.editora,
    autor: documento.autor
  };
}

export async function listar() {
  const livros = await model.buscarTodas();
  return livros.map(paraFormatoDaApi);
}

export async function listarPorID(id) {
  const livros = await model.buscarPorId(id)

  if (!livros) {
    throw new ErroDeValidacao("Leitor não encontrado!");
  }

  return paraFormatoDaApi(livros);
}

export async function adicionar(livro) {
  const novoLivro = livro;
  const insertedId = await model.inserir(novoLivro);
  return paraFormatoDaApi({ _id: insertedId, ...novoLivro });
}

export async function atualizar(id, campos) {
  const livro = await model.buscarPorId(id);

  if (livro) {
    const atualizado = await model.atualizar(id, campos)

    if (!atualizado) {
      throw new ErroDeValidacao("Não foi possível atualizar o livro!");
    }

    const livroAtualizado = await model.buscarPorId(id)
    return paraFormatoDaApi(livroAtualizado)
  }

  throw new ErroDeValidacao("Livro não encontrado!");
}

export async function deletar(id) {
  const removido = await model.remover(id);

  if (!removido) {
    throw new ErroDeValidacao("Livro não encontrado ou não foi possível removê-lo.");
  }

  return { message: "Livro removido com sucesso" };
}