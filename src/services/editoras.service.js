import * as model from "../models/editoras.model.js";

export class ErroDeValidacao extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = "ErroDeValidacao";
    }
}

function paraFormatoDaApi(documento) {
    return {
        id: documento._id.toHexString(),
        nome: documento.nome,
        email: documento.email,
        telefone: documento.telefone,
        cidade: documento.cidade
    };
}

export async function listar() {
    const editoras = await model.buscarTodas();
    return editoras.map(paraFormatoDaApi);
}

export async function listarPorID(id) {
    const editora = await model.buscarPorId(id);

    if (!editora) {
        throw new ErroDeValidacao("Editora não encontrada!");
    }

    return paraFormatoDaApi(editora);
}

export async function adicionar(editora) {
    const novaEditora = editora;
    const insertedId = await model.inserir(novaEditora);

    return paraFormatoDaApi({
        _id: insertedId,
        ...novaEditora
    });
}

export async function atualizar(id, campos) {
    const editora = await model.buscarPorId(id);

    if (editora) {
        const atualizado = await model.atualizar(id, campos);

        if (!atualizado) {
            throw new ErroDeValidacao("Não foi possível atualizar a editora!");
        }

        const editoraAtualizada = await model.buscarPorId(id);
        return paraFormatoDaApi(editoraAtualizada);
    }

    throw new ErroDeValidacao("Editora não encontrada!");
}

export async function deletar(id) {
    const removido = await model.remover(id);

    if (!removido) {
        throw new ErroDeValidacao(
            "Editora não encontrada ou não foi possível removê-la."
        );
    }

    return { message: "Editora removida com sucesso" };
}
