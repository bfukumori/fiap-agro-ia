/**
 * src/utils/formatters.js
 * Funções de formatação de dados para exibição
 */

/**
 * Formata data para string legível
 * @param {string} isoString - Data em formato ISO 8601
 * @returns {string} Data formatada (ex: "09/04/2026 14:30")
 */
function formatarData(isoString) {
  try {
    const date = new Date(isoString);
    return date.toLocaleString('pt-BR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    return isoString || 'N/A';
  }
}

/**
 * Formata data apenas a data (sem hora)
 * @param {string} isoString - Data em formato ISO 8601
 * @returns {string} Data formatada (ex: "09/04/2026")
 */
function formatarDataCurta(isoString) {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('pt-BR');
  } catch (error) {
    return isoString || 'N/A';
  }
}

/**
 * Formata percentual
 * @param {number} valor - Número entre 0 e 1
 * @param {number} decimais - Casas decimais (padrão: 2)
 * @returns {string} Percentual formatado (ex: "89.45%")
 */
function formatarPercentual(valor, decimais = 2) {
  if (typeof valor !== 'number') return 'N/A';
  return `${(valor * 100).toFixed(decimais)}%`;
}

/**
 * Formata número com separador de milhares
 * @param {number} numero - Número a formatar
 * @returns {string} Número formatado
 */
function formatarNumero(numero) {
  if (typeof numero !== 'number') return 'N/A';
  return numero.toLocaleString('pt-BR');
}

/**
 * Trunca texto para comprimento máximo
 * @param {string} texto - Texto a truncar
 * @param {number} max - Comprimento máximo
 * @returns {string} Texto truncado com "..." se necessário
 */
function truncarTexto(texto, max = 30) {
  if (!texto) return '';
  if (texto.length <= max) return texto;
  return texto.substring(0, max) + '...';
}

/**
 * Formata nome de arquivo removendo extensão
 * @param {string} nomeArquivo - Nome do arquivo
 * @returns {string} Nome sem extensão
 */
function extrairNomeArquivo(nomeArquivo) {
  if (!nomeArquivo) return 'Sem nome';
  return nomeArquivo.split('.').slice(0, -1).join('.');
}

/**
 * Obtém ícone baseado em categoria
 * @param {string} categoria - 'Saudável' ou 'Doente'
 * @returns {string} Ícone emoji
 */
function obterIconeCategoria(categoria) {
  switch (categoria) {
    case 'Saudável':
      return '✅';
    case 'Doente':
      return '⚠️';
    default:
      return '❓';
  }
}

/**
 * Obtém cor baseada em categoria
 * @param {string} categoria - 'Saudável' ou 'Doente'
 * @returns {string} Cor hex
 */
function obterCorCategoria(categoria) {
  switch (categoria) {
    case 'Saudável':
      return '#059669';
    case 'Doente':
      return '#dc2626';
    default:
      return '#6b7280';
  }
}

/**
 * Obtém classe CSS baseada em categoria
 * @param {string} categoria - 'Saudável' ou 'Doente'
 * @returns {string} Nome da classe
 */
function obterClasseCategoria(categoria) {
  switch (categoria) {
    case 'Saudável':
      return 'categoria-saudavel';
    case 'Doente':
      return 'categoria-doente';
    default:
      return 'categoria-unknown';
  }
}

/**
 * Formata tempo decorrido em formato amigável
 * @param {Date} dataInicio - Data de início
 * @param {Date} dataFim - Data de fim
 * @returns {string} Tempo decorrido (ex: "2h 30m 15s")
 */
function formatarTemoDecorrido(dataInicio, dataFim) {
  const diff = Math.abs(dataFim - dataInicio);
  const segundos = Math.floor(diff / 1000);
  const minutos = Math.floor(segundos / 60);
  const horas = Math.floor(minutos / 60);

  if (horas > 0) {
    return `${horas}h ${minutos % 60}m`;
  } else if (minutos > 0) {
    return `${minutos}m ${segundos % 60}s`;
  } else {
    return `${segundos}s`;
  }
}

// Exportar
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    formatarData,
    formatarDataCurta,
    formatarPercentual,
    formatarNumero,
    truncarTexto,
    extrairNomeArquivo,
    obterIconeCategoria,
    obterCorCategoria,
    obterClasseCategoria,
    formatarTemoDecorrido
  };
}
