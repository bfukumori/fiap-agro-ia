/**
 * src/data/dataManager.js
 * Gerenciador centralizado de dados
 * Combina validação (schemas) com persistência (IndexedDB)
 */

class DataManager {
  constructor() {
    this.db = dbService; // Referência ao serviço IndexedDB
    this.cache = {
      analises: [],
      sessions: []
    };
    this.listeners = []; // Para observar mudanças nos dados
  }

  /**
   * Inicializa o DataManager
   * @returns {Promise<void>}
   */
  async init() {
    try {
      await this.db.init();
      await this.loadFromDB();
      console.log('DataManager inicializado com sucesso');
    } catch (error) {
      console.error('Erro ao inicializar DataManager:', error);
      throw error;
    }
  }

  /**
   * Carrega dados do IndexedDB para cache
   * @returns {Promise<void>}
   */
  async loadFromDB() {
    try {
      this.cache.analises = await this.db.getAllAnalises();
      console.log(`${this.cache.analises.length} análises carregadas do Index edDB`);
    } catch (error) {
      console.error('Erro ao carregar dados do IndexedDB:', error);
      this.cache.analises = [];
    }
  }

  /**
   * Adiciona uma nova análise
   * Valida contra schema e persiste em IndexedDB
   * @param {Object} analiseData - Dados da análise
   * @returns {Promise<Object>} Análise criada com validação
   */
  async addAnalise(analiseData) {
    try {
      // Criar análise estruturada
      const analise = createAnalise(analiseData);

      // Validar
      const validation = validateAnalise(analise);
      if (!validation.valid) {
        console.warn('Análise com erros de validação:', validation.errors);
        // Continua mesmo com avisos
      }

      // Persistir
      const id = await this.db.addAnalise(analise);

      // Atualizar cache
      this.cache.analises.push(analise);

      // Notificar listeners
      this.notifyListeners('analise-added', analise);

      console.log(`Análise adicionada: ${id}`);
      return analise;
    } catch (error) {
      console.error('Erro ao adicionar análise:', error);
      throw error;
    }
  }

  /**
   * Obtém uma análise por ID
   * @param {string} id - ID da análise
   * @returns {Object|null} Análise encontrada ou null
   */
  getAnalise(id) {
    return this.cache.analises.find(a => a.id === id) || null;
  }

  /**
   * Obtém todas as análises
   * @returns {Array<Object>}
   */
  getAllAnalises() {
    return [...this.cache.analises];
  }

  /**
   * Obtém análises filtradas por categoria
   * @param {string} categoria - 'Saudável' ou 'Doente'
   * @returns {Array<Object>}
   */
  getAnalisesByCategoria(categoria) {
    return this.cache.analises.filter(a => a.categoria === categoria);
  }

  /**
   * Obtém análises de um período de tempo
   * @param {Date} dataInicio - Data inicial
   * @param {Date} dataFim - Data final
   * @returns {Array<Object>}
   */
  getAnalisesByPeriodo(dataInicio, dataFim) {
    const inicio = new Date(dataInicio).getTime();
    const fim = new Date(dataFim).getTime();

    return this.cache.analises.filter(a => {
      const timestamp = new Date(a.timestamp).getTime();
      return timestamp >= inicio && timestamp <= fim;
    });
  }

  /**
   * Atualiza uma análise existente
   * @param {string} id - ID da análise
   * @param {Object} updates - Campos a atualizar
   * @returns {Promise<Object>} Análise atualizada
   */
  async updateAnalise(id, updates) {
    try {
      const analise = this.getAnalise(id);
      if (!analise) {
        throw new Error(`Análise com ID ${id} não encontrada`);
      }

      // Mesclar atualizações
      const analiseAtualizada = { ...analise, ...updates };

      // Validar
      const validation = validateAnalise(analiseAtualizada);
      if (!validation.valid) {
        console.warn('Análise atualizada com erros:', validation.errors);
      }

      // Persistir
      await this.db.updateAnalise(analiseAtualizada);

      // Atualizar cache
      const index = this.cache.analises.findIndex(a => a.id === id);
      if (index !== -1) {
        this.cache.analises[index] = analiseAtualizada;
      }

      // Notificar
      this.notifyListeners('analise-updated', analiseAtualizada);

      return analiseAtualizada;
    } catch (error) {
      console.error('Erro ao atualizar análise:', error);
      throw error;
    }
  }

  /**
   * Deleta uma análise
   * @param {string} id - ID da análise
   * @returns {Promise<void>}
   */
  async deleteAnalise(id) {
    try {
      await this.db.deleteAnalise(id);

      // Atualizar cache
      this.cache.analises = this.cache.analises.filter(a => a.id !== id);

      // Notificar
      this.notifyListeners('analise-deleted', { id });

      console.log(`Análise ${id} deletada`);
    } catch (error) {
      console.error('Erro ao deletar análise:', error);
      throw error;
    }
  }

  /**
   * Obtém estatísticas agregadas
   * @returns {Object} Resumo com totais, percentuais, etc
   */
  getEstatisticas() {
    const todas = this.cache.analises;
    const saudaveis = todas.filter(a => a.categoria === 'Saudável').length;
    const doentes = todas.filter(a => a.categoria === 'Doente').length;
    const total = todas.length;

    const acuraciaMedia =
      total > 0
        ? (todas.reduce((sum, a) => sum + a.acuracia, 0) / total * 100).toFixed(2)
        : 0;

    return {
      total,
      saudaveis,
      doentes,
      percentualSaudaveis: total > 0 ? ((saudaveis / total) * 100).toFixed(2) : 0,
      percentualDoentes: total > 0 ? ((doentes / total) * 100).toFixed(2) : 0,
      acuraciaMedia: `${acuraciaMedia}%`,
      acuraciaMediaNumerica: parseFloat(acuraciaMedia)
    };
  }

  /**
   * Obtém análises agrupadas por categoria
   * @returns {Object} { saudavel: [], doente: [] }
   */
  getAnalisesPorCategoria() {
    return {
      saudavel: this.getAnalisesByCategoria('Saudável'),
      doente: this.getAnalisesByCategoria('Doente')
    };
  }

  /**
   * Obtém últimas N análises
   * @param {number} limite - Número de análises (padrão: 10)
   * @returns {Array<Object>}
   */
  getUltimasAnalises(limite = 10) {
    return this.cache.analises
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limite);
  }

  /**
   * Limpa todas as análises
   * @returns {Promise<void>}
   */
  async clearAll() {
    try {
      await this.db.clearAll();
      this.cache.analises = [];
      this.notifyListeners('data-cleared', {});
      console.log('Todos os dados foram limpos');
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
      throw error;
    }
  }

  /**
   * Exporta dados como JSON
   * @returns {Object} Objeto JSON contendo todas as análises
   */
  exportToJSON() {
    return {
      exportDate: new Date().toISOString(),
      version: '1.0',
      totalAnalises: this.cache.analises.length,
      analises: this.cache.analises,
      estatisticas: this.getEstatisticas()
    };
  }

  /**
   * Importa dados de um array JSON
   * @param {Array} analises - Array de análises para importar
   * @returns {Promise<Object>} Resultado da importação
   */
  async importFromJSON(analises) {
    try {
      if (!Array.isArray(analises)) {
        throw new Error('Dados devem ser um array de análises');
      }

      let sucessos = 0;
      let erros = 0;
      const errosLista = [];

      for (const item of analises) {
        try {
          await this.addAnalise(item);
          sucessos++;
        } catch (error) {
          erros++;
          errosLista.push({
            item: item.nomeArquivo || 'desconhecido',
            erro: error.message
          });
        }
      }

      this.notifyListeners('data-imported', {
        sucessos,
        erros,
        total: analises.length
      });

      return {
        sucessos,
        erros,
        total: analises.length,
        errosLista
      };
    } catch (error) {
      console.error('Erro ao importar dados:', error);
      throw error;
    }
  }

  /**
   * Registra um listener para mudanças nos dados
   * @param {Function} callback - Função chamada quando dados mudam
   */
  onDataChange(callback) {
    this.listeners.push(callback);
  }

  /**
   * Remove um listener
   * @param {Function} callback - Callback a remover
   */
  offDataChange(callback) {
    this.listeners = this.listeners.filter(l => l !== callback);
  }

  /**
   * Notifica todos os listeners sobre mudanças
   * @private
   */
  notifyListeners(event, data) {
    this.listeners.forEach(callback => {
      try {
        callback({ event, data, timestamp: new Date() });
      } catch (error) {
        console.error('Erro em listener:', error);
      }
    });
  }
}

// Criar instância global
const dataManager = new DataManager();

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DataManager, dataManager };
}
