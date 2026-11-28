import * as service from '../services/editoras.service.js';
import { ErroDeValidacao } from '../services/editoras.service.js';

// get
const buscarEditoras = async (req, res) => {
    try {
        const editoras = await service.listar();
        res.json(editoras);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ error: 'Erro ao buscar editoras!' });
    }
}

// get com id
const buscarEditoraPorID = async (req, res) => {
    try {
        const editora = await service.listarPorID(req.params.id);
        console.log('Buscando editora por ID...');
        res.json(editora);
    } catch (erro) {
        if (erro instanceof ErroDeValidacao) {
            res.status(404).json({ error: erro.message });
        } else {
            console.error(erro);
            res.status(500).json({ error: 'Erro ao buscar a editora!' });
        }
    }
}

// post
const adicionarEditora = async (req, res) => {
    try {
        const editora = await service.adicionar(req.body);
        console.log('Adicionando editora...');
        res.status(201).json(editora);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ error: 'Erro ao adicionar a editora!' });
    }
}

// atualizar
const atualizarEditora = async (req, res) => {
    try {
        const id = req.params.id;
        const campos = req.body;
        const editoraAtualizada = await service.atualizar(id, campos);

        console.log('Atualizando editora...');
        res.status(200).json(editoraAtualizada);
    } catch (erro) {
        if (erro instanceof ErroDeValidacao) {
            res.status(404).json({ error: erro.message });
        } else {
            console.error(erro);
            res.status(500).json({ error: 'Erro ao atualizar a editora!' });
        }
    }
}

// delete
const deletarEditora = async (req, res) => {
    try {
        await service.deletar(req.params.id);
        console.log('Deletando editora...');
        res.status(200).json({ message: "Editora deletada com sucesso!" });
    } catch (erro) {
        if (erro instanceof ErroDeValidacao) {
            res.status(404).json({ error: erro.message });
        } else {
            console.error(erro);
            res.status(500).json({ error: 'Erro ao deletar a editora!' });
        }
    }
}

export { buscarEditoras, buscarEditoraPorID, adicionarEditora, atualizarEditora, deletarEditora };
