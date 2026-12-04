# Aula BASE — Cadastro de Clientes

Repositório didático da disciplina **Integração e Entrega Contínua**, Curso Superior de Tecnologia em Desenvolvimento de Software Multiplataforma — FATEC Jacareí.

> Laboratório educacional. Não utilize dados pessoais reais, senhas reais ou este projeto em produção.

## 1. Finalidade pedagógica

Este repositório representa o fluxo tradicional/manual de desenvolvimento e operação. A aplicação é funcional, mas compilação, execução, validação, integração de alterações, criação de versões, publicação e implantação são conduzidas pelos estudantes, sem pipeline CI/CD.

O objetivo não é fornecer um software defeituoso. Os desafios e riscos devem ser observados durante as atividades: dependência de procedimentos manuais, falhas não detectadas antecipadamente, conflitos de integração, ausência de rastreabilidade operacional e diferenças entre ambientes.

## 2. Tecnologias

- Node.js 22 e TypeScript
- Fastify e API REST
- MySQL 8.4
- Docker e Docker Compose
- Git e GitHub para versionamento e colaboração
- VS Code
- Cliente HTTP: navegador, curl, PowerShell ou Postman

Este repositório não contém GitHub Actions, publicação automática no GHCR ou execução automatizada de testes.

## 3. Estrutura

```text
aula_BASE/
├── database/init.sql
├── docs/
├── src/
│   ├── domain/cliente.ts
│   ├── repositories/mysql-cliente-repository.ts
│   ├── app.ts
│   └── server.ts
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
└── tsconfig.json
```

## 4. Executar com Docker Compose

Pré-requisitos: Git, Node.js 22 (para execução fora do Docker), Docker Desktop e Docker Compose v2.

Na raiz do repositório:

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f
```

Aguarde o MySQL ficar saudável e a API iniciar. Acesse `http://localhost:3000/health`.

No PowerShell:

```powershell
Invoke-RestMethod http://localhost:3000/health
Invoke-RestMethod http://localhost:3000/clientes
```

Para encerrar os containers sem apagar os dados:

```bash
docker compose down
```

Para apagar também o volume do banco (ação destrutiva):

```bash
docker compose down -v
```

## 5. Executar sem Docker

1. Instale Node.js 22.
2. Copie `.env.example` para `.env`.
3. Inicie um MySQL 8.4 e execute `database/init.sql`.
4. Ajuste as variáveis de conexão no arquivo `.env`.
5. Instale dependências e inicie a API:

```bash
npm install
npm run dev
```

Para gerar JavaScript a partir do TypeScript:

```bash
npm run build
npm start
```

## 6. API disponível

| Método | Rota | Finalidade | Resposta esperada |
|---|---|---|---|
| GET | /health | Verificar API e banco | 200 |
| GET | /clientes | Listar clientes | 200 |
| GET | /clientes/:id | Consultar cliente | 200, 400 ou 404 |
| POST | /clientes | Cadastrar cliente | 201, 400 ou 409 |
| DELETE | /clientes/:id | Excluir cliente | 204, 400 ou 404 |

Exemplo de cadastro:

```bash
curl -X POST http://localhost:3000/clientes \
  -H "Content-Type: application/json" \
  -d '{"nome":"Ana Souza","cpf":"12345678901","data_de_nascimento":"1995-04-20"}'
```

As validações verificam nome, formato de CPF com 11 dígitos, existência da data e unicidade do CPF. A validação do CPF é apenas sintática: não calcula dígitos verificadores. Não há autenticação/autorização.

## 7. Processo manual de trabalho

1. Cada estudante clona seu repositório.
2. Cria uma branch para uma alteração.
3. Implementa e revisa o código.
4. Executa manualmente compilação e verificações.
5. Testa as rotas usando cliente HTTP.
6. Registra resultados e evidências.
7. Integra alterações com merge ou Pull Request.
8. Resolve conflitos manualmente.
9. Cria uma tag de versão.
10. Constrói e executa a imagem Docker manualmente.
11. Confere a aplicação no ambiente de execução.
12. Registra problemas e procedimento de recuperação.

Git e Pull Request apoiam versionamento e colaboração, mas não constituem, por si só, integração contínua ou entrega contínua.

## 8. Limitações de segurança

As credenciais do Compose são didáticas e não devem ser reutilizadas. Não cadastre CPFs reais. A API não implementa autenticação, autorização, limitação de requisições ou política de retenção. O ambiente não é adequado para produção.

## 9. Repositório de comparação

A evolução automatizada desta aplicação está em [aula_CICD](https://github.com/wagnersantos1980/aula_CICD). As duas versões permitem comparar o mesmo problema de negócio sob processos de desenvolvimento e operação diferentes.
