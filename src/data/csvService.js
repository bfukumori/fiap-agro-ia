/**
 * src/data/csvService.js
 * Serviço de import/export CSV
 * Utiliza Papa Parse para processamento de dados estruturados
 */

class CSVService {
  constructor() {
    this.requiredColumns = ['data_hora', 'arquivo_imagem', 'categoria', 'acuracia'];
    this.optionalColumns = ['cultura', 'confianca'];
  }

  /**
   * Valida se arquivo tem extensão .csv
   * @param {File} file - Arquivo a validar
   * @returns {Object} { valid: boolean, error: string }
   */
  validateFile(file) {
    if (!file) {
      return { valid: false, error: 'Nenhum arquivo selecionado' };
    }

    if (!file.name.toLowerCase().endsWith('.csv')) {
      return { valid: false, error: 'Arquivo deve ter extensão .csv' };
    }

    if (file.size === 0) {
      return { valid: false, error: 'Arquivo está vazio' };
    }

    // Máximo 5MB
    if (file.size > 5 * 1024 * 1024) {
      return { valid: false, error: 'Arquivo é maior que 5MB' };
    }

    return { valid: true };
  }

  /**
   * Valida headers do CSV
   * @param {Object} headers - Headers do Papa Parse
   * @returns {Object} { valid: boolean, errors: string[] }
   */
  validateHeaders(headers) {
    const errors = [];
    const normalizedHeaders = headers.map(h => h.toLowerCase().trim());

    // Validar colunas obrigatórias
    for (const col of this.requiredColumns) {
      if (!normalizedHeaders.includes(col)) {
        errors.push(`Coluna obrigatória faltando: '${col}'`);
      }
    }

    return {
      valid: errors.length === 0,
      errors: errors
    };
  }

  /**
   * Valida e normaliza uma linha de dados
   * @param {Object} row - Linha do CSV
   * @param {number} rowNumber - Número da linha (para logging)
   * @returns {Object} { valid: boolean, data: Object, errors: string[] }
   */
  validateRow(row, rowNumber) {
    const errors = [];
    const data = {};

    try {
      // Data/hora
      const dataHora = row['data_hora']?.trim();
      if (!dataHora) {
        errors.push(`Linha ${rowNumber}: data_hora vazia`);
      } else {
        // Tentar parsear
        const date = new Date(dataHora);
        if (isNaN(date.getTime())) {
          errors.push(`Linha ${rowNumber}: data_hora inválida (${dataHora})`);
        }
        data.timestamp = date.toISOString();
      }

      // Arquivo
      const arquivo = row['arquivo_imagem']?.trim();
      if (!arquivo) {
        errors.push(`Linha ${rowNumber}: arquivo_imagem vazio`);
      } else {
        data.nomeArquivo = arquivo;
      }

      // Categoria
      const categoria = row['categoria']?.trim();
      if (!categoria) {
        errors.push(`Linha ${rowNumber}: categoria vazia`);
      } else if (!['Saudável', 'Doente', 'saudavel', 'doente'].includes(categoria)) {
        errors.push(`Linha ${rowNumber}: categoria inválida (${categoria}). Use "Saudável" ou "Doente"`);
      } else {
        // Normalizar
        data.categoria = categoria.toLowerCase().includes('doente') ? 'Doente' : 'Saudável';
      }

      // Acurácia
      const acuraciaStr = row['acuracia']?.trim();
      if (!acuraciaStr) {
        errors.push(`Linha ${rowNumber}: acuracia vazia`);
      } else {
        const acuracia = parseFloat(acuraciaStr);
        if (isNaN(acuracia) || acuracia < 0 || acuracia > 1) {
          errors.push(`Linha ${rowNumber}: acuracia inválida (${acuraciaStr}). Use número entre 0 e 1`);
        } else {
          data.acuracia = acuracia;
          data.confianca = `${(acuracia * 100).toFixed(2)}%`;
        }
      }

      // Cultura (opcional)
      if (row['cultura']?.trim()) {
        data.cultura = row['cultura'].trim();
      }

      // Confiança (opcional, se não fornecida)
      if (row['confianca']?.trim()) {
        data.confianca = row['confianca'].trim();
      }

    } catch (error) {
      errors.push(`Linha ${rowNumber}: erro ao processar (${error.message})`);
    }

    return {
      valid: errors.length === 0,
      data: data,
      errors: errors
    };
  }

  /**
   * Processa arquivo CSV e retorna análises validadas
   * Requer Papa Parse loaded globalmente
   * @param {File} file - Arquivo CSV
   * @returns {Promise<Object>} { validas, invalidas, erros }
   */
  async processCSV(file) {
    return new Promise((resolve, reject) => {
      // Validar arquivo
      const fileValidation = this.validateFile(file);
      if (!fileValidation.valid) {
        reject(new Error(fileValidation.error));
        return;
      }

      // Checar Papa Parse
      if (typeof Papa === 'undefined') {
        reject(new Error('Papa Parse não carregado. Adicione <script src="https://cdn.jsdelivr.net/npm/papaparse@5/papaparse.min.js"><\/script>'));
        return;
      }

      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          try {
            // Validar headers
            const headerValidation = this.validateHeaders(results.meta.fields);
            if (!headerValidation.valid) {
              reject(new Error(`Headers inválidos: ${headerValidation.errors.join(', ')}`));
              return;
            }

            const validas = [];
            const invalidas = [];
            const erros = [];

            // Validar cada linha
            results.data.forEach((row, index) => {
              const rowNum = index + 2; // +2 porque linha 1 é header
              const validation = this.validateRow(row, rowNum);

              if (validation.valid) {
                validas.push(createAnalise(validation.data));
              } else {
                invalidas.push({
                  linha: rowNum,
                  dados: row,
                  erros: validation.errors
                });
                erros.push(...validation.errors);
              }
            });

            resolve({
              validas: validas,
              invalidas: invalidas,
              erros: erros,
              total: results.data.length
            });
          } catch (error) {
            reject(error);
          }
        },
        error: (error) => {
          reject(new Error(`Erro ao parsear CSV: ${error.message}`));
        }
      });
    });
  }

  /**
   * Exporta análises para formato CSV
   * @param {Array<Object>} analises - Array de análises
   * @returns {string} String CSV
   */
  exportToCSV(analises) {
    if (!analises || analises.length === 0) {
      return 'data_hora,arquivo_imagem,cultura,categoria,acuracia\n';
    }

    // Header
    let csv = 'data_hora,arquivo_imagem,cultura,categoria,acuracia\n';

    // Linhas
    analises.forEach(a => {
      const data = new Date(a.timestamp).toLocaleString('pt-BR');
      const cultura = a.cultura || '';
      const acuracia = a.acuracia || '';

      // Escapar aspas duplas em campos
      const arquivo = `"${(a.nomeArquivo || '').replace(/"/g, '""')}"`;

      csv += `${data},${arquivo},${cultura},${a.categoria},${acuracia}\n`;
    });

    return csv;
  }

  /**
   * Faz download do CSV
   * @param {string} csvContent - Conteúdo CSV
   * @param {string} filename - Nome do arquivo (padrão: analises_YYYYMMDD.csv)
   */
  downloadCSV(csvContent, filename = null) {
    if (!filename) {
      const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
      filename = `analises_${date}.csv`;
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    console.log(`✓ CSV baixado: ${filename}`);
  }

  /**
   * Importa CSV via input file
   * Abre file dialog e processa arquivo selecionado
   * @returns {Promise<Object>} Resultado do processamento
   */
  async showImportDialog() {
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.csv';

      input.onchange = async (event) => {
        const file = event.target.files[0];
        if (file) {
          try {
            const result = await this.processCSV(file);
            resolve(result);
          } catch (error) {
            reject(error);
          }
        }
      };

      input.click();
    });
  }
}

// Criar instância global
const csvService = new CSVService();

// Exportar para módulos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CSVService, csvService };
}
