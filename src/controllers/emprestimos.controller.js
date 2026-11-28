import * as service from '../services/emprestimos.service.js';
import { ErroDeValidacao } from '../services/emprestimos.service.js';

//get
const buscarEmprestimos = async (req, res) => {
    try {
        const emprestimos = await service.listar()
        res.json(emprestimos)
    } catch (erro) {
        console.error(erro)
        res.status(500).json({ error: 'Erro ao buscar os emprestimos!' })
    }
}

//get com id 
const buscarEmprestimosPorID = async (req, res) => {
    try {
        const emprestimo = await service.listarPorID(req.params.id)
        console.log('Buscando Emprestimos por ID...')

        res.json(emprestimo)
    } catch (erro) {
        console.error(erro)
        res.status(500).json({ error: 'Erro ao buscar o emprestimo por ID!' })
    }
}

const buscarEmprestimosPorLeitor = async (req, res) => {
    try {
        const emprestimosLeitor = await service.listarEmprestimosPorLeitor(req.params.idLeitor)
        console.log('Buscando Emprestimos por Leitor...')
        res.json(emprestimosLeitor)
    } catch (erro) {
        console.error(erro)
        res.status(500).json({ error: 'Erro ao buscar os emprestimos por Leitor!' })
    }
}

//post
const adicionarEmprestimo = async (req, res) => {
    try {
        const emprestimo = await service.adicionar(req.body)
        console.log('Adicionando Emprestimos...')
        res.status(201).json(emprestimo)
    } catch (erro) {
        if (erro instanceof ErroDeValidacao) {
            res.status(422).json({ error: erro.message })
        } else {
            console.error(erro)
            res.status(500).json({ error: 'Erro ao adicionar o emprestimo!' })
        }

    }
}

//devolver
const devolverEmprestimo = async (req, res) => {
    try {
        const emprestimo = await service.devolver(req.params.id)
        console.log('Devolvendo Emprestimo...')
        res.status(200).json(emprestimo)
    } catch (erro) {
        console.error(erro)
        res.status(500).json({ error: 'Erro ao devolver o emprestimo!' })
    }
}

export { buscarEmprestimos, buscarEmprestimosPorID, buscarEmprestimosPorLeitor, adicionarEmprestimo, devolverEmprestimo }