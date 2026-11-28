// (find, insertOne, updateOne, deleteOne...). O service chama estas funções e cuida das regras de negócio.
import { ObjectId } from "mongodb";
import { obterBanco } from "../config/database.js";

function colecao() {
  return obterBanco().collection("emprestimos");
}

export async function buscarTodas() {
  return colecao().find().toArray();
}

export async function buscarPorId(id) {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  return colecao().findOne({ _id: new ObjectId(id) });
}

export async function buscarPorLeitor(leitor) {
  if (!ObjectId.isValid(leitor)) {
    return null;
  }

  return colecao().find({ leitor: new ObjectId(leitor) }).toArray();
}

export async function inserir(emprestimo) {
  const resultado = await colecao().insertOne(emprestimo);
  return resultado.insertedId;
}

export async function atualizar(id, emprestimo) {
  return colecao().updateOne(
    { _id: new ObjectId(id) },
    { $set: { devolvido: emprestimo.devolvido } }
  );
}