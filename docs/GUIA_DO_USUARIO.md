# 📖 Guia Completo Agro IA - Manual do Usuário

**Versão:** 1.0  
**Data:** 09/04/2026  
**Status:** ✅ Pronto para Uso

---

## 🌿 O que é Agro IA?

Agro IA é uma aplicação web que utiliza Inteligência Artificial para classificar doenças em folhas de plantas. O sistema analisa imagens e identifica se a folha está **"Saudável"** ou **"Doente"**.

### Benefícios

- ✅ Diagnóstico rápido de doenças
- ✅ Redução de uso de defensivos
- ✅ Scouting digital
- ✅ Histórico organizado
- ✅ Sem necessidade de login

---

## 🚀 Como Começar

### 1. Abrir a Aplicação

1. Abra seu navegador (Chrome, Firefox, Safari, Edge)
2. Acesse: https://bfukumori.github.io/fiap-agro-ia
3. Você verá a tela inicial

### 2. Carregar o Modelo IA

```
┌─────────────────────────────────────────┐
│ 🌿 Agro IA                              │
│ Sistema de Detecção: Doente vs Saudável│
├─────────────────────────────────────────┤
│ 1. Inicialização                        │
│   [Carregar Modelo IA]                  │
│   Status: Modelo não carregado          │
└─────────────────────────────────────────┘
```

Clique no botão **"Carregar Modelo IA"**. Aguarde alguns segundos até o status mudar para **"Modelo Ativo"** (e ficar verde).

### 3. Fazer Upload de uma Imagem

Após o status ficar verde, clique no botão **"📸 Fazer Upload da Folha"** e selecione uma imagem da sua galeria.

A imagem deve ser:
- JPG ou PNG
- Foto de uma folha (ou muda de planta)
- Resolução razoável (mínimo 300x300 pixels)
- Bem iluminada

### 4. Ver o Resultado

O sistema analisará a imagem e exibirá:

```
✅ Saudável (92.45%)
    ou
⚠️ Doente (87.63%)
```

A análise será salva automaticamente no seu histórico.

---

## 📋 Histórico de Análises

No rodapé da página, você verá o histórico de todas as imagens analisadas com:

- 📄 Nome da imagem
- ✅/⚠️ Categoria detectada
- 📊 Porcentagem de acurácia

### Exemplo

```
📄 folha_001.jpg → Saudável (92.15%)
📄 folha_002.jpg → Doente (87.63%)
📄 folha_003.jpg → Saudável (89.45%)
...
```

---

## 💾 Exportar Dados

### Opção 1: Exportar para CSV

Clique no botão **"📥 Exportar CSV"** para baixar um arquivo com todas as suas análises.

O arquivo estará em formato `.csv` e pode ser aberto em:
- Excel
- Google Sheets
- Planilhas LibreOffice
- Qualquer editor de texto

### Conteúdo do CSV

```csv
Nome da Imagem,Categoria Detectada,Acuracia
folha_001.jpg,Saudável,92.15%
folha_002.jpg,Doente,87.63%
folha_003.jpg,Saudável,89.45%
```

---

## 📤 Importar Dados

### Como Importar um CSV

1. Clique no botão **"📤 Importar CSV"**
2. Selecione um arquivo `.csv` do seu computador
3. O sistema validará o arquivo
4. Se tudo ok, clique **"Confirmar Importação"**
5. Pronto! Seus dados estarão no histórico

### Formato Esperado do CSV

O arquivo deve ter estas colunas:

```
data_hora,arquivo_imagem,categoria,acuracia
2026-04-09T10:00:00,folha_001.jpg,Saudável,0.92
2026-04-09T10:15:00,folha_002.jpg,Doente,0.87
```

### Regras Importantes

- `data_hora`: Use formato **2026-04-09T10:00:00**
- `categoria`: Use **"Saudável"** ou **"Doente"** (exatamente assim)
- `acuracia`: Use número entre **0 e 1** (ex: 0.92)
- `arquivo_imagem`: Qualquer nome de arquivo

---

## 📊 Dashboard Completo

Para gráficos e análises mais detalhadas, clique no botão **"📊 Dashboard"**.

### Seções

#### 1️⃣ Dashboard
Visualizações principais com:
- **KPI Cards** - Resumo dos dados
- **Gráficos** - 5 visualizações diferentes

#### 2️⃣ Análises
Tabela completa com todas as análises e filtros.

#### 3️⃣ Importar
Ferramenta para importar novos arquivos CSV.

#### 4️⃣ Exportar CSV
Botão para baixar todos os dados.

---

### Gráficos Disponíveis

#### 📈 Distribuição Saúde (Pizza)
Mostra o percentual de plantas saudáveis vs doentes.

```
Saudáveis: 60% (verde)
Doentes:   40% (vermelho)
```

#### 🌾 Análises por Cultura (Barras)
Quantas análises por tipo de planta (Soja, Milho, Feijão, etc).

#### 📅 Evolução Temporal (Linha)
Quantidade de análises por dia ao longo do tempo.

#### 🎯 Acurácia por Categoria (Barras)
Acurácia média do modelo para cada categoria.

#### 🎨 Distribuição Radar (Radar)
Matriz multi-dimensional de plantas vs doenças.

---

## 🔍 Filtros

No Dashboard, você pode filtrar os dados por:

- **Categoria**: Saudável / Doente
- **Data**: Período customizado
- **Cultura**: Tipo de planta
- **Acurácia**: Range de acurácia

Os gráficos atualizam em tempo real quando você muda um filtro.

---

## 💡 Dicas e Truques

### Dica 1: Máxima Qualidade de Análise

- Fotografe em boa iluminação
- Coloque a folha em contraste (fundo branco)
- Tire foto perpendicular à folha
- Certifique-se de que a folha está nítida

### Dica 2: Organizar Dados

- Dê nomes significativos aos arquivos (ex: `soja_campo1_20260409.jpg`)
- Inclua data e localização
- Mantenha backup dos CSVs

### Dica 3: Usar em Campo

- Abra em seu smartphone
- Não precisa de internet (funciona offline após carregar modelo)
- Sincronize dados em casa

### Dica 4: Análises em Lote

1. Tire várias fotos
2. No fim do dia, faça upload de todas
3. Exporte para arquivo CSV
4. Compartilhe com agrônomo

---

## ⚙️ Configurações

### Browser Necessário

- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅
- Opera ✅

**Mínimo:** Qualquer navegador moderno (de 2020+)

### Dispositivos

- ✅ Computador (Windows, Mac, Linux)
- ✅ Tablet (iPad, Android)
- ✅ Smartphone (iOS, Android)

**Recomendado:** Desktop para melhor experiência

### Armazenamento

- Limite de dados: ~50MB local
- Sem necessidade de internet (após instância feita)
- Dados salvos no seu dispositivo

---

## 🆘 Troubleshooting

### Problema: "Modelo não carrega"

**Solução:**
1. Verifique conexão com internet
2. Aguarde 10 segundos
3. Recarregue a página (F5)
4. Tente em outro navegador

### Problema: "Análise muito lenta"

**Solução:**
1. Redimensione a imagem (máximo 1MB)
2. Feche outras abas
3. Restart do navegador
4. Tente em PC ao invés de smartphone

### Problema: "Histórico desapareceu"

**Solução:**
1. Dados estão salvos - recarregue página
2. Se não aparecer, verifique console (F12)
3. Como último recurso, importe um CSV anterior

### Problema: "Não consigo importar CSV"

**Solução:**
1. Verifique se arquivo é `.csv` (não `.xlsx`)
2. Confirme o formato das colunas
3. Tente salvar Excel como CSV (Arquivo → Salvar Como)
4. Verifique se `categoria` é exatamente "Saudável" ou "Doente"

### Problema: "Gráficos não aparecem"

**Solução:**
1. Aguarde carregamento completo
2. Verifique console (F12) para erros
3. Limpe cache (Ctrl+Shift+Del)
4. Tente recarregar (F5)

---

## 📞 Ajuda

### FAQ

**P: Preciso de login?**
R: Não! Tudo é local no seu dispositivo.

**P: Meus dados são transmitidos?**
R: Não. Tudo é processado no seu navegador. Zero transmissão.

**P: Funciona sem internet?**
R: Após carregar o modelo, sim. Não precisa de conexão.

**P: Posso instalar no meu computador?**
R: Sim! Baixe os arquivos e abra `index.html` localmente.

**P: Como diferenciar Saudável de Doente?**
R: O modelo é treinado para reconhecer padrões de doenças. Valores altos (>80%) são mais confiáveis.

**P: Funciona em iphone?**
R: Sim! Safari no iOS suporta tudo perfeitamente.

---

## 🎓 Informações Técnicas

### Como Funciona

1. **Carregar Modelo** - Baixa arquivo do TensorFlow.js (~15MB)
2. **Upload Imagem** - Você seleciona arquivo local
3. **Análise** - Seu navegador processa a imagem
4. **Resultado** - Modelo prediz categoria e confiança
5. **Armazenamento** - Dados salvos no IndexedDB (local)

### Modelo de IA

- **Plataforma:** Google Teachable Machine
- **Técnica:** Transfer Learning (MobileNet)
- **Classes:** 2 (Saudável, Doente)
- **Acurácia Média:** ~87%

### Armazenamento

- **Local:** Seu navegador (IndexedDB)
- **Capacidade:** ~50MB
- **Privacidade:** 100% local
- **Persistência:** Dados salvos permanentemente

---

## 📚 Recursos Adicionais

### Links Úteis

- **GitHub:** https://github.com/bfukumori/fiap-agro-ia
- **Documentação:** `/docs/` (no repositório)
- **Testes:** `/tests/fase-1-tests.html`

### Versões

- **v1.0** (Atual) - Análise + Dashboard + CSV
- **v1.1** (Planejado) - Backend + Usuários
- **v2.0** (Planejado) - Mobile app nativa

---

## ✅ Checklist de Uso

- [ ] Abri a página inicial
- [ ] Carreguei o modelo IA
- [ ] Analisei minha primeira imagem
- [ ] Exportei para CSV
- [ ] Acessei o Dashboard
- [ ] Visualizei os gráficos
- [ ] Testei importar dados

**Se marcou tudo → Parabéns! Está pronto para usar! 🎉**

---

## 💬 Feedback

Se tem sugestões ou encontrou um problema:

1. Abra um **GitHub Issue**
2. Descreva claramente o problema
3. Inclua prints se possível
4. Obrigado!

---

## 🙏 Créditos

**Desenvolvimento:** GitHub Copilot + FIAP  
**Modelo IA:** Google Teachable Machine  
**Framework:** TensorFlow.js  
**Dashboard:** Chart.js  

---

**Versão:** 1.0  
**Última Atualização:** 09/04/2026  
**Status:** ✅ Ativo e Funcional

**Aproveite o Agro IA! 🌾**
