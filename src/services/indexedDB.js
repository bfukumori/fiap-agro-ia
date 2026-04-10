/**
 * src/services/indexedDB.js
 * Abstração para operações com IndexedDB
 * Gerencia armazenamento persistente de análises no navegador
 */

class IndexedDBService {
  constructor() {
    this.dbName = 'AgroIA-DB';
    this.version = 1;
    this.db = null;
    this.storeName = 'analises';
    this.isInitialized = false;
  }

  /**
   * Inicializa a conexão com IndexedDB
   * Cria as object stores necessárias se não existirem
   * @returns {Promise<IDBDatabase>}
   */
  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => {
        console.error('Erro ao abrir banco de dados IndexedDB');
        reject(request.error);
      };

      request.onsuccess = () => {
        this.db = request.result;
        this.isInitialized = true;
        console.log('IndexedDB inicializado com sucesso');
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        console.log('Criando object stores do IndexedDB...');

        // Object store para análises
        if (!db.objectStoreNames.contains(this.storeName)) {
          const store = db.createObjectStore(this.storeName, { keyPath: 'id' });
          store.createIndex('timestamp', 'timestamp', { unique: false });
          store.createIndex('categoria', 'categoria', { unique: false });
          console.log(`Object store '${this.storeName}' criado`);
        }

        // Object store para sessões
        if (!db.objectStoreNames.contains('sessions')) {
          const sessionStore = db.createObjectStore('sessions', { keyPath: 'sessionId' });
          sessionStore.createIndex('dataInicio', 'dataInicio', { unique: false });
          console.log('Object store "sessions" criado');
        }
      };
    });
  }

  /**
   * Adiciona uma análise ao banco de dados
   * @param {Object} analise - Objeto de análise
   * @returns {Promise<string>} ID da análise adicionada
   */
  async addAnalise(analise) {
    if (!this.isInitialized) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readwrite');
      const store = transaction.objectStore(this.storeName);
      const request = store.add(analise);

      request.onsuccess = () => {
        console.log(`Análise adicionada: ${request.result}`);
        resolve(request.result);
      };

      request.onerror = () => {
        console.error('Erro ao adicionar análise');
        reject(request.error);
      };
    });
  }

  /**
   * Obtém uma análise por ID
   * @param {string} id - ID da análise
   * @returns {Promise<Object>}
   */
  async getAnalise(id) {
    if (!this.isInitialized) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readonly');
      const store = transaction.objectStore(this.storeName);
      const request = store.get(id);

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  /**
   * Obtém todas as análises
   * @returns {Promise<Array>}
   */
  async getAllAnalises() {
    if (!this.isInitialized) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readonly');
      const store = transaction.objectStore(this.storeName);
      const request = store.getAll();

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  /**
   * Atualiza uma análise existente
   * @param {Object} analise - Análise com dados atualizados
   * @returns {Promise<string>} ID da análise atualizada
   */
  async updateAnalise(analise) {
    if (!this.isInitialized) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readwrite');
      const store = transaction.objectStore(this.storeName);
      const request = store.put(analise);

      request.onsuccess = () => {
        console.log(`Análise atualizada: ${request.result}`);
        resolve(request.result);
      };

      request.onerror = () => {
        console.error('Erro ao atualizar análise');
        reject(request.error);
      };
    });
  }

  /**
   * Deleta uma análise por ID
   * @param {string} id - ID da análise
   * @returns {Promise<void>}
   */
  async deleteAnalise(id) {
    if (!this.isInitialized) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readwrite');
      const store = transaction.objectStore(this.storeName);
      const request = store.delete(id);

      request.onsuccess = () => {
        console.log(`Análise deletada: ${id}`);
        resolve();
      };

      request.onerror = () => {
        console.error('Erro ao deletar análise');
        reject(request.error);
      };
    });
  }

  /**
   * Obtém análises por índice (ex: por categoria)
   * @param {string} indexName - Nome do índice
   * @param {*} value - Valor a filtrar
   * @returns {Promise<Array>}
   */
  async getByIndex(indexName, value) {
    if (!this.isInitialized) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readonly');
      const store = transaction.objectStore(this.storeName);
      const index = store.index(indexName);
      const request = index.getAll(value);

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  /**
   * Limpa todas as análises
   * @returns {Promise<void>}
   */
  async clearAll() {
    if (!this.isInitialized) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readwrite');
      const store = transaction.objectStore(this.storeName);
      const request = store.clear();

      request.onsuccess = () => {
        console.log('Todas as análises foram deletadas');
        resolve();
      };

      request.onerror = () => {
        console.error('Erro ao limpar banco de dados');
        reject(request.error);
      };
    });
  }

  /**
   * Obtém contagem total de análises
   * @returns {Promise<number>}
   */
  async count() {
    if (!this.isInitialized) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readonly');
      const store = transaction.objectStore(this.storeName);
      const request = store.count();

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  /**
   * Exporta todas as análises como JSON
   * @returns {Promise<Array>}
   */
  async exportToJSON() {
    return this.getAllAnalises();
  }

  /**
   * Importa análises de um array JSON
   * @param {Array} data - Array de análises
   * @returns {Promise<number>} Quantidade importada
   */
  async importFromJSON(data) {
    if (!Array.isArray(data)) {
      throw new Error('Dados devem ser um array');
    }

    if (!this.isInitialized) await this.init();

    let count = 0;
    for (const item of data) {
      try {
        await this.addAnalise(item);
        count++;
      } catch (error) {
        console.warn(`Erro ao importar item:`, error);
      }
    }

    return count;
  }

  /**
   * Fecha conexão com IndexedDB
   */
  close() {
    if (this.db) {
      this.db.close();
      this.isInitialized = false;
      console.log('Conexão IndexedDB fechada');
    }
  }
}

// Criar instância global
const dbService = new IndexedDBService();

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { IndexedDBService, dbService };
}
