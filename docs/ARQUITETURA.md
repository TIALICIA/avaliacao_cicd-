# Arquitetura da aplicação

## Visão geral

Cliente HTTP → API Fastify → contrato de domínio → repositório MySQL → banco de dados.

## Componentes

- **Cliente HTTP:** navegador, curl, PowerShell ou Postman.
- **API:** Fastify e rotas REST em `src/app.ts`.
- **Domínio:** tipos Cliente, NovoCliente e contrato ClienteRepository.
- **Persistência:** MySqlClienteRepository, com pool mysql2 e consultas parametrizadas.
- **Banco:** MySQL 8.4 e tabela cliente.
- **Execução:** Docker Compose para iniciar banco e API.

## Separação de responsabilidades

`src/server.ts` configura infraestrutura e inicializa o servidor. `src/app.ts` define as rotas e validações de entrada. `src/domain/cliente.ts` define os tipos e o contrato. `src/repositories/mysql-cliente-repository.ts` implementa o acesso SQL.

## Processo operacional BASE

Compilação, testes manuais, integração de branches, criação de versão, construção de imagem e implantação são atividades conduzidas manualmente. O repositório não possui pipeline CI/CD.

## Limites

Não há autenticação/autorização. O CPF é validado apenas pelo formato de 11 dígitos. O laboratório não deve receber dados pessoais reais.
