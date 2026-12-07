# API REST — Sistema Escolar

API REST desenvolvida com **Node.js e Express**, utilizando **Sequelize e MariaDB** para gerenciamento de dados.

Este projeto funciona como backend do Sistema Escolar, fornecendo os serviços necessários para cadastro, consulta, atualização e exclusão de alunos, gerenciamento de usuários, autenticação e armazenamento de fotos.

## Objetivo do projeto

O objetivo é disponibilizar uma API REST para integração com o frontend do Sistema Escolar, permitindo a comunicação entre as aplicações por meio de requisições HTTP e respostas em formato JSON.

O projeto também implementa autenticação com JSON Web Token (JWT), criptografia de senhas e upload de imagens.

## Tecnologias utilizadas

- Node.js
- JavaScript (ES Modules)
- Express
- Sequelize
- MariaDB
- JWT (JSON Web Token)
- bcryptjs
- Multer
- CORS
- Helmet
- dotenv

## Estrutura do projeto

```text
src/
├── config/
│   ├── appConfig.js
│   ├── database.js
│   └── multerConfig.js
├── controllers/
│   ├── AlunoController.js
│   ├── FotoController.js
│   ├── HomeController.js
│   ├── TokenController.js
│   └── UserController.js
├── database/
│   └── index.js
├── middlewares/
│   └── loginRequired.js
├── models/
│   ├── Aluno.js
│   ├── Foto.js
│   └── User.js
├── routes/
│   ├── alunoRoutes.js
│   ├── fotoRoutes.js
│   ├── homeRoutes.js
│   ├── tokenRoutes.js
│   └── userRoutes.js
├── app.js
└── server.js
```

## Funcionalidades

### Gerenciamento de alunos

- Listagem de alunos.
- Consulta de aluno por ID.
- Cadastro de alunos.
- Atualização de dados.
- Exclusão de alunos.
- Consulta das fotos associadas aos alunos.

### Gerenciamento de usuários

- Cadastro de usuários.
- Autenticação por e-mail e senha.
- Atualização de dados do usuário autenticado.
- Exclusão do usuário autenticado.
- Criptografia de senhas com bcryptjs.

### Autenticação e segurança

- Geração de tokens JWT.
- Validação de tokens por middleware.
- Proteção de rotas que exigem autenticação.
- Configuração de CORS.
- Utilização do Helmet para cabeçalhos HTTP de segurança.

### Gerenciamento de fotos

- Upload de imagens utilizando Multer.
- Aceita arquivos PNG e JPEG.
- Armazenamento local em `uploads/images`.
- Associação das fotos aos registros de alunos.
- Disponibilização das imagens por meio da rota `/images/`.

## Banco de dados

O projeto utiliza **MariaDB**, com Sequelize como ORM.

As principais tabelas são:

| Tabela | Descrição |
|---|---|
| `alunos` | Armazena os dados dos alunos. |
| `user` | Armazena os dados dos usuários e autenticação. |
| `foto` | Armazena os dados das fotos dos alunos. |

### Relacionamentos

- Um aluno pode possuir várias fotos.
- Cada foto pode estar associada a um aluno.
- O relacionamento utiliza a chave estrangeira `aluno_id`.

O projeto possui migrations para criação e alteração das tabelas, além de um Seeder para inserir usuários de teste.

## Endpoints da API

Os endpoints disponíveis são:

| Método | Rota | Descrição | Autenticação |
|---|---|---|---|
| GET | `/` | Rota inicial | Não |
| POST | `/users/` | Cadastro de usuário | Não |
| PUT | `/users/` | Atualização do usuário autenticado | Sim |
| DELETE | `/users/` | Exclusão do usuário autenticado | Sim |
| POST | `/tokens/` | Autenticação e geração de token | Não |
| GET | `/alunos/` | Listagem de alunos | Não |
| GET | `/alunos/:id` | Consulta de aluno | Não |
| POST | `/alunos/` | Cadastro de aluno | Sim |
| PUT | `/alunos/:id` | Atualização de aluno | Sim |
| DELETE | `/alunos/:id` | Exclusão de aluno | Sim |
| POST | `/fotos/` | Upload de foto | Sim |

As rotas protegidas exigem um token JWT válido no cabeçalho HTTP `Authorization`, utilizando o formato:

```http
Authorization: Bearer SEU_TOKEN
```

## Upload de imagens

O envio de fotos é realizado pelo endpoint:

```http
POST /fotos/
```

A requisição utiliza `multipart/form-data` e recebe os seguintes campos:

| Campo | Descrição |
|---|---|
| `foto` | Arquivo da imagem. |
| `aluno_id` | Identificador do aluno associado. |

Os formatos aceitos são PNG e JPEG.

As imagens são armazenadas localmente na pasta `uploads/images` e disponibilizadas pela API.

## Configuração e execução

### Pré-requisitos

- Node.js
- npm
- MariaDB

### 1. Clonar o repositório

```bash
git clone https://github.com/udemy-web-fullstack/api-escola.git
```

### 2. Acessar a pasta do projeto

```bash
cd api-escola
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE=escola
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USERNAME=seu_usuario
DATABASE_PASSWORD=sua_senha

TOKEN_SECURITY=sua_chave_secreta
TOKEN_VALIDAD=7d

APP_URL=http://localhost:3001
APP_PORT=3001
```

Configure os valores conforme o ambiente utilizado.

O banco de dados MariaDB e sua estrutura de tabelas devem estar preparados antes da execução da aplicação, conforme as migrations do projeto.

### 5. Executar a aplicação

Para iniciar em ambiente de desenvolvimento:

```bash
npm run dev
```

Para iniciar a aplicação:

```bash
npm start
```

A API será executada na porta definida pela variável `APP_PORT`.

## Integração com o Sistema Escolar

Esta API é responsável pelo processamento e armazenamento dos dados utilizados pelo frontend do Sistema Escolar.

A comunicação entre frontend e backend ocorre por meio de requisições HTTP. Os dados são disponibilizados em formato JSON, enquanto as imagens são servidas por uma rota específica.

## Autor

**Magno V Gomes**

Desenvolvedor de Software Júnior | Full Stack | JavaScript | TypeScript | Java | Salesforce

- GitHub: https://github.com/magnovgomes74
- Portfólio: https://magnovgomes.me

## Repositório

https://github.com/udemy-web-fullstack/api-escola
