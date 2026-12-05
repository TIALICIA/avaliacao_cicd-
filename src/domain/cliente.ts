// Representa os dados persistidos de um cliente.
export type Cliente = {
    id_cliente: number;
  nome: string;
  cpf: string;
  data_de_nascimento: string;
};

// Representa os dados necessários para cadastrar um cliente.
export type NovoCliente = Omit<Cliente, "id_cliente">;

// Define as operações que a camada de persistência deve oferecer.
export interface ClienteRepository {
  listar(): Promise<Cliente[]>;
  buscarPorId(id: number): Promise<Cliente | null>;
  buscarPorCpf(cpf: string): Promise<Cliente | null>;
  criar(cliente: NovoCliente): Promise<Cliente>;
  excluir(id: number): Promise<boolean>;
}
