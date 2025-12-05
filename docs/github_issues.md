# Issues para o Repositório do Projeto Saberes e Sabores

Aqui estão as issues que devem ser criadas no repositório GitHub seguindo a estrutura do briefing:

## Épicos

### E01: Gestão de Projetos (Professor)
**Título:** E01: Gestão de Projetos (Professor)
**Descrição:**
Como Professor, quero criar e gerenciar "Projetos" (bimestrais), associando-os a Escolas e Turmas, definindo Temas e critérios de avaliação.

**Detalhes:**
- Um projeto representa um ciclo de aprendizagem (ex: bimestre)
- Deve estar associado a uma escola e turmas específicas
- Deve permitir definir um tema central e critérios de avaliação

**TODO:**
- [ ] Criar modelo de Projeto no backend com os campos: nome, escola, turmas, tema, critérios de avaliação
- [ ] Criar endpoints de CRUD para Projetos (autenticado para professores)
- [ ] Criar componente no frontend para criar/editar projetos (apenas para professores)
- [ ] Associar projetos a escolas e turmas
- [ ] Implementar geração de códigos de convite únicos para cada projeto
- [ ] Criar testes unitários e de integração
- [ ] Documentar a API de Projetos

**Critérios de Aceitação:**
- [ ] Professor consegue criar um novo projeto com nome e tema
- [ ] O sistema gera automaticamente um código de convite único para o projeto
- [ ] Professor pode visualizar/editar os projetos criados
- [ ] Professor pode associar o projeto a uma escola e turmas específicas

### E02: Gestão de Equipes (Prof/Aluno)
**Título:** E02: Gestão de Equipes (Prof/Aluno)
**Descrição:**
Como Professor, quero criar equipes e alocar alunos. Como Aluno, quero ver minha equipe e meus colegas.

**Detalhes:**
- Professores definem as equipes dentro de um projeto
- Alunos podem visualizar sua equipe e colegas de equipe
- Sistema deve permitir gerenciamento de equipes (criar, editar, remover, adicionar membros)

**TODO:**
- [ ] Criar modelo de Equipe no backend com nome e lista de membros
- [ ] Criar endpoints para gerenciamento de equipes (CRUD para professores)
- [ ] Criar componente no frontend para gerenciamento de equipes (apenas para professores)
- [ ] Criar componente no frontend para visualização de equipe (para alunos e professores)
- [ ] Associar alunos a equipes
- [ ] Criar testes unitários e de integração
- [ ] Documentar a API de Equipes

**Critérios de Aceitação:**
- [ ] Professor consegue criar e editar equipes dentro de um projeto
- [ ] Professor pode alocar alunos a equipes
- [ ] Aluno consegue visualizar sua equipe e colegas de equipe
- [ ] Aluno não pode visualizar equipes de outros projetos

### E03: Registro de Receita Histórica
**Título:** E03: Registro de Receita Histórica
**Descrição:**
Como Aluno (em equipe), quero preencher um formulário detalhado para registrar uma Receita Histórica, cobrindo todos os campos do PDF.

**Detalhes:**
- Formulário deve conter todos os campos do modelo de livro de receitas em PDF
- Receitas são associadas a uma equipe específica
- Sistema deve permitir salvamento de rascunhos e submissão final

**TODO:**
- [ ] Criar modelo de Receita no backend com todos os campos necessários
- [ ] Criar endpoints para gerenciamento de receitas (CRUD para membros da equipe)
- [ ] Criar componente no frontend para preenchimento do formulário de receita
- [ ] Permitir salvamento de rascunhos
- [ ] Implementar validação dos campos obrigatórios
- [ ] Criar testes unitários e de integração
- [ ] Documentar a API de Receitas

**Critérios de Aceitação:**
- [ ] Aluno consegue preencher todos os campos do formulário de receita
- [ ] Sistema permite salvar rascunhos de receitas
- [ ] Aluno consegue submeter uma receita para revisão
- [ ] Receitas são associadas corretamente à equipe do aluno

### E04: Colaboração e Pesquisa
**Título:** E04: Colaboração e Pesquisa
**Descrição:**
Como Aluno (em equipe), quero um espaço para "Anotações" e upload de links/fontes de pesquisa, visível apenas para minha equipe e o professor.

**Detalhes:**
- As anotações e fontes devem ser acessíveis apenas para membros da equipe e o professor
- Sistema deve permitir adicionar/editar/excluir anotações
- Deve permitir upload/link de fontes de pesquisa

**TODO:**
- [ ] Criar modelo de Anotação no backend associado a uma receita
- [ ] Criar endpoints para gerenciamento de anotações (acesso limitado por equipe)
- [ ] Criar componente no frontend para gerenciamento de anotações
- [ ] Implementar permissões de acesso baseadas em equipe
- [ ] Permitir upload de links/fontes de pesquisa
- [ ] Criar testes unitários e de integração
- [ ] Documentar a API de Anotações

**Critérios de Aceitação:**
- [ ] Aluno consegue adicionar anotações privadas a uma receita
- [ ] Apenas membros da equipe e professor podem visualizar as anotações
- [ ] Sistema permite upload de links/fontes de pesquisa
- [ ] Aluno consegue editar/excluir suas próprias anotações

### E05: O Livro Digital (Publicação)
**Título:** E05: O Livro Digital (Publicação)
**Descrição:**
Como Equipe, quero compilar minhas 3 receitas em um "Livro Digital" (layout bonito, com ilustrações) e submetê-lo ao professor.

**Detalhes:**
- O livro digital é uma compilação de 3 receitas de uma equipe
- Deve ter um layout atraente e imprimir bem
- Deve ser submetido ao professor para aprovação

**TODO:**
- [ ] Criar modelo de Livro Digital no backend
- [ ] Criar componente no frontend para compilação do livro digital
- [ ] Implementar layout atraente para o livro digital
- [ ] Permitir submissão do livro ao professor
- [ ] Implementar sistema de aprovação/reprovação do livro
- [ ] Criar testes unitários e de integração
- [ ] Documentar a API de Livros Digitais

**Critérios de Aceitação:**
- [ ] Equipe consegue compilar 3 receitas em um livro digital
- [ ] O livro digital tem um layout atraente e adequado para impressão
- [ ] Equipe consegue submeter o livro digital ao professor
- [ ] Professor consegue aprovar ou reprovar o livro digital

### E06: Galeria da Comunidade
**Título:** E06: Galeria da Comunidade
**Descrição:**
Como Professor, quero "publicar" os Livros aprovados. Como Comunidade Escolar (Visitante), quero navegar pelos Livros de Receitas concluídos.

**Detalhes:**
- Apenas livros digitais aprovados pelo professor devem ser exibidos
- Visitantes podem navegar e visualizar os livros publicados
- Sistema deve ter um layout de galeria intuitivo

**TODO:**
- [ ] Implementar status de aprovação para livros digitais
- [ ] Criar componente no frontend para visualização da galeria
- [ ] Criar componente para visualização de livro individual
- [ ] Implementar filtros e busca na galeria
- [ ] Permitir que professores publiquem/aprovm livros
- [ ] Criar testes unitários e de integração
- [ ] Documentar a API de Galeria

**Critérios de Aceitação:**
- [ ] Professor consegue aprovar e publicar livros digitais
- [ ] Visitantes podem navegar pelos livros publicados
- [ ] Visitantes podem visualizar livros individuais aprovados
- [ ] Sistema tem filtros e busca funcionais na galeria

### E07: Gestão da Degustação
**Título:** E07: Gestão da Degustação
**Descrição:**
Como Professor, quero agendar a "Degustação Histórica". Como Equipe, quero indicar qual receita será preparada.

**Detalhes:**
- Professor agenda uma data para a degustação
- Equipes indicam qual receita irão preparar
- Sistema deve gerenciar a agenda e as atribuições

**TODO:**
- [ ] Criar modelo de Evento de Degustação no backend
- [ ] Criar endpoints para gerenciamento da degustação
- [ ] Criar componente no frontend para agendamento (professor)
- [ ] Criar componente no frontend para indicação de receita (equipe)
- [ ] Implementar sistema de notificações
- [ ] Criar testes unitários e de integração
- [ ] Documentar a API de Degustação

**Critérios de Aceitação:**
- [ ] Professor consegue agendar uma degustação histórica
- [ ] Equipes conseguem indicar qual receita irão preparar
- [ ] Sistema mostra quais receitas serão preparadas por quais equipes
- [ ] Sistema notifica os participantes sobre a degustação

## User Stories da Sprint 1

### US-101: Cadastro e Login de Professor
**Título:** US-101: COMO Professor, EU QUERO me cadastrar e fazer login (via Google/Email), PARA que eu possa acessar meu painel.
**Descrição:**
Implementar sistema de autenticação para professores com login via Google e email/senha.

**TODO:**
- [ ] Configurar autenticação Firebase para login social e por email
- [ ] Criar endpoints de autenticação (registro/login/logout)
- [ ] Implementar validação de dados de registro
- [ ] Criar componente no frontend para autenticação
- [ ] Implementar proteção de rotas baseada em autenticação
- [ ] Criar testes unitários e de integração
- [ ] Documentar a API de Autenticação

**Critérios de Aceitação:**
- [ ] Professor consegue se registrar com email e senha
- [ ] Professor consegue fazer login com email e senha
- [ ] Professor consegue fazer login com conta Google
- [ ] Acesso a rotas protegidas após autenticação

### US-102: Criação de Projeto
**Título:** US-102: COMO Professor, EU QUERO criar um "Projeto" (ex: "Saberes e Sabores 6ºA - 4º Bi"), definindo o Nome e o Tema.
**Descrição:**
Funcionalidade para professores criarem novos projetos com nome e tema.

**TODO:**
- [ ] Criar modelo de Projeto no backend
- [ ] Criar endpoints de CRUD para Projetos (autenticado para professores)
- [ ] Criar componente no frontend para criar projetos
- [ ] Validar campos obrigatórios
- [ ] Associar projetos ao professor criador
- [ ] Criar testes unitários e de integração

**Critérios de Aceitação:**
- [ ] Professor consegue criar um novo projeto com nome e tema
- [ ] Projeto é associado corretamente ao professor criador
- [ ] Apenas professores autenticados podem criar projetos
- [ ] Campos obrigatórios são validados

### US-103: Código de Convite
**Título:** US-103: COMO Professor, EU QUERO que cada "Projeto" gere um código de convite único, PARA que eu possa compartilhar com meus alunos.
**Descrição:**
Cada projeto criado deve gerar automaticamente um código de convite único.

**TODO:**
- [ ] Implementar geração automática de códigos de convite únicos
- [ ] Atualizar modelo de Projeto para incluir código de convite
- [ ] Exibir código de convite ao professor
- [ ] Implementar validação de códigos de convite
- [ ] Criar testes unitários e de integração

**Critérios de Aceitação:**
- [ ] Código de convite único é gerado automaticamente ao criar projeto
- [ ] Professor pode visualizar o código de convite
- [ ] Código de convite é exclusivo para cada projeto
- [ ] Sistema permite validar códigos de convite

### US-104: Registro de Aluno com Código de Convite
**Título:** US-104: COMO Aluno, EU QUERO me registrar (login social/email) e usar um código de convite, PARA entrar no "Projeto" correto.
**Descrição:**
Alunos podem se registrar e associar-se a um projeto usando código de convite.

**TODO:**
- [ ] Atualizar componente de registro para aceitar código de convite
- [ ] Implementar validação de códigos de convite
- [ ] Associar aluno registrado a um projeto específico
- [ ] Criar testes unitários e de integração

**Critérios de Aceitação:**
- [ ] Aluno consegue se registrar com email e senha
- [ ] Aluno consegue usar código de convite para entrar em projeto
- [ ] Sistema valida código de convite antes da associação
- [ ] Aluno registrado é associado corretamente ao projeto

### US-105: Criação de Equipes
**Título:** US-105: COMO Professor, EU QUERO criar "Equipes" (ex: "Equipe 1", "Equipe 2") dentro do Projeto E alocar os alunos registrados nelas.
**Descrição:**
Funcionalidade para professores criarem equipes e alocarem alunos.

**TODO:**
- [ ] Criar modelo de Equipe no backend
- [ ] Criar endpoints para gerenciamento de equipes
- [ ] Criar componente no frontend para gerenciamento de equipes
- [ ] Implementar alocação de alunos a equipes
- [ ] Associar equipes a projetos
- [ ] Criar testes unitários e de integração

**Critérios de Aceitação:**
- [ ] Professor consegue criar equipes dentro de um projeto
- [ ] Professor consegue alocar alunos a equipes
- [ ] Equipes são associadas corretamente a projetos
- [ ] Apenas professores autenticados podem gerenciar equipes

### US-106: Adição de Receita Inicial
**Título:** US-106: COMO Aluno (membro de equipe), EU QUERO clicar em "Adicionar Receita" e preencher os campos básicos: "Nome da Receita" e "Nome Original". (Apenas o rascunho inicial).
**Descrição:**
Funcionalidade para alunos adicionarem rascunhos iniciais de receitas.

**TODO:**
- [ ] Criar modelo de Receita no backend com campos básicos
- [ ] Criar endpoints para gerenciamento de receitas
- [ ] Criar componente no frontend para adição de receitas
- [ ] Permitir salvamento de rascunhos
- [ ] Associar receitas a equipes
- [ ] Criar testes unitários e de integração

**Critérios de Aceitação:**
- [ ] Aluno consegue adicionar uma receita com nome e nome original
- [ ] Receita é salva como rascunho inicial
- [ ] Receita é associada à equipe do aluno
- [ ] Apenas membros de equipe autenticados podem adicionar receitas