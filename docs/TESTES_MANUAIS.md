# Roteiro de testes manuais — API Cadastro de Clientes

## Preparação

Inicie a aplicação e confirme que o banco está disponível:

```bash
docker compose up --build -d
docker compose ps
```

Use `http://localhost:3000` como URL base. Execute os casos com Postman, Insomnia, curl ou PowerShell. Os CPFs abaixo são dados fictícios para laboratório.

## Casos de teste

| ID | Ação | Dados/URL | Resultado esperado |
|---|---|---|---|
| TM01 | Verificar saúde | GET /health | HTTP 200 e status ok |
| TM02 | Listar clientes | GET /clientes | HTTP 200 e lista JSON |
| TM03 | Cadastrar cliente válido | POST /clientes com JSON válido | HTTP 201 e id_cliente |
| TM04 | Consultar cliente existente | GET /clientes/1 (ajustar ID retornado) | HTTP 200 e dados do cliente |
| TM05 | Consultar ID inválido | GET /clientes/abc | HTTP 400 |
| TM06 | Consultar cliente inexistente | GET /clientes/999999 | HTTP 404 |
| TM07 | Nome muito curto | POST /clientes com nome "A" | HTTP 400 |
| TM08 | CPF com tamanho incorreto | POST /clientes com CPF "123" | HTTP 400 |
| TM09 | Data inexistente | POST /clientes com data "2025-02-30" | HTTP 400 |
| TM10 | CPF duplicado | Repetir o CPF cadastrado | HTTP 409 |
| TM11 | Excluir cliente existente | DELETE /clientes/{id} | HTTP 204 |
| TM12 | Excluir cliente inexistente | DELETE /clientes/999999 | HTTP 404 |

## Exemplo de corpo válido

```json
{
  "nome": "Ana Souza",
  "cpf": "12345678901",
  "data_de_nascimento": "1995-04-20"
}
```

## Execução com PowerShell

```powershell
$corpo = @{
  nome = "Ana Souza"
  cpf = "12345678901"
  data_de_nascimento = "1995-04-20"
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri "http://localhost:3000/clientes" -ContentType "application/json" -Body $corpo
Invoke-RestMethod -Method Get -Uri "http://localhost:3000/clientes"
```

## Ficha de registro

Para cada caso, preencha:
- ID do teste:
- Data e responsável:
- Pré-condições:
- Método e URL:
- Dados enviados:
- Resultado esperado:
- Resultado obtido/código HTTP:
- Evidência (captura, resposta ou log):
- Aprovado/reprovado:
- Observações e defeito registrado:

## Observações

Os testes são executados manualmente pelo estudante. Não há suíte automatizada nem workflow que execute estes casos. O CPF é validado apenas quanto à presença de 11 dígitos; não há cálculo dos dígitos verificadores.
