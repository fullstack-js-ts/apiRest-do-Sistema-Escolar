# Sistema Escolar — Frontend

Aplicação front-end desenvolvida com **React e Vite** para gerenciamento escolar, integrada à **API REST — Sistema Escolar** (`api.magnovgomes.me`).

O sistema oferece interface para visualização, cadastro, edição e exclusão de alunos, upload de fotos de perfil, além de cadastro e autenticação de usuários com persistência de sessão via Redux.

- **Aplicação em produção:** [https://escola.magnovgomes.me](https://escola.magnovgomes.me)
- **Backend integrado:** [API REST — Sistema Escolar](https://github.com/udemy-web-fullstack/api-escola) | [API em produção](https://api.magnovgomes.me)
- **Hospedagem:** Microsoft Azure

## Objetivo do projeto

Construir uma Single Page Application (SPA) moderna, responsiva e desacoplada do back-end, consumindo uma API REST protegida por JWT para gerenciar dados acadêmicos e controle de acesso de usuários.

## Tecnologias utilizadas

- React
- Vite
- JavaScript (ES6+)
- React Router DOM
- Redux & Redux-Saga (gerenciamento de estado e efeitos colaterais)
- Redux Persist (persistência da sessão autenticada)
- Axios (requisições HTTP e interceptors)
- Styled Components (estilização baseada em componentes)
- React Toastify (notificações e feedback visual)
- React Icons
- ESLint & Prettier

## Estrutura do projeto

```text
src/
├── assets/          # Imagens e recursos estáticos
├── components/      # Componentes reutilizáveis (Header, Loading, etc.)
├── config/          # Configurações de cores e constantes da aplicação
├── pages/           # Páginas da aplicação (Alunos, Aluno, Fotos, Login, Register, Page404)
├── routes/          # Configuração de rotas públicas e privadas (MyRoute)
├── services/        # Instância configurada do Axios e histórico de navegação
├── store/           # Configuração do Redux, Redux-Saga e Redux Persist
├── styles/          # Estilos globais (GlobalStyles)
├── App.jsx          # Componente raiz da aplicação
└── main.jsx         # Ponto de entrada do React + Vite
```

## Funcionalidades

### Autenticação e controle de acesso

- Cadastro de novos usuários.
- Login com e-mail e senha integrado ao endpoint `/tokens/` da API.
- Armazenamento e persistência do token JWT no estado global (Redux Persist).
- Proteção de rotas privadas (`MyRoute`), redirecionando usuários não autenticados para a tela de login.
- Atualização de dados cadastrais do usuário logado.

### Gerenciamento de alunos

- Listagem geral de alunos com exibição de foto de perfil.
- Cadastro de novos alunos (nome, sobrenome, e-mail, idade, peso e altura).
- Edição e exclusão de registros de alunos existentes (acesso restrito a usuários autenticados).
- Validação de formulários no front-end com feedback visual via notificações (`React Toastify`).

### Upload de fotos

- Envio e atualização da foto de perfil do aluno via `multipart/form-data`.
- Pré-visualização imediata da imagem selecionada antes do envio.

## Configuração e execução

### Pré-requisitos

- Node.js
- npm
- Instância da [API REST — Sistema Escolar](https://github.com/udemy-web-fullstack/api-escola) em execução (local ou em produção)

### 1. Clonar o repositório

```bash
git clone [https://github.com/udemy-web-fullstack/ProjEscola.git](https://github.com/udemy-web-fullstack/ProjEscola.git)
```

### 2. Acessar a pasta do projeto

```bash
cd ProjEscola
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o endereço da API

Caso deseje apontar para uma instância local da API em vez do servidor de produção, configure a `baseURL` no arquivo de serviço do Axios (`src/services/axios.js`) ou via variável de ambiente no arquivo `.env`:

```env
VITE_API_URL=http://localhost:3001
```

### 5. Executar a aplicação

Para iniciar o servidor de desenvolvimento (Vite):

```bash
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```

## Hospedagem e ambiente de produção

O front-end está publicado em servidor Linux (Ubuntu) na **Microsoft Azure**, servido como build estático pelo **Nginx** com certificado SSL/HTTPS sob o domínio:

- [https://escola.magnovgomes.me](https://escola.magnovgomes.me)

## Autor

**Claudemagno Vargas Gomes (Magno)**

- **Portfólio:** [magnovgomes.me](https://magnovgomes.me)
- **GitHub:** [github.com/magnovgomes74](https://github.com/magnovgomes74)
- **LinkedIn:** [linkedin.com/in/claudemagno-vargas-gomes](https://www.linkedin.com/in/claudemagno-vargas-gomes)
