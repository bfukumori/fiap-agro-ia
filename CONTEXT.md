# 📋 Contexto do Projeto - Agro IA

## 🎯 Visão Geral

**Agro IA** é uma aplicação web de classificação de doenças foliares desenvolvida como protótipo de solução para **Agricultura 4.0**. O sistema utiliza Inteligência Artificial e Visão Computacional para analisar fotos de folhas e classificá-las como "Saudáveis" ou "Doentes".

**URL de Produção:** https://bfukumori.github.io/fiap-agro-ia

---

## 📌 Objetivo Principal

Auxiliar produtores rurais na identificação rápida de fitopatologias (doenças em plantas), facilitando:
- Monitoramento de lavouras em tempo real
- Redução do uso desnecessário de defensivos agrícolas
- Scouting digital com ferramentas acessíveis
- Geração de relatórios históricos de safra

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Propósito |
|-----------|----------|
| **Google Teachable Machine** | Treinamento do modelo de ML (Transfer Learning) |
| **TensorFlow.js** | Execução do modelo IA no navegador |
| **HTML5** | Estruturação semântica da aplicação |
| **CSS3** | Estilização responsiva e moderna |
| **Vanilla JavaScript** | Lógica de interface e manipulação do DOM |

---

## 📁 Estrutura de Arquivos

```
fiap-agro-ia/
├── index.html                          # Página principal da aplicação
├── script.js                           # Lógica IA, exportação CSV e interatividade
├── style.css                           # Estilização e responsividade
├── README.md                           # Documentação pública do projeto
├── CONTEXT.md                          # Este arquivo
│
├── data/
│   ├── test-data/                      # Imagens para testes do modelo
│   ├── tm-model/                       # Arquivo do modelo Teachable Machine
│   │   ├── model.json                  # Arquitetura do modelo
│   │   └── metadata.json               # Metadados do modelo
│   └── training-data/                  # Dados de treinamento
│       ├── doente/                     # Imagens de folhas doentes
│       └── saudavel/                   # Imagens de folhas saudáveis
│
└── docs/
    ├── exportacao_estruturada_de_dados.csv  # Relatório de análises
    └── link-aplicacao-online.txt            # URL da aplicação
```

---

## 🔄 Fluxo de Funcionamento

### 1. **Inicialização**
```javascript
URL = 'https://teachablemachine.withgoogle.com/models/WeoVHFjrQ/'
```
- Botão "Carregar Modelo IA" carrega os arquivos `model.json` e `metadata.json` do servidor Teachable Machine
- Após carregamento bem-sucedido, o status muda para "Modelo Ativo" (verde)
- Upload de imagens é habilitado

### 2. **Análise de Imagem**
- Usuário faz upload de uma imagem (`.jpg` ou `.png`)
- Imagem é processada localmente no navegador
- Modelo retorna probabilidades para cada classe: "Doente" ou "Saudável"
- A classe com maior probabilidade é exibida junto com a acurácia percentual

### 3. **Histórico e Exportação**
- Cada análise é armazenada em `scanHistory` (array em memória)
- Histórico é exibido em tempo real na interface
- Usuário pode exportar relatório em formato `.CSV` contendo:
  - Nome da imagem
  - Categoria detectada (Doente/Saudável)
  - Acurácia da predição

---

## 📊 Estrutura de Dados

### Objeto de Análise
```javascript
{
  imagem: "foto_folha.jpg",
  categoria: "Saudável" | "Doente",
  acuracia: "89.45%"
}
```

### Array de Histórico
```javascript
scanHistory = [
  { imagem: "img1.jpg", categoria: "Saudável", acuracia: "92.15%" },
  { imagem: "img2.jpg", categoria: "Doente", acuracia: "87.63%" },
  // ...
]
```

### Formato CSV Exportado
```
Nome da Imagem,Categoria Detectada,Acuracia
foto1.jpg,Saudável,92.15%
foto2.jpg,Doente,87.63%
```

---

## 🎨 Interface de Usuário

### Seções Principais

1. **Header**
   - Logo "🌿 Agro IA"
   - Subtítulo descritivo

2. **Card de Inicialização**
   - Botão para carregar modelo
   - Badge de status (não ativo/carregando/ativo)

3. **Card de Análise**
   - Upload de imagem
   - Preview da imagem
   - Exibição do resultado com cor (verde=saudável, vermelho=doente)

4. **Card de Histórico**
   - Lista de todas as análises da sessão
   - Botão de exportação CSV

### Paleta de Cores
```css
--primary-color: #10b981 (verde principal)
--primary-hover: #059669 (verde escuro)
--secondary-color: #374151 (cinza escuro)
--bg-color: #f3f4f6 (fundo cinza claro)
--card-bg: #ffffff (branco)
```

### Cores de Resultado
- **Saudável:** #059669 (verde)
- **Doente:** #dc2626 (vermelho)

---

## 🧠 Modelo de IA

### Características
- **Plataforma:** Google Teachable Machine
- **Técnica:** Transfer Learning
- **Classes:** 2 (Saudável, Doente)
- **Formato:** TensorFlow.js
- **Execução:** Cliente (navegador), sem servidor backend

### Dados de Treinamento
```
training-data/
├── doente/       → Imagens de folhas com doenças
└── saudavel/     → Imagens de folhas saudáveis
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Conexão com internet (para carregar TensorFlow.js e modelo)
- Servidor local (obrigatório - CORS)

### Passos

1. **Clone ou baixe o repositório**
   ```bash
   git clone https://github.com/bfukumori/fiap-agro-ia.git
   cd fiap-agro-ia
   ```

2. **Inicie um servidor local**
   
   **Opção A - Python:**
   ```bash
   python -m http.server 8000
   ```
   
   **Opção B - Node.js (http-server):**
   ```bash
   npx http-server
   ```
   
   **Opção C - VS Code (Live Server):**
   - Instale a extensão "Live Server"
   - Clique com botão direito em `index.html`
   - Selecione "Open with Live Server"

3. **Acesse no navegador**
   ```
   http://localhost:8000
   ```

4. **Use a aplicação**
   - Clique em "Carregar Modelo IA"
   - Aguarde até status ficar "Modelo Ativo"
   - Faça upload de imagens de folhas
   - Exporte o relatório quando desejado

---

## 🔑 Funções Principais do JavaScript

### `loadModel()`
- Carrega o modelo do Teachable Machine
- Atualiza status visual
- Habilita upload de imagens

### `predictImage(event)`
- Recebe arquivo de imagem do upload
- Prediz classe e confiança
- Atualiza histórico de análises
- Exibe resultado com cor apropriada

### `atualizarHistorico()`
- Renderiza lista de análises no HTML
- Mostra nome da imagem, categoria e acurácia

### `exportCSV()`
- Gera string CSV a partir do histórico
- Faz download automático do arquivo
- Arquivo recebe nome: `relatorio_agro_ia.csv`

---

## 🌐 Integração e Escalabilidade

### Possíveis Expansões
- **Scouting Digital:** Uso em celulares para avaliações em campo
- **Integração com Drones:** Análise de imagens aéreas
- **Histórico em Cloud:** Sincronização com backend para múltiplas sessões
- **Múltiplas Culturas:** Expandir para outras plantas além de folhas
- **Geolocalização:** Rastreamento de incidência por localização
- **API Backend:** Centralizar dados e modelos em servidor

---

## 📝 Notas de Desenvolvimento

### Privacidade
- ✅ Processamento 100% local no navegador
- ✅ Nenhuma imagem enviada para servidor
- ✅ Histórico é temporário (perdido ao recarregar a página)

### Performance
- Primeira carga lenta (download do TensorFlow.js e modelo)
- Predições rápidas após modelo carregado
- Funciona offline após primeira carga

### Limitações Atuais
- Dados temporários em memória (sem persistência)
- Modelo específico para categorias binomiais
- Dependência de CDN para bibliotecas

### Possíveis Melhorias
1. Persistência de dados com IndexedDB ou LocalStorage
2. PWA (Progressive Web App) para funcionamento offline
3. Adicionar mais classes de doenças
4. Análise batch de múltiplas imagens
5. Relatórios com gráficos e estatísticas

---

## 📚 Referências

- **Docs TensorFlow.js:** https://js.tensorflow.org/
- **Google Teachable Machine:** https://teachablemachine.withgoogle.com/
- **Modelo utilizado:** https://teachablemachine.withgoogle.com/models/WeoVHFjrQ/

---

## 👤 Autor
**Projeto FIAP** - Especialização em Tecnologia e Agricultura 4.0

---

**Última atualização:** Abril 2026
