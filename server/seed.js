// ============ Dados iniciais (seed) ============
// Funcionários e EPIs fictícios de exemplo — nenhum dado pessoal real.

const SEED_EMPLOYEES = [
  { id: 1, nome: 'MARIA EXEMPLO SILVA', matricula: '900001', cargo: 'TÉCNICA DE TELECOMUNICAÇÕES', admissao: '2025-01-15', telefone: '' },
  { id: 2, nome: 'JOÃO EXEMPLO SOUZA', matricula: '900002', cargo: 'TÉCNICO DE FIBRA ÓPTICA', admissao: '2025-01-15', telefone: '' },
  { id: 3, nome: 'ANA EXEMPLO LIMA', matricula: '900003', cargo: 'ANALISTA DE REDES', admissao: '2025-01-15', telefone: '' },
  { id: 4, nome: 'CARLOS EXEMPLO DIAS', matricula: '900004', cargo: 'TÉCNICO DE AUTOMAÇÃO', admissao: '2025-01-15', telefone: '' },
  { id: 5, nome: 'FERNANDA EXEMPLO ROCHA', matricula: '900005', cargo: 'ASSISTENTE ADMINISTRATIVO', admissao: '2025-01-15', telefone: '' },
  { id: 6, nome: 'PEDRO EXEMPLO ALVES', matricula: '900006', cargo: 'TÉCNICO DE CABEAMENTO', admissao: '2025-01-15', telefone: '' },
  { id: 7, nome: 'LUCAS EXEMPLO MENDES', matricula: '900007', cargo: 'ANALISTA DE REDES', admissao: '2025-01-15', telefone: '' },
  { id: 8, nome: 'JULIANA EXEMPLO FREITAS', matricula: '900008', cargo: 'TÉCNICA EM SEGURANÇA DO TRABALHO', admissao: '2025-01-15', telefone: '' }
];

const SEED_EPIS = [
  { id: 1, nome: 'Capacete de Segurança Classe B 3M', ca: '12345', caVal: '2028-06-30', tamanhos: ['Único'], estoque: { 'Único': 30 }, renovacaoDias: null },
  { id: 2, nome: 'Abafador Concha Acuplastic 3M', ca: '34567', caVal: '2027-12-15', tamanhos: ['Único'], estoque: { 'Único': 30 }, renovacaoDias: null },
  { id: 3, nome: 'Óculos de Segurança Lente Incolor', ca: '45678', caVal: '2027-11-05', tamanhos: ['Único'], estoque: { 'Único': 50 }, renovacaoDias: null },
  { id: 4, nome: 'Botina Manobreira Metatarso Composite', ca: '56789', caVal: '2027-09-20', tamanhos: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'], estoque: { '36': 3, '37': 4, '38': 5, '39': 6, '40': 7, '41': 6, '42': 5, '43': 4, '44': 3, '45': 2 }, renovacaoDias: null },
  { id: 5, nome: 'Camisa Retardante a Chamas ATPV', ca: '67890', caVal: '2027-08-22', tamanhos: ['P', 'M', 'G', 'GG', 'XG'], estoque: { P: 10, M: 15, G: 12, GG: 8, XG: 5 }, renovacaoDias: null },
  { id: 6, nome: 'Calça Retardante a Chamas ATPV', ca: '78901', caVal: '2027-08-22', tamanhos: ['P', 'M', 'G', 'GG', 'XG'], estoque: { P: 10, M: 15, G: 12, GG: 8, XG: 5 }, renovacaoDias: null },
  { id: 7, nome: 'Luva Anti-corte EPI', ca: '89012', caVal: '2028-04-18', tamanhos: ['P', 'M', 'G', 'GG'], estoque: { P: 20, M: 25, G: 20, GG: 10 }, renovacaoDias: null },
  { id: 8, nome: 'Luva Anti-impacto', ca: '90123', caVal: '2028-03-10', tamanhos: ['P', 'M', 'G', 'GG'], estoque: { P: 10, M: 12, G: 10, GG: 6 }, renovacaoDias: null },
  { id: 9, nome: 'Touca Balaclava Hercules', ca: '90234', caVal: '2028-05-01', tamanhos: ['Único'], estoque: { 'Único': 20 }, renovacaoDias: null }
];

module.exports = { SEED_EMPLOYEES, SEED_EPIS };