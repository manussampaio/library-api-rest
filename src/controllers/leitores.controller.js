import * as service from '../services/leitores.service.js';
import { ErroDeValidacao } from '../services/leitores.service.js';

//get
const buscarLeitores = async (req, res) => {
  try {
    const leitores = await service.listar()
    res.json(leitores)
  } catch (erro) {
    console.error(erro)
    res.status(500).json({ error: 'Erro ao buscar leitores!' })
  }
}

//get com id 
const buscarLeitoresPorID = async (req, res) => {
  try {
    const leitor = await service.listarPorID(req.params.id)
    console.log('Buscando leitor por ID...')

    res.json(leitor)
  } catch (erro) {
    if (erro instanceof ErroDeValidacao) {
      res.status(404).json({ error: erro.message })
    } else {
      console.error(erro)
      res.status(500).json({ error: 'Erro ao buscar o leitor!' })
    }
  }
}

//post
const adicionarLeitores = async (req, res) => {
  try {
    const leitor = await service.adicionar(req.body)
    console.log('Adicionando leitor...')
    res.status(201).json(leitor)
  } catch (erro) {
    console.error(erro)
    res.status(500).json({ error: 'Erro ao adicionar o leitor!' })
  }
}

//atualizar
const atualizarLeitores = async (req, res) => {
  try {
    const id = req.params.id
    const campos = req.body
    const leitorAtualizado = await service.atualizar(id, campos)
    console.log('Atualizando leitor...')
    res.status(200).json(leitorAtualizado)
  } catch (erro) {
    if (erro instanceof ErroDeValidacao) {
      res.status(404).json({ error: erro.message })
    } else {
      console.error(erro)
      res.status(500).json({ error: 'Erro ao atualizar o leitor!' })
    }
  }
}

const deletarLeitor = async (req, res) => {
  try {
    await service.deletar(req.params.id)
    console.log('Deletando leitor...')
    res.status(200).json({ message: "Leitor deletado com sucesso!" })
  } catch (erro) {
    if (erro instanceof ErroDeValidacao) {
      res.status(404).json({ error: erro.message })
    } else {
      console.error(erro)
      res.status(500).json({ error: 'Erro ao deletar o leitor!' })
    }
  }
}

export { buscarLeitores, buscarLeitoresPorID, adicionarLeitores, atualizarLeitores, deletarLeitor }