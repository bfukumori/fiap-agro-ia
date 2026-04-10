/**
 * src/components/filters.js
 * Sistema de filtros para dashboard
 */

class FilterManager {
  constructor() {
    this.filters = {
      categoria: null,
      dataInicio: null,
      dataFim: null,
      cultura: null,
      acuraciaMin: 0,
      acuraciaMax: 1
    };
    this.listeners = [];
  }

  /**
   * Aplica filtros a um array de análises
   * @param {Array} analises - Array de análises
   * @returns {Array} Análises filtradas
   */
  aplicarFiltros(analises) {
    return analises.filter(analise => {
      // Filtro por categoria
      if (this.filters.categoria && analise.categoria !== this.filters.categoria) {
        return false;
      }

      // Filtro por período
      if (this.filters.dataInicio) {
        const dataAnalise = new Date(analise.timestamp);
        const dataInicio = new Date(this.filters.dataInicio);
        if (dataAnalise < dataInicio) {
          return false;
        }
      }

      if (this.filters.dataFim) {
        const dataAnalise = new Date(analise.timestamp);
        const dataFim = new Date(this.filters.dataFim);
        if (dataAnalise > dataFim) {
          return false;
        }
      }

      // Filtro por cultura
      if (this.filters.cultura && analise.cultura !== this.filters.cultura) {
        return false;
      }

      // Filtro por acurácia
      if (analise.acuracia < this.filters.acuraciaMin || 
          analise.acuracia > this.filters.acuraciaMax) {
        return false;
      }

      return true;
    });
  }

  /**
   * Define filtro
   * @param {string} key - Nome do filtro
   * @param {*} value - Valor
   */
  setFilter(key, value) {
    this.filters[key] = value;
    this.notifyListeners();
  }

  /**
   * Limpa todos os filtros
   */
  clearAllFilters() {
    this.filters = {
      categoria: null,
      dataInicio: null,
      dataFim: null,
      cultura: null,
      acuraciaMin: 0,
      acuraciaMax: 1
    };
    this.notifyListeners();
  }

  /**
   * Registra listener
   * @param {Function} callback - Callback chamado quando filtro muda
   */
  onChange(callback) {
    this.listeners.push(callback);
  }

  /**
   * Notifica listeners
   * @private
   */
  notifyListeners() {
    this.listeners.forEach(cb => cb(this.filters));
  }

  /**
   * Obtém resumo dos filtros ativos
   * @returns {Object} Resumo legível
   */
  getResumo() {
    const ativos = [];
    
    if (this.filters.categoria) {
      ativos.push(`Categoria: ${this.filters.categoria}`);
    }
    if (this.filters.dataInicio) {
      ativos.push(`De: ${new Date(this.filters.dataInicio).toLocaleDateString('pt-BR')}`);
    }
    if (this.filters.dataFim) {
      ativos.push(`Até: ${new Date(this.filters.dataFim).toLocaleDateString('pt-BR')}`);
    }
    if (this.filters.cultura) {
      ativos.push(`Cultura: ${this.filters.cultura}`);
    }
    if (this.filters.acuraciaMin > 0 || this.filters.acuraciaMax < 1) {
      ativos.push(`Acurácia: ${(this.filters.acuraciaMin*100).toFixed(0)}%-${(this.filters.acuraciaMax*100).toFixed(0)}%`);
    }

    return {
      ativos: ativos,
      temFiltros: ativos.length > 0,
      descricao: ativos.join(' | ') || 'Sem filtros'
    };
  }
}

// Criar instância global
const filterManager = new FilterManager();

// Exportar
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FilterManager, filterManager };
}
