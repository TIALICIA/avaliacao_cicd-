Registro Técnico — Implementação CI/CD

1. Objetivo

Implementar um pipeline de Integração e Entrega Contínua (CI/CD) utilizando GitHub Actions, automatizando a verificação da qualidade do código, os testes, a construção da imagem Docker e a implantação simulada com Health Check.

2. Tecnologias utilizadas

- Git e GitHub para versionamento.
- GitHub Actions para automação do pipeline.
- Node.js e TypeScript.
- Prettier para verificação de formatação.
- Testes automatizados com Node.js Test Runner e Fastify.
- Docker e Docker Compose.
- MySQL 8.4.
- GitHub Container Registry (GHCR) para publicação da imagem.

3. Implementação do pipeline

Foi criado o workflow ".github/workflows/ci.yml", contendo três etapas principais:

3.1 Qualidade e testes

- Verificação da formatação do código com Prettier.
- Execução de 11 testes automatizados.
- Compilação do projeto TypeScript.

3.2 Construção e publicação da imagem Docker

- Construção da imagem Docker.
- Autenticação no GitHub Container Registry.
- Publicação da imagem no GHCR.

3.3 Implantação simulada e Health Check

- Inicialização da aplicação e do banco de dados com Docker Compose.
- Verificação da disponibilidade da API pelo endpoint "GET /health".
- Encerramento dos containers ao finalizar a execução.

O Health Check verifica a comunicação com o banco de dados, retornando sucesso quando a conexão está disponível e erro HTTP 503 quando há falha.

4. Tratamento de falhas

Durante a implementação foram identificadas falhas na verificação de formatação e na autenticação da aplicação com o MySQL.

As falhas foram analisadas e corrigidas:

- Ajuste da formatação do código para atender ao Prettier.
- Ajuste da configuração de conexão MySQL para permitir a autenticação utilizada pelo ambiente Docker.

Após as correções, o pipeline foi executado novamente e todas as etapas foram aprovadas.

5. Integração com Pull Request

Foi utilizada a branch "feat/implementacao-ci" para desenvolver a implementação.

Em seguida, foi aberto o Pull Request #1, direcionado à branch "main".

Após a aprovação das verificações e a confirmação de que não havia conflitos, o Pull Request foi integrado com sucesso.

6. Mecanismo de bloqueio de versões reprovadas

O pipeline utiliza dependências entre os jobs para impedir a publicação de versões que não passaram pelas verificações automatizadas.

- O job "docker" possui a dependência "needs: quality", portanto só é executado após a aprovação das verificações de formatação, dos testes automatizados e da compilação TypeScript.
- Caso o job "quality" falhe, o job de construção e publicação da imagem é ignorado, impedindo que uma versão reprovada seja enviada ao GitHub Container Registry (GHCR).
- O job "deploy" também depende do job "docker", garantindo que a implantação simulada só ocorra após a conclusão da etapa anterior.

Dessa forma, o pipeline estabelece uma sequência de validação que evita a publicação e a implantação de versões que não atendam aos critérios automatizados.

7. Resultado final

A execução do workflow após o merge na branch "main" apresentou:

- Qualidade e testes: sucesso.
- Construção e publicação da imagem Docker: sucesso.
- Implantação simulada e Health Check: sucesso.

Tempo total da execução registrada: 1 minuto e 31 segundos.

Commit de merge: "1ab385d43a208c13c2313e958b07554653c99c45".

8. Evidências

Foram registradas capturas de tela para demonstrar:

- Falha identificada durante a implementação.
- Correção realizada.
- Aprovação dos testes e verificações.
- Construção e publicação da imagem Docker.
- Aprovação do Health Check.
- Integração do Pull Request na branch principal.

9. Conclusão

A implementação permitiu automatizar etapas importantes do processo de desenvolvimento e entrega de software.

O pipeline passou a verificar a qualidade do código, executar testes automatizados, construir e publicar uma imagem Docker e validar a disponibilidade da aplicação.

Com isso, foi possível reduzir verificações manuais, identificar problemas antecipadamente e garantir que as alterações integradas à branch principal passassem pelas etapas automatizadas de validação.
