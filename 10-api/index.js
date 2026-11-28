// IMPORTAÇÕES.
const express = require('express')
const cors = require('cors')
const { Sequelize, DataTypes } = require('sequelize')

// CONFIGURAÇÕES DE ACESSO AO BANCO DE DADOS.
const sequelize = new Sequelize('db_projeto', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
})

// CARACTERÍSTICAS DA TABELA NO BANCO DE DADOS.
const Cliente = sequelize.define('Cliente', {
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    telefone: { type: DataTypes.STRING, allowNull: false }
})

// CONFIGURAÇÕES PARA RODAR A API.
const api = express()
api.use(cors())
api.use(express.json())
const port = 5000

// CADASTRAR UM NOVO CLIENTE.
api.post('/clientes', async (req, res) => {
    try {
        // VIRÃO DO BRUNO.
        const { nome, email, telefone } = req.body

        // SALVANDO NA TABELA DO BANCO DE DADOS.
        await Cliente.create({ nome, email, telefone })

        // RESPOSTA DA API.
        res.status(201).json({ mensagem: 'Cliente cadastrado com sucessso!' })
    } catch (erro) {
        res.status(400).json({ mensagem: 'Erro ao cadastrar cliente.' })
    }
})

// CONSULTAR TODOS OS CLIENTES NO BANCO DE DADOS.
api.get('/clientes', async (req, res) => {
    try {
        const todosOsClientes = await Cliente.findAll()
        res.json(todosOsClientes)
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao buscar clientes.' })
    }
})

// INICIARNDO O SERVIDOR E CONECTANDO AO BANCO DE DADOS.
sequelize.sync().then(() => {
    api.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`)
        console.log('Banco de dados conectado!')
    })
}).catch((erro) => {
    console.log('Erro ao conectar ao banco de dados...')
    console.log('Encontre o erro: abaixo: \n', erro)
})
