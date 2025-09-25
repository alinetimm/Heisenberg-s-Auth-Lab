# Heisenberg's Auth Lab

Um projeto educacional completo que demonstra um fluxo de autenticação social com Google OAuth 2.0 utilizando a stack MERN (MongoDB, Express, React, Node.js) e autenticação baseada em JWT (JSON Web Tokens).

O projeto é tematizado com a série *Breaking Bad* para tornar o aprendizado mais divertido.

## Funcionalidades

-   **Login Social com Google**: Permite que os usuários se cadastrem e façam login com suas contas Google.
-   **Autenticação JWT**: Após o login, o backend gera um token JWT seguro que é usado para autenticar o usuário em rotas protegidas.
-   **Persistência de Usuário**: Os dados do usuário são salvos em um banco de dados MongoDB na primeira vez que ele faz o login.
-   **Rotas Protegidas no Frontend**: O frontend (React) possui rotas que só podem ser acessadas por usuários autenticados.
-   **Estrutura Cliente-Servidor**: Backend (Node/Express) e Frontend (React) desacoplados e comunicando-se via API REST.

## Tecnologias Utilizadas

-   **Backend**:
    -   Node.js
    -   Express
    -   MongoDB (com Mongoose)
    -   Passport.js (com a estratégia `passport-google-oauth20`)
    -   JSON Web Token (jsonwebtoken)
    -   Dotenv
-   **Frontend**:
    -   React
    -   React Router
    -   Tailwind CSS
    -   jwt-decode

## Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:
-   Node.js (que já inclui o npm)
-   MongoDB (ou uma conta no MongoDB Atlas para uma instância na nuvem)
-   Uma conta Google e um projeto no Google Cloud Platform

## Instalação e Configuração

Siga os passos abaixo para configurar e rodar o projeto localmente.

### 1. Clone o Repositório

```bash
git clone [https://github.com/seu-usuario/heisenbergs-auth-lab.git](https://github.com/seu-usuario/heisenbergs-auth-lab.git)
cd heisenbergs-auth-lab
# Navegue até a pasta do backend (assumindo que seu projeto está dividido)
cd backend

# Instale as dependências
npm install

# Configuração do Servidor
PORT=5000
NODE_ENV=development

# Conexão com o MongoDB
MONGO_URI=mongodb://localhost:27017/auth_lab

# Credenciais do Google OAuth 2.0 (copiadas do passo anterior)
GOOGLE_CLIENT_ID=SEU_ID_DE_CLIENTE_AQUI
GOOGLE_CLIENT_SECRET=SUA_CHAVE_SECRETA_AQUI

# Segredo para o JWT (use uma string longa e aleatória)
JWT_SECRET=qualquer_coisa_super_secreta

# URLs da Aplicação
FRONTEND_URL=http://localhost:3000

# Configuração do Servidor
PORT=5000
NODE_ENV=development

# Conexão com o MongoDB
MONGO_URI=mongodb://localhost:27017/auth_lab

# Credenciais do Google OAuth 2.0 (copiadas do passo anterior)
GOOGLE_CLIENT_ID=SEU_ID_DE_CLIENTE_AQUI
GOOGLE_CLIENT_SECRET=SUA_CHAVE_SECRETA_AQUI

# Segredo para o JWT (use uma string longa e aleatória)
JWT_SECRET=qualquer_coisa_super_secreta

# URLs da Aplicação
FRONTEND_URL=http://localhost:3000
REACT_APP_BACKEND_URL=http://localhost:5000
# No terminal da pasta /backend
npm run dev
# No terminal da pasta /frontend
npm start