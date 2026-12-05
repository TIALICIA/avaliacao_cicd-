import "dotenv/config";
import Fastify from "fastify";
import mysql from "mysql2/promise";
import { criarAplicacao } from "./app.js";
import { MySqlClienteRepository } from "./repositories/mysql-cliente-repository.js";

const iniciar = async (): Promise<void> => {
  // Cria um pool de conexões para reutilizar conexões com o MySQL.
  const pool = mysql.createPool({
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? "app",
    password: process.env.DB_PASSWORD ?? "app_dev_password",
    database: process.env.DB_NAME ?? "cadastro_clientes",
    allowPublicKeyRetrieval: true,
    waitForConnections: true,
    connectionLimit: 10,
    dateStrings: true,
  });

  // Instancia o servidor HTTP e registra as rotas da aplicação.
  const app = Fastify({ logger: true });
  await app.register(criarAplicacao(new MySqlClienteRepository(pool)));

  // Disponibiliza a API em todas as interfaces de rede do ambiente.
  const porta = Number(process.env.PORT ?? 3000);
  await app.listen({ port: porta, host: "0.0.0.0" });

  // Fecha servidor e pool ao receber sinais de encerramento.
  const encerrar = async (): Promise<void> => {
    await app.close();
    await pool.end();
  };
  process.on("SIGINT", () => void encerrar());
  process.on("SIGTERM", () => void encerrar());
};

// Informa falhas de inicialização e encerra com código diferente de zero.
iniciar().catch((erro: unknown) => {
  console.error("Falha ao iniciar a API:", erro);
  process.exit(1);
});
