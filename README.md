# Saberes e Sabores Digital

Este é o repositório do projeto "Saberes e Sabores Digital", uma plataforma web e mobile para digitalizar o projeto pedagógico "Livro de Receitas Históricas" desenvolvido pelo Professor Luís Felipe Mesquita Granja.

## Visão Geral

O objetivo inicial (MVP) é permitir que professores e alunos (6º ao 9º ano) possam gerenciar equipes e registrar as pesquisas das receitas históricas.

## Tecnologias Utilizadas

- **Frontend (Web/Mobile)**: Flutter
- **Backend**: NestJS (Node.js/TypeScript)
- **Banco de Dados**: PostgreSQL
- **Autenticação**: Firebase Authentication
- **Metodologia**: TDD (Red-Green-Refactor)

## Estrutura do Projeto

```
saberes-e-sabores/
├── backend/          # Código do backend NestJS
├── frontend/         # Código do frontend Flutter
├── docs/             # Documentação do projeto
│   └── sprints/      # Diários de desenvolvimento das sprints
├── tests/            # Testes automatizados
└── logs/             # Arquivos de log
```

## Começando

### Backend

1. Navegue até o diretório do backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente copiando o arquivo `.env.example` para `.env`:
```bash
cp .env.example .env
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run start:dev
```

### Frontend

1. Navegue até o diretório do frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
flutter pub get
```

3. Execute o aplicativo:
```bash
flutter run
```

## Contribuição

Este projeto segue metodologias ágeis e utiliza TDD como prática técnica obrigatória. Para contribuir, por favor siga os princípios SOLID, DRY e DDD.

## Sprint Atual

- **Objetivo**: Permitir que um Professor crie seu primeiro Projeto e que uma Equipe de alunos inicie o registro (rascunho) da primeira Receita Histórica.

- **User Stories**:
  - US-101: Cadastro e login de Professor (via Google/Email)
  - US-102: Criação de projeto pelo Professor (nome e tema)
  - US-103: Geração de código de convite único por projeto
  - US-104: Registro e entrada de alunos usando código de convite
  - US-105: Criação e alocação de equipes dentro do projeto
  - US-106: Adição de receitas iniciais (rascunho) por alunos

## Autores

- **Luís Felipe Mesquita Granja** - Professor de História e Product Owner
- **Equipe de Desenvolvimento** - Responsável pela implementação técnica

## Licença

Este projeto está licenciado como UNLICENSED - veja o arquivo LICENSE.md para detalhes.