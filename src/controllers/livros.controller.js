import * as service from '../services/livros.service.js';
import { ErroDeValidacao } from '../services/livros.service.js';

//get
const buscarLivros = async (req, res) => {
    try {
        const livros = await service.listar()
        res.json(livros)
    } catch (erro) {
        console.error(erro)
        res.status(500).json({ error: 'Erro ao buscar livros!' })
    }
}

//get com id 
const buscarLivroPorID = async (req, res) => {
    try {
        const livro = await service.listarPorID(req.params.id)
        console.log('Buscando livro por ID...')

        res.json(livro)
    } catch (erro) {
        if (erro instanceof ErroDeValidacao) {
            res.status(404).json({ error: erro.message })
        } else {
            console.error(erro)
            res.status(500).json({ error: 'Erro ao buscar o livro!' })
        }
    }
}

//post
const adicionarLivro = async (req, res) => {
    try {
        const livro = await service.adicionar(req.body)
        console.log('Adicionando livro...')
        res.status(201).json(livro)
    } catch (erro) {
        console.error(erro)
        res.status(500).json({ error: 'Erro ao adicionar o livro!' })
    }
}

//atualizar
const atualizarLivro = async (req, res) => {
    try {
        const id = req.params.id
        const campos = req.body
        const livroAtualizado = await service.atualizar(id, campos)
        console.log('Atualizando livro...')
        res.status(200).json(livroAtualizado)
    } catch (erro) {
        if (erro instanceof ErroDeValidacao) {
            res.status(404).json({ error: erro.message })
        } else {
            console.error(erro)
            res.status(500).json({ error: 'Erro ao atualizar o livro!' })
        }
    }
}

const deletarLivro = async (req, res) => {
    try {
        await service.deletar(req.params.id)
        console.log('Deletando livro...')
        res.status(200).json({ message: "Livro deletado com sucesso!" })
    } catch (erro) {
        if (erro instanceof ErroDeValidacao) {
            res.status(404).json({ error: erro.message })
        } else {
            console.error(erro)
            res.status(500).json({ error: 'Erro ao deletar o livro!' })
        }
    }
}

export { buscarLivros, buscarLivroPorID, adicionarLivro, atualizarLivro, deletarLivro }