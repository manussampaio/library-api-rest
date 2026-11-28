# Library API REST

API REST para gerenciamento de uma biblioteca, seus leitores e empréstimos de livros, desenvolvida com **Node.js**, **Express** e **MongoDB**.

O projeto utiliza uma arquitetura em camadas, separando as responsabilidades de rotas, controllers, services, models e middlewares. Os dados são armazenados em um banco de dados MongoDB.

## Requisitos

- [Node.js](https://nodejs.org/)
- npm
- [Docker](https://www.docker.com/)
- Docker Compose (se utilizado na configuração do ambiente)

## Instalação

Clone o repositório:
```
git clone <URL_DO_REPOSITORIO>
```

Entre na pasta do projeto:
```
cd library-api-rest
```

Instale as dependências:
```
npm install
```

## Execução

Para iniciar o projeto em modo de desenvolvimento:
```
npm run dev
```

Esse comando inicia o container do MongoDB e, em seguida, executa o servidor Node.js.

Para executar diretamente:
```
npm start
```

O servidor fica disponível na porta **3333**:
```
http://localhost:3333
```

## Estrutura do projeto
```
library-api-rest/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── livros.controller.js
│   │   ├── leitores.controller.js
│   │   ├── emprestimos.controller.js
│   │   └── editoras.controller.js
│   ├── middlewares/
│   │   ├── middleware.livros.js
│   │   └── middleware.emprestimo.js
│   ├── models/
│   │   ├── livros.model.js
│   │   ├── leitores.model.js
│   │   ├── emprestimos.model.js
│   │   └── editoras.model.js
│   ├── routes/
│   │   ├── livros.route.js
│   │   ├── leitores.route.js
│   │   ├── emprestimos.route.js
│   │   └── editoras.route.js
│   ├── services/
│   │   ├── livros.service.js
│   │   ├── leitores.service.js
│   │   ├── emprestimos.service.js
│   │   └── editoras.service.js
│   ├── app.js
│   └── server.js
├── .gitignore
├── README.md
├── package.json
└── package-lock.json
```

### Organização das camadas

| Camada        | Responsabilidade                                         |
| ------------- | -------------------------------------------------------- |
| `config`      | Configuração e conexão com o MongoDB.                    |
| `routes`      | Definição dos endpoints da API.                          |
| `controllers` | Recebimento das requisições e envio das respostas HTTP.  |
| `services`    | Regras de negócio e validações.                          |
| `models`      | Operações de comunicação com o banco de dados.           |
| `middlewares` | Verificações executadas antes de determinadas operações. |

## Entidades

- **Livros:** cadastro e gerenciamento dos livros disponíveis na biblioteca.
- **Leitores:** cadastro e gerenciamento dos leitores.
- **Empréstimos:** registro, consulta e devolução de livros.
- **Editoras:** cadastro e gerenciamento das editoras.

## Regras de negócio

As verificações relacionadas aos empréstimos são implementadas por meio de middlewares.

| Middleware                       | Regra                                                            |
| -------------------------------- | ---------------------------------------------------------------- |
| `verificarExemplarDisponivel`    | Verifica se há exemplares disponíveis para empréstimo.           |
| `verificarQuantidadeEmprestimos` | Limita a quantidade de empréstimos ativos por leitor a 3.        |
| `verificarAtraso`                | Impede novos empréstimos para leitores com devoluções atrasadas. |

## Endpoints

Base URL: `http://localhost:3333`

Todas as requisições que enviam dados devem utilizar o formato `application/json`.

### Livros

| Método | Endpoint      | Descrição                      |
| ------ | ------------- | ------------------------------ |
| GET    | `/livros`     | Lista todos os livros.         |
| GET    | `/livros/:id` | Busca um livro pelo ID.        |
| POST   | `/livros`     | Cadastra um novo livro.        |
| PUT    | `/livros/:id` | Atualiza os dados de um livro. |
| DELETE | `/livros/:id` | Remove um livro.               |

### Leitores

| Método | Endpoint        | Descrição                       |
| ------ | --------------- | ------------------------------- |
| GET    | `/leitores`     | Lista todos os leitores.        |
| GET    | `/leitores/:id` | Busca um leitor pelo ID.        |
| POST   | `/leitores`     | Cadastra um novo leitor.        |
| PUT    | `/leitores/:id` | Atualiza os dados de um leitor. |
| DELETE | `/leitores/:id` | Remove um leitor.               |

### Empréstimos

| Método | Endpoint                  | Descrição                              |
| ------ | ------------------------- | -------------------------------------- |
| GET    | `/emprestimos`            | Lista todos os empréstimos.            |
| GET    | `/emprestimos/:id`        | Busca um empréstimo pelo ID.           |
| GET    | `/emprestimos/leitor/:id` | Lista os empréstimos de um leitor.     |
| POST   | `/emprestimos`            | Registra um novo empréstimo.           |
| PUT    | `/emprestimos/:id`        | Registra a devolução de um empréstimo. |

O cadastro de empréstimos passa pelos middlewares de verificação de atraso, quantidade de empréstimos ativos e disponibilidade de exemplares.

### Editoras

| Método | Endpoint        | Descrição                        |
| ------ | --------------- | -------------------------------- |
| GET    | `/editoras`     | Lista todas as editoras.         |
| GET    | `/editoras/:id` | Busca uma editora pelo ID.       |
| POST   | `/editoras`     | Cadastra uma nova editora.       |
| PUT    | `/editoras/:id` | Atualiza os dados de uma editora. |
| DELETE | `/editoras/:id` | Remove uma editora.              |

## Modelo de dados

### Livro

| Campo        | Tipo     | Descrição                             |
| ------------ | -------- | ------------------------------------- |
| `_id`        | ObjectId | Identificador do livro no MongoDB.    |
| `titulo`     | string   | Título do livro.                      |
| `autor`      | string   | Autor do livro.                       |
| `editora`    | string   | Editora responsável pela publicação.  |
| `exemplares` | number   | Quantidade de exemplares disponíveis. |

### Leitor

| Campo      | Tipo     | Descrição                           |
| ---------- | -------- | ----------------------------------- |
| `_id`      | ObjectId | Identificador do leitor no MongoDB. |
| `nome`     | string   | Nome do leitor.                     |
| `endereco` | string   | Endereço do leitor.                 |
| `telefone` | string   | Telefone do leitor.                 |

### Empréstimo

| Campo            | Tipo     | Descrição                               |
| ---------------- | -------- | --------------------------------------- |
| `_id`            | ObjectId | Identificador do empréstimo no MongoDB. |
| `livro`          | ObjectId | Identificador do livro emprestado.      |
| `leitor`         | ObjectId | Identificador do leitor responsável.    |
| `dataEmprestimo` | string   | Data em que o empréstimo foi realizado. |
| `dataDevolucao`  | string   | Data prevista para devolução.           |
| `devolvido`      | boolean  | Indica se o livro já foi devolvido.     |

### Editora

| Campo      | Tipo     | Descrição                                |
| ---------- | -------- | ---------------------------------------- |
| `_id`      | ObjectId | Identificador da editora no MongoDB.     |
| `nome`     | string   | Nome da editora.                         |
| `email`    | string   | E-mail de contato da editora.            |
| `telefone` | string   | Telefone de contato da editora.          |
| `cidade`   | string   | Cidade onde a editora está localizada.   |

## Dependências principais

| Pacote    | Utilização                                              |
| --------- | ------------------------------------------------------- |
| `express` | Framework para criação da API e gerenciamento de rotas. |
| `mongodb` | Driver para comunicação com o MongoDB.                  |
| `dotenv`  | Carregamento de variáveis de ambiente.                  |

## Testes

As requisições da API são realizadas e testadas manualmente utilizando o **Postman**, permitindo verificar os métodos HTTP, respostas e regras de negócio.

## Feito por

- Manuella Sampaio | [@manuella](https://github.com/manussampaio)
- Giovana Barbosa | [@giovana](https://github.com/GiBarbosaa)