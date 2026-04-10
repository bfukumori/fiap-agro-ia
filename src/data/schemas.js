/**
 * schemas.js
 * Define estruturas de dados (schemas) e funções de validação
 * Para dados de análises de imagens no Agro IA
 */

// ===========================
// SCHEMAS
// ===========================

/**
 * Schema de uma análise individual
 * Representa uma imagem analisada com seu resultado
 */
const AnaliseSchema = {
  id: { type: 'string', required: true }, // Exemplo: "img_20260409_001"
  timestamp: { type: 'string', required: true }, // ISO 8601: "2026-04-09T14:30:45Z"
  nomeArquivo: { type: 'string', required: true }, // Exemplo: "folha_plantacao_01.jpg"
  categoria: { type: 'string', required: true, enum: ['Saudável', 'Doente'] },
  acuracia: { type: 'number', required: true, min: 0, max: 1 }, // 0.8945
  confianca: { type: 'string', required: true }, // "89.45%"
  cultura: { type: 'string', required: false } // Opcional: "Soja", "Milho", etc
};

/**
 * Schema de uma sessão de análise
 * Agrupa múltiplas análises realizadas em um período
 */
const SessionSchema = {
  sessionId: { type: 'string', required: true },
  dataInicio: { type: 'string', required: true },
  dataFim: { type: 'string', required: false },
  usuario: { type: 'string', required: false },
  totalAnalisadas: { type: 'number', required: true },
  resumo: {
    saudaveis: { type: 'number', required: true },
    doentes: { type: 'number', required: true }
  }
};

/**
 * Schema de anomalia/doença detectada
 * Para tracking de padrões de doenças
 */
const AnomaliaSchema = {
  id: { type: 'string', required: true },
  nome: { type: 'string', required: true },
  descricao: { type: 'string', required: false },
  cultura: { type: 'string', required: false },
  frequencia: { type: 'number', required: false },
  severidade_media: { type: 'string', required: false, enum: ['Leve', 'Moderada', 'Severa'] }
};

// ===========================
// FUNÇÕES DE VALIDAÇÃO
// ===========================

/**
 * Valida um objeto contra um schema
 * @param {Object} obj - Objeto a validar
 * @param {Object} schema - Schema de referência
 * @returns {Object} { valid: boolean, errors: string[] }
 */
function validateObject(obj, schema) {
  const errors = [];
  
  // Validar campos obrigatórios
  for (const [key, rules] of Object.entries(schema)) {
    // Se é um objeto aninhado
    if (typeof rules === 'object' && rules.type === undefined) {
      // Validar subobjeto recursivamente
      if (obj[key] !== undefined) {
        const subResult = validateObject(obj[key], rules);
        if (!subResult.valid) {
          errors.push(...subResult.errors.map(e => `${key}.${e}`));
        }
      } else if (rules.required) {
        errors.push(`Campo obrigatório: ${key}`);
      }
      continue;
    }
    
    // Validações de tipo
    if (rules.required && (obj[key] === undefined || obj[key] === null)) {
      errors.push(`Campo obrigatório: ${key}`);
      continue;
    }
    
    if (obj[key] !== undefined && obj[key] !== null) {
      // Verificar tipo
      if (rules.type === 'number' && typeof obj[key] !== 'number') {
        errors.push(`Campo ${key} deve ser número, recebido ${typeof obj[key]}`);
      }
      if (rules.type === 'string' && typeof obj[key] !== 'string') {
        errors.push(`Campo ${key} deve ser string, recebido ${typeof obj[key]}`);
      }
      
      // Validar enum
      if (rules.enum && !rules.enum.includes(obj[key])) {
        errors.push(`Campo ${key}: valor deve ser um de ${rules.enum.join(', ')}`);
      }
      
      // Validar min/max
      if (rules.min !== undefined && obj[key] < rules.min) {
        errors.push(`Campo ${key}: valor mínimo é ${rules.min}`);
      }
      if (rules.max !== undefined && obj[key] > rules.max) {
        errors.push(`Campo ${key}: valor máximo é ${rules.max}`);
      }
    }
  }
  
  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Valida uma análise
 * @param {Object} analise - Análise a validar
 * @returns {Object} { valid: boolean, errors: string[] }
 */
function validateAnalise(analise) {
  return validateObject(analise, AnaliseSchema);
}

/**
 * Valida uma sessão
 * @param {Object} session - Sessão a validar
 * @returns {Object} { valid: boolean, errors: string[] }
 */
function validateSession(session) {
  return validateObject(session, SessionSchema);
}

/**
 * Cria uma análise com valores padrão
 * @param {Object} data - Dados da análise
 * @returns {Object} Análise estruturada
 */
function createAnalise(data) {
  const analise = {
    id: data.id || `img_${Date.now()}`,
    timestamp: data.timestamp || new Date().toISOString(),
    nomeArquivo: data.nomeArquivo || 'unknown.jpg',
    categoria: data.categoria || 'Saudável',
    acuracia: parseFloat(data.acuracia) || 0,
    confianca: data.confianca || '0%',
    cultura: data.cultura || null
  };
  
  // Validar antes de retornar
  const validation = validateAnalise(analise);
  if (!validation.valid) {
    console.warn('Análise com validação parcial:', validation.errors);
  }
  
  return analise;
}

/**
 * Cria uma sessão com valores padrão
 * @param {Object} data - Dados da sessão
 * @returns {Object} Sessão estruturada
 */
function createSession(data) {
  const session = {
    sessionId: data.sessionId || `sess_${Date.now()}`,
    dataInicio: data.dataInicio || new Date().toISOString(),
    dataFim: data.dataFim || null,
    usuario: data.usuario || 'anonymous',
    totalAnalisadas: data.totalAnalisadas || 0,
    resumo: {
      saudaveis: data.resumo?.saudaveis || 0,
      doentes: data.resumo?.doentes || 0
    }
  };
  
  const validation = validateSession(session);
  if (!validation.valid) {
    console.warn('Sessão com validação parcial:', validation.errors);
  }
  
  return session;
}

// ===========================
// EXPORTAÇÕES
// ===========================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AnaliseSchema,
    SessionSchema,
    AnomaliaSchema,
    validateObject,
    validateAnalise,
    validateSession,
    createAnalise,
    createSession
  };
}
