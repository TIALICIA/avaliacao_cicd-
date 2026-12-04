# Roteiro de atividade — desenvolvimento e operação manual

## Objetivo

Vivenciar um fluxo tradicional de desenvolvimento e operação de uma API, identificando atividades manuais, riscos, retrabalho e dificuldades de colaboração antes de estudar a automação CI/CD.

## Etapa 1 — Preparação individual

1. Faça Fork do repositório ou utilize o repositório individual indicado pelo professor.
2. Clone o repositório para sua máquina.
3. Abra a pasta no VS Code.
4. Leia o README e identifique os componentes da arquitetura.
5. Inicie os serviços com Docker Compose.
6. Registre a saída de `docker compose ps` e a resposta de `GET /health`.

**Evidências:** endereço do repositório, identificação do commit inicial, captura da execução e registro de eventuais dificuldades.

## Etapa 2 — Exploração funcional

Execute manualmente os casos descritos em `TESTES_MANUAIS.md`. Registre método, URL, dados enviados, código HTTP recebido, resultado esperado, resultado obtido e conclusão.

Não presuma que uma resposta visualmente correta significa que os dados foram persistidos: confira também a listagem ou o banco.

## Etapa 3 — Alteração individual

1. Crie uma branch com nome descritivo.
2. Altere uma regra ou implemente um pequeno requisito definido pelo professor.
3. Compile com `npm run build`.
4. Inicie a aplicação e repita os testes manuais afetados.
5. Registre arquivos alterados e resultado.
6. Faça commit com mensagem que explique a mudança.

## Etapa 4 — Trabalho colaborativo

Em equipe, distribua alterações em arquivos ou funcionalidades. Depois:

1. Cada integrante publica sua branch.
2. A equipe integra as alterações por Pull Request ou merge.
3. Observe se houve conflito.
4. Resolva conflitos manualmente.
5. Execute novamente a compilação e todos os testes manuais relevantes.
6. Registre o tempo gasto, os conflitos e os defeitos encontrados.

**Discussão:** o que acontece se alguém integrar uma alteração sem executar os testes? Como a equipe identifica qual mudança introduziu o defeito?

## Etapa 5 — Versionamento e implantação manual

1. Escolha um conjunto de alterações aprovado pela equipe.
2. Crie uma tag de versão, por exemplo `v1.0.0`.
3. Construa a imagem com `docker build -t cadastro-clientes:v1.0.0 .`.
4. Execute a imagem e configure a conexão com o banco.
5. Faça os testes manuais no ambiente.
6. Registre a versão, o commit e os resultados.

## Etapa 6 — Falha e recuperação

Com autorização do professor, introduza uma alteração controlada que provoque falha. Registre sintomas, impacto, hipótese, diagnóstico, correção e evidências da recuperação. Não execute experiências destrutivas sobre dados importantes.

## Diário de evidências

Para cada etapa, registre:
- data e integrantes;
- commit/branch/tag;
- atividade executada;
- comandos e procedimentos;
- resultado esperado e obtido;
- defeitos, conflitos e retrabalho;
- tempo gasto;
- decisão tomada e justificativa.

## Reflexão final

Compare o processo manual com o repositório aula_CICD. Identifique quais atividades podem ser automatizadas, quais verificações devem bloquear a entrega e quais decisões ainda precisam de aprovação humana.
