# Procedimentos de operação manual

## Construir a imagem

Na raiz do projeto:

```bash
docker build -t cadastro-clientes:1.0.0 .
```

## Executar a imagem

A imagem precisa alcançar um MySQL acessível. Exemplo quando o banco está em uma rede Docker chamada `aula-net`:

```bash
docker network create aula-net
```

Inicie um MySQL na rede, configure suas credenciais didáticas e depois execute a API:

```bash
docker run -d --name cadastro-clientes-api --network aula-net -p 3000:3000 -e DB_HOST=mysql -e DB_PORT=3306 -e DB_NAME=cadastro_clientes -e DB_USER=app -e DB_PASSWORD=app_dev_password cadastro-clientes:1.0.0
```

O nome `mysql` deve corresponder ao nome/alias do container do banco nessa rede. Para a atividade inicial, recomenda-se usar Docker Compose, que já configura a comunicação entre os serviços.

## Inspecionar e registrar

```bash
docker ps
docker logs cadastro-clientes-api
docker inspect cadastro-clientes-api
```

## Parar e remover o container

```bash
docker stop cadastro-clientes-api
docker rm cadastro-clientes-api
```

## Voltar a uma versão anterior

1. Identifique a tag de imagem da versão anterior.
2. Pare e remova o container atual.
3. Execute a imagem anterior com as mesmas variáveis e portas.
4. Confira `GET /health` e execute novamente os testes manuais.
5. Registre o commit, a tag da imagem e o resultado.

A atividade deve documentar também a limitação de compatibilidade entre versões do código e do schema do banco. Não reverta ou apague volumes sem autorização.
