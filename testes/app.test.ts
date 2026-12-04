import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import Fastify, { type FastifyInstance } from "fastify";
import { criarAplicacao } from "../src/app.js";
import type {
  Cliente,
  ClienteRepository,
  NovoCliente
} from "../src/domain/cliente.js";

describe("API de clientes", () => {
  let app: FastifyInstance;
  let clientes: Cliente[];
  let id: number;
  let bancoIndisponivel: boolean;

  const criarRepositorio = (): ClienteRepository => ({
    listar: async () => {
      if (bancoIndisponivel) throw new Error("Banco indisponível");
      return clientes;
    },
    buscarPorId: async (idBusca) =>
      clientes.find((c) => c.id_cliente === idBusca) ?? null,
    buscarPorCpf: async (cpf) =>
      clientes.find((c) => c.cpf === cpf) ?? null,
    criar: async (dados: NovoCliente) => {
      const cliente = { id_cliente: id++, ...dados };
      clientes.push(cliente);
      return cliente;
    },
    excluir: async (idBusca) => {
      const indice = clientes.findIndex((c) => c.id_cliente === idBusca);
      if (indice < 0) return false;
      clientes.splice(indice, 1);
      return true;
    }
  });

  beforeEach(async () => {
    clientes = [];
    id = 1;
    bancoIndisponivel = false;
    app = Fastify();
    await app.register(criarAplicacao(criarRepositorio()));
    await app.ready();
  });

  afterEach(async () => {
    await app.close();
  });

  const clienteValido = {
    nome: "Maria Silva",
    cpf: "12345678901",
    data_de_nascimento: "1995-05-20"
  };

  it("deve retornar informações da aplicação", async () => {
    const resposta = await app.inject({ method: "GET", url: "/sobre" });
    assert.equal(resposta.statusCode, 200);
    assert.equal(resposta.json().aplicacao, "Cadastro de Clientes");
  });

  it("deve aprovar o health check", async () => {
    const resposta = await app.inject({ method: "GET", url: "/health" });
    assert.equal(resposta.statusCode, 200);
    assert.equal(resposta.json().status, "ok");
  });

  it("deve reprovar o health check se o banco falhar", async () => {
    bancoIndisponivel = true;
    const resposta = await app.inject({ method: "GET", url: "/health" });
    assert.equal(resposta.statusCode, 503);
  });

  it("deve listar os clientes", async () => {
    const resposta = await app.inject({ method: "GET", url: "/clientes" });
    assert.equal(resposta.statusCode, 200);
    assert.deepEqual(resposta.json(), []);
  });

  it("deve cadastrar um cliente válido", async () => {
    const resposta = await app.inject({
      method: "POST",
      url: "/clientes",
      payload: clienteValido
    });
    assert.equal(resposta.statusCode, 201);
    assert.equal(resposta.json().nome, "Maria Silva");
  });

  it("deve rejeitar CPF inválido", async () => {
    const resposta = await app.inject({
      method: "POST",
      url: "/clientes",
      payload: { ...clienteValido, cpf: "123" }
    });
    assert.equal(resposta.statusCode, 400);
  });

  it("deve rejeitar data inexistente", async () => {
    const resposta = await app.inject({
      method: "POST",
      url: "/clientes",
      payload: { ...clienteValido, data_de_nascimento: "2025-02-30" }
    });
    assert.equal(resposta.statusCode, 400);
  });

  it("deve rejeitar CPF duplicado", async () => {
    await app.inject({
      method: "POST",
      url: "/clientes",
      payload: clienteValido
    });
    const resposta = await app.inject({
      method: "POST",
      url: "/clientes",
      payload: clienteValido
    });
    assert.equal(resposta.statusCode, 409);
  });

  it("deve rejeitar ID inválido", async () => {
    const resposta = await app.inject({
      method: "GET",
      url: "/clientes/abc"
    });
    assert.equal(resposta.statusCode, 400);
  });

  it("deve retornar 404 para cliente inexistente", async () => {
    const resposta = await app.inject({
      method: "GET",
      url: "/clientes/99"
    });
    assert.equal(resposta.statusCode, 404);
  });

  it("deve excluir um cliente cadastrado", async () => {
    const cadastro = await app.inject({
      method: "POST",
      url: "/clientes",
      payload: clienteValido
    });
    const resposta = await app.inject({
      method: "DELETE",
      url: `/clientes/${cadastro.json().id_cliente}`
    });
    assert.equal(resposta.statusCode, 204);
  });
});
