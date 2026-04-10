# 📊 Plano de Implementação - Dashboard Analytics para Agro IA

**Data:** Abril 2026  
**Status:** 📋 Planejamento (Aguardando Autorização)  
**Escopo:** Fluxo de dados, armazenamento e dashboards interativos

---

## 🎯 Objetivo Geral

Estender a aplicação Agro IA com um sistema robusto de:
1. **Coleta e organização** de dados de análises
2. **Armazenamento persistente** de imagens e resultados
3. **Dashboards interativos** com métricas e insights agrícolas
4. **Integração com fonte de dados** para atualização contínua

---

## 📋 Escopo Detalhado

### Funcionalidades Principais

#### 1. Fluxo de Dados
- [ ] Capturar dados de análises (imagem, categoria, acurácia, timestamp)
- [ ] Armazenar em formato estruturado (JSON/CSV)
- [ ] Permitir importação/exportação de históricos via arquivo CSV

#### 2. Painel de Visualização Interativo
- [ ] Dashboard com 6-8 visualizações principais
- [ ] Métricas consolidadas baseadas em dados importados
- [ ] Filtros por período, tipo de cultura
- [ ] Gráficos responsivos e interativos

#### 3. Integração de Dados
- [ ] Conectar a fonte de dados (Arquivo CSV)
- [ ] Importar histórico de análises de arquivo CSV
- [ ] Exportar resultados para arquivo CSV
- [ ] Validação de estrutura de dados

#### 4. Gerenciamento de Imagens
- [ ] Armazenar imagens analisadas
- [ ] Galeria visual com miniaturas
- [ ] Upload unitário de imagens

---

## 🏗️ Arquitetura Proposta

### Diagrama Geral

```
┌─────────────────────────────────────────────────────────────┐
│                        APLICAÇÃO WEB AGRO IA                │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────┐          ┌──────────────────────┐  │
│  │   INTERFACE ATUAL    │          │  NOVO: DASHBOARD    │  │
│  │                      │          │                      │  │
│  │ • Upload de folhas   │◄────────►│ • 6-8 Visualiz.     │  │
│  │ • Análise em tempo   │          │ • Filtros & busca   │  │
│  │ • Exportar CSV       │          │ • Gráficos interat. │  │
│  └──────────────────────┘          └──────────────────────┘  │
│           ▲                                  ▲                 │
│           │                                  │                 │
│  ┌────────▼──────────────────────────────────▼──────────┐    │
│  │         LAYER DE DADOS & ARMAZENAGEM                 │    │
│  ├──────────────────────────────────────────────────────┤    │
│  │                                                        │    │
│  │  • LocalStorage (dados de sessão)                    │    │
│  │  • IndexedDB (cache local persistente)              │    │
│  │  • Array em memória (scanHistory)                   │    │
│  │  • Estrutura JSON normalizada                        │    │
│  │                                                        │    │
│  └───────────┬──────────────────────────────┬───────────┘    │
│              │                              │                 │
│  ┌───────────▼────────────┐   ┌─────────────▼──────────────┐ │
│  │  GERENCIADOR DE DADOS  │   │  INTEGRAÇÃO EXTERNA        │ │
│  │                        │   │                            │ │
│  │ • Sincronização        │   │ • Google Sheets API        │ │
│  │ • Validação            │   │ • CSV Import/Export        │ │
│  │ • Transformação        │   │ • JSON endpoints           │ │
│  │ • Consultas            │   │ • Webhooks (opcional)      │ │
│  └────────────────────────┘   └────────────────────────────┘ │
│                                                               │
└─────────────────────────────────────────────────────────────┘
         ▲                                              ▲
         │                                              │
         └──────────────────┬─────────────────────────┘
                            │
                ┌───────────▼──────────────┐
                │   FONTE DE DADOS EXTERNA │
                │                          │
                │ • Google Sheets          │
                │ • CSV na nuvem           │
                │ • Banco de dados         │
                │ • API REST (opcional)    │
                └────────────────────────┘
```

---

## 📊 Estrutura de Dados

### 1. Modelo de Imagem Analisada

```javascript
{
  id: "img_20260409_001",
  timestamp: "2026-04-09T14:30:45Z",
  nomeArquivo: "folha_plantacao_01.jpg",
  categoria: "Doente",
  acuracia: 0.8945,
  confianca: "89.45%",
  cultura: "Soja"
}
```

### 2. Estrutura de Banco de Dados (JSON)

```json
{
  "sessions": [
    {
      "sessionId": "sess_20260409_001",
      "dataInicio": "2026-04-09T10:00:00Z",
      "dataFim": "2026-04-09T16:45:00Z",
      "usuario": "agro_admin",
      "totalAnalisadas": 45,
      "resumo": {
        "saudaveis": 32,
        "doentes": 13
      }
    }
  ],
  "analises": [
    // Objetos de imagem conforme modelo acima
  ],
  "anomalias": [
    {
      "id": "anom_001",
      "nome": "Ferrugem Asiática",
      "descricao": "Phakopsora meibomiae",
      "cultura": "Soja",
      "frequencia": 12,
      "severidade_media": "Moderada"
    }
  ]
}
```

### 3. Formato CSV de Importação/Exportação

```csv
data_hora,arquivo_imagem,cultura,categoria,acuracia
2026-04-09T10:15:00,folha_001.jpg,Soja,Saudável,0.92
2026-04-09T10:30:00,folha_002.jpg,Soja,Doente,0.87
2026-04-09T11:00:00,folha_003.jpg,Soja,Doente,0.85
```

---

## 📈 Dashboards e Visualizações

### Dashboard Geral (Principal)

#### Componentes:

1. **KPI Cards (4 cards)** - Topo
   - Total de Imagens Analisadas
   - % Saúde Geral (verde/amarelo/vermelho)
   - Taxa de Acurácia Média do Modelo
   - Anomalias Graves Detectadas

2. **Gráfico de Pizza** - Saúde das Plantas
   - Percentual: Saudáveis vs Doentes
   - Cores: Verde (#059669) e Vermelho (#dc2626)

3. **Gráfico de Barras** - Análises por Cultura
   - Eixo X: Tipo de cultura
   - Eixo Y: Total de análises

4. **Gráfico de Linha** - Evolução Temporal
   - Eixo X: Datas/Períodos
   - Eixo Y: Quantidade análises por dia/semana

5. **Tabela de Ultimas Análises** - 10 registros mais recentes
   - Scrollable, ordenável, filtrável
   - Ação: Ver imagem

---

## 🔧 Tecnologias e Bibliotecas

### Frontend (Novos)

| Tecnologia | Uso | Por quê |
|-----------|-----|--------|
| **Chart.js** | Gráficos (barras, linhas, pizza) | Leve, responsivo, integra bem |
| **Leaflet.js** | Mapa interativo | Open-source, sem dependências pesadas |
| **Papa Parse** | Parsing CSV | Rápido e confiável |
| **D3.js** (opcional) | Visualizações avançadas | Se necessário gráficos muito customizados |
| **Moment.js** | Manipulação de datas | Simplifica cálculos de períodos |

### Armazenamento Local

| Tecnologia | Uso |
|-----------|-----|
| **LocalStorage** | Dados pequenos, configurações do usuário |
| **IndexedDB** | Cache local persistente de images/análises |
| **JSON** | Formato estruturado de dados |

### Integração

| Tecnologia | Uso |
|-----------|-----|
| **Google Sheets API** | Sincronizar com planilha online |
| **Papa Parse** | Processamento de arquivos CSV |
| **Fetch API** | Requisições HTTP para dados |
| **Blob API** | Criação de downloads de arquivos
---

## 📂 Estrutura de Arquivos - Após Implementação

```
fiap-agro-ia/
├── index.html                      # Página principal (modificada)
├── script.js                       # Script principal (modificado)
├── style.css                       # Styles (modificado)
│
├── src/
│   ├── components/
│   │   ├── dashboard.js            # [NOVO] Componente principal dashboard
│   │   ├── charts.js               # [NOVO] Configuração de gráficos
│   │   ├── filters.js              # [NOVO] Sistema de filtros
│   │   ├── map.js                  # [NOVO] Mapa interativo
│   │   └── imageGallery.js         # [NOVO] Galeria de imagens
│   │
│   ├── data/
│   │   ├── dataManager.js          # [NOVO] Gerenciador de dados
│   │   ├── dataSync.js             # [NOVO] Sincronização com BD externa
│   │   ├── csvImporter.js          # [NOVO] Importador CSV
│   │   └── schemas.js              # [NOVO] Validação de estrutura
│   │
│   ├── services/
│   │   ├── csvService.js           # [NOVO] Processamento de CSV
│   │   ├── localStorage.js         # [NOVO] Abstração LocalStorage
│   │   └── indexedDB.js            # [NOVO] Abstração IndexedDB
│   │
│   └── utils/
│       ├── formatters.js           # [NOVO] Formatação de dados
│       ├── validators.js           # [NOVO] Validações
│       └── calculations.js         # [NOVO] Cálculos (média, percentual, etc)
│
├── pages/
│   ├── dashboard.html              # [NOVO] Página do dashboard
│   └── detalhes.html               # [NOVO] Página de detalhes de análise
│
├── css/
│   ├── dashboard.css               # [NOVO] Estilos do dashboard
│   ├── charts.css                  # [NOVO] Estilos dos gráficos
│   ├── responsive.css              # [NOVO] Responsividade aprimorada
│   └── variables.css               # [NOVO] Variáveis CSS compartilhadas
│
├── data/
│   ├── database.json               # [NOVO] Banco de dados local (simulado)
│   ├── sample-data.json            # [NOVO] Dados de exemplo/simulação
│   └── training-data/              # (existente)
│
├── docs/
│   ├── CONTEXT.md                  # (existente)
│   ├── PLANO_IMPLEMENTACAO.md      # [NOVO] Este arquivo
│   └── API_ESPECIFICACAO.md        # [NOVO] Spec de APIs internas
│
└── README.md                       # (modificado com novas seções)
```

---

## 🔄 Fluxo de Dados - Detalhado

### Fluxo 1: Análise de Nova Imagem (Existente + Novo)

```
1. Usuário faz upload de uma imagem (index.html)
           ↓
2. predictImage() processa com modelo IA (script.js)
           ↓
3. Resultado é armazenado em scanHistory (memória)
           ↓
4. [NOVO] Persiste em IndexedDB (local)
           ↓
5. [NOVO] Usuário exporta para arquivo CSV quando desejado
           ↓
6. Dashboard carrega dados do arquivo CSV importado
```

### Fluxo 2: Importação de Dados (Novo)

```
Usuário clica "Importar dados"
           ↓
Seleciona arquivo CSV local
           ↓
Parse de dados com Papa Parse
           ↓
Validação contra schema
           ↓
Merge com dados existentes
           ↓
Persiste em IndexedDB
           ↓
Dashboard carrega e processa novos dados
```

### Fluxo 3: Consulta de Dados para Dashboard (Novo)

```
Dashboard carrega
           ↓
Query dados de IndexedDB
           ↓
Aplica filtros (período, localidade, categoria)
           ↓
Calcula agregações (totais, percentuais, médias)
           ↓
Formata dados para Chart.js/Leaflet
           ↓
Renderiza visualizações
```

---

## 🎯 Etapas de Implementação

### **FASE 1: Fundação de Dados** (Semana 1)
**Objetivo:** Estruturar armazenamento de dados

- [ ] Definir schemas de dados (JSON minimalista)
- [ ] Implementar `dataManager.js` (CRUD básico)
- [ ] Criar abstração IndexedDB
- [ ] Modificar `script.js` para persistir dados

**Entregáveis:**
- Objetos de análise estruturados
- Sistema de persistência funcional

---

### **FASE 2: Integração de Dados** (3-4 dias)
**Objetivo:** Conectar com arquivo CSV

- [ ] Implementar importador CSV (`csvImporter.js`)
- [ ] Implementar exportador CSV (`csvExporter.js`)
- [ ] Testes básicos com dados

**Entregáveis:**
- Importação de CSV funcionando
- Exportação de CSV funcionando

---

### **FASE 3: Dashboard Principal** (Semana 3-4)
**Objetivo:** Criar visualizações principais

- [ ] Integrar Chart.js2)
**Objetivo:** Criar visualizações principais

- [ ] Integrar Chart.js
- [ ] Criar 4 KPI cards
- [ ] Implementar gráfico de pizza (saúde)
- [ ] Implementar gráfico de barras (anomalias)
- [ ] Implementar gráfico de linha (evolução)
- [ ] Criar tabela de análises recentes
- [ ] Estilos responsivos

**Entregáveis:**
- Dashboard com 5
---

### **FASE 4: Recursos Finais** (3-4 dias)
**Objetivo:** Polir e finalizar

- [ ] Sistema de filtros básico (período, cultura)
- [ ] Galeria de imagens simples
- [ ] Testes e Bug fixes
- [ ] Documentação

**Entregáveis:**
- Dashboard completo e funcional
- Aplicação pronta para uso

---

### **FASE 5: Otimização e Deploy** (1-2 dias)
**Objetivo:** Finalizar e colocar em produção

- [ ] Testes finais
- [ ] Deploy em GitHub Pages
- [ ] Verificação de funcionalidades

**Entregáveis:**
- Aplicação em produção
- Versão final testada

**Entregáveis:**
- Aplicação em produção
- Versão final testada
---

## 🔌 Integração com Arquivo CSV (Exemplo)

### Configuração Necessária

```javascript
// csvService.js

async function importFromCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      complete: (results) => {
        // Validar dados
        const analises = validateAndTransform(results.data);
        
        // Persistir em IndexedDB
        dataManager.importAnalises(analises);
        
        resolve(analises);
      },
      error: (error) => reject(error)
    });
  });
}

function exportToCSV(analises) {
  // Converter array de análises para CSV
  const csv = Papa.unparse(analises);
  
  // Criar download
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `analises_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
}
```

---

## 📊 Dados Simulados de Exemplo

### Estrutura Mínima

```json
{
  "periodo": "2026-03-10 a 2026-04-09",
  "culturas": ["Soja", "Milho", "Feijão"],
  "estatisticas": {
    "total_analisadas": 150,
    "saudaveis": 115,
    "doentes": 35,
    "acuracia_media": 0.8847
  }
}
```

---

## 🚨 Possíveis Desafios e Soluções

| Desafio | Problema | Solução Proposta |
|---------|----------|-----------------|
| **Tamanho de dados** | Muitas imagens → arquivo grande | Usar IndexedDB + paginação no dashboard |
| **Importação CSV** | Dados duplicados ou conflitantes | Validação + merge inteligente por timestamp |
| **Performance** | Renderizar muitos registros | Paginação + lazy loading |
| **Upload arquivo** | Validação de formato CSV | Validação antes de persistência |
| **Offline** | App não funciona sem internet | Cache em IndexedDB + PWA |
| **Privacidade** | Dados sensíveis do campo | Processamento local + sem envio servidores |
| **Gráficos lentos** | Renderizar muitos registros | Agregação prévia + cache + paginação |

---

## 📋 Checklist de Implementação

### Preparação
- [ ] Aprovação do plano
- [ ] Setup de repositório (branches)
- [ ] Criação de ambiente de desenvolvimento
- [ ] Definição de padrões de código

### FASE 1
- [ ] `dataManager.js` implementado
- [ ] Schemas validados
- [ ] IndexedDB funcionando
- [ ] Dados de simulação criados
- [ ] Testes unitários

### FASE 1
- [ ] `dataManager.js` implementado
- [ ] Schemas validados
- [ ] IndexedDB funcionando
- [ ] Persistência de dados ativa

### FASE 2
- [ ] CSV Importer testado
- [ ] CSV Exporter testado
- [ ] Validação básica funcionando

### FASE 3
- [ ] Dashboard HTML criado
- [ ] 5 gráficos funcionando
- [ ] Responsividade verificada
- [ ] Dados carregam de CSV

### FASE 4
- [ ] Filtros básicos implementados
- [ ] Galeria de imagens
- [ ] Testes bug fixes

### FASE 5
- [ ] Deploy testado
- [ ] Verificação final
- [ ] Documentação atualizada

---

## 📚 Referências Técnicas

### Bibliotecas Recomendadas (com links)
- **Chart.js:** https://www.chartjs.org/
- **Papa Parse:** https://www.papaparse.com/
- **IndexedDB API:** https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API
- **Fetch API:** https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

### Documentação Útil
- Responsive Charts: https://www.chartjs.org/docs/latest/configuration/responsive.html
- IndexedDB Guide: https://developer.chrome.com/docs/devtools/storage/

---

## 💡 Próximos Passos

### Antes de Implementar

1. **Revisar este plano** com stakeholders
2. **Validar requisitos** de negócio
3. **Confirmar prioridades** das features
4. **Alinhar timeline** com equipe
5. **Definir métricas de sucesso**

### Quando Autorizado

1. Criar branches de desenvolvimento
   - `feature/data-foundation`
   - `feature/csv-integration`
   - `feature/dashboard`

2. Configurar ambiente de teste
3. Implementar por fase conforme checklist
4. Reviews de código simples a cada fase

---

## 🎓 Estimativa de Esforço

| Fase | Duração Estimada | Complexidade | Risco |
|------|-----------------|--------------|-------|
| FASE 1: Fundação | 5-7 dias | Baixa | Baixo |
| FASE 2: Integração CSV | 3-4 dias | Baixa | Baixo |
| FASE 3: Dashboard | 5-7 dias | Média | Baixo |
| FASE 4: Recursos Finais | 3-4 dias | Baixa | Baixo |
| FASE 5: Deploy | 1-2 dias | Muito Baixa | Baixo |
| **TOTAL** | **2-2.5 semanas** | **Baixa** | **Baixo** |

**Nota:** Versão minimalista - sem metadados externos. Estimativas podem variar conforme equipe e conhecimento técnico.

---

## 📞 Contato e Suporte

Para dúvidas sobre este plano:
- Revisar documentação linked
- Consultar arquitetura proposta
- Validar com especialista de dados/frontend

**Status:** ✋ **AGUARDANDO AUTORIZAÇÃO PARA IMPLEMENTAÇÃO**

---

**Versão:** v2.0 (Minimalista)  
**Data de Criação:** 09/04/2026  
**Última Atualização:** 09/04/2026  
**Revisor:** -
