import type { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type {
  Cliente,
  ClienteRepository,
  NovoCliente,
} from "../domain/cliente.js";

// Define a estrutura de uma linha retornada pelo driver MySQL.
interface ClienteRow extends RowDataPacket {
  id_cliente: number;
  nome: string;
  cpf: string;
  data_de_nascimento: string;
}

// Implementa o contrato de repositório usando consultas SQL parametrizadas.
export class MySqlClienteRepository implements ClienteRepository {
  constructor(private readonly pool: Pool) {}

  // Lista clientes em ordem crescente de identificador.
  async listar(): Promise<Cliente[]> {
    const [rows] = await this.pool.query<ClienteRow[]>(
      "SELECT id_cliente, nome, cpf, DATE_FORMAT(data_de_nascimento, '%Y-%m-%d') AS data_de_nascimento FROM cliente ORDER BY id_cliente",
    );
    return rows;
  }

  // Busca um cliente pela chave primária.
  async buscarPorId(id: number): Promise<Cliente | null> {
    const [rows] = await this.pool.query<ClienteRow[]>(
      "SELECT id_cliente, nome, cpf, DATE_FORMAT(data_de_nascimento, '%Y-%m-%d') AS data_de_nascimento FROM cliente WHERE id_cliente = ?",
      [id],
    );
    return rows[0] ?? null;
  }

  // Busca um cliente pelo CPF para impedir duplicidade.
  async buscarPorCpf(cpf: string): Promise<Cliente | null> {
    const [rows] = await this.pool.query<ClienteRow[]>(
      "SELECT id_cliente, nome, cpf, DATE_FORMAT(data_de_nascimento, '%Y-%m-%d') AS data_de_nascimento FROM cliente WHERE cpf = ?",
      [cpf],
    );
    return rows[0] ?? null;
  }

  // Insere o cliente e devolve o identificador gerado pelo MySQL.
  async criar(cliente: NovoCliente): Promise<Cliente> {
    const [resultado] = await this.pool.execute<ResultSetHeader>(
      "INSERT INTO cliente (nome, cpf, data_de_nascimento) VALUES (?, ?, ?)",
      [cliente.nome, cliente.cpf, cliente.data_de_nascimento],
    );
    return { id_cliente: resultado.insertId, ...cliente };
  }

  // Exclui o registro e informa se alguma linha foi afetada.
  async excluir(id: number): Promise<boolean> {
    const [resultado] = await this.pool.execute<ResultSetHeader>(
      "DELETE FROM cliente WHERE id_cliente = ?",
      [id],
    );
    return resultado.affectedRows > 0;
  }
}
