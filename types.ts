
export type UserRole = 'admin' | 'hr' | 'finance' | 'manager';

export interface User {
  nome: string;
  email: string;
  role: UserRole;
  id?: string;
}

export interface Departamento {
  id: string;
  nome: string;
  descricao: string;
}

export interface Municipio {
  id: string;
  nome: string;
}

export interface GrupoFrota {
  id: string;
  nome: string;
}

export interface InventarioItem {
  id: string;
  nome: string;
  qtd: number;
  preco: number;
  total: number;
}

export interface Funcionario {
  id: string;
  nome: string;
  funcao: string;
  nivel_escolaridade: string;
  area_formacao: string;
  data_ingresso: string;
  departamento_id: string;
  salario: number;
  subsidio_ferias: number;
  subsidio_alimentacao: number;
  subsidio_transporte: number;
  bonus_anuais: number;
  outros_bonus: number;
  foto_url?: string;
}

export interface Motoqueiro {
  id: string;
  nome: string;
  bilhete: string;
  data_emissao: string;
  telefone: string;
  telefone_alternativa: string;
  morada: string;
  cidade: string;
  data_entrada: string;
  data_saida?: string;
  grupo: string;
  municipio: string;
  foto_url?: string;
  tempo_contrato: string;
  tempo_trabalho: string;
  tempo_resta: string;
  prestacao: number;
  carta_conducao_url?: string;
}

export interface Mota {
  id: string;
  tipo: string;
  marca: string;
  cor: string;
  numero_quadro: string;
  numero_motor: string;
  fornecedor: string;
  grupo_id: string;
  municipio: string;
}

export interface Manutencao {
  id: string;
  descricao: string;
  quantidade: number;
  preco_unitario: number;
  preco_total: number;
  data_manutencao: string;
  responsavel_id: string;
  supervisor_id: string;
}

export interface NotaFiscal {
  id: string;
  numero: string;
  data_emissao: string;
  valor_total: number;
  impostos: number;
  fornecedor: string;
  detalhes?: any;
}