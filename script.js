const URL = 'https://teachablemachine.withgoogle.com/models/WeoVHFjrQ/';
let model, maxPredictions;
let scanHistory = [];

// Inicializar DataManager quando página carrega
document.addEventListener('DOMContentLoaded', async () => {
  try {
    await dataManager.init();
    console.log('✓ Sistema de persistência iniciado');
    
    // Carregar histórico do banco de dados
    const analises = dataManager.getAllAnalises();
    if (analises.length > 0) {
      scanHistory = analises.map(a => ({
        imagem: a.nomeArquivo,
        categoria: a.categoria,
        acuracia: a.confianca
      }));
      atualizarHistorico();
    }
  } catch (error) {
    console.error('Erro ao inicializar DataManager:', error);
  }
});

async function loadModel() {
  const statusEl = document.getElementById('status');
  statusEl.innerText = 'Carregando...';
  statusEl.className = 'status-badge status-pending';

  const modelURL = URL + 'model.json';
  const metadataURL = URL + 'metadata.json';

  try {
    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();

    statusEl.innerText = 'Modelo Ativo';
    statusEl.className = 'status-badge status-success';

    document.getElementById('imageUpload').disabled = false;
    const labelUpload = document.getElementById('labelUpload');
    labelUpload.style.pointerEvents = 'auto';
    labelUpload.style.opacity = '1';

    document.getElementById('btnLoad').disabled = true;
    document.getElementById('btnLoad').innerText = 'Modelo Carregado';
  } catch (error) {
    statusEl.innerText = 'Erro ao carregar';
    console.error('Erro ao carregar o modelo:', error);
  }
}

async function predictImage(event) {
  const file = event.target.files[0];
  if (!file) return;

  const imgElement = document.getElementById('image-preview');
  imgElement.src = window.URL.createObjectURL(file);
  imgElement.style.display = 'block';

  document.getElementById('result-text').innerText = 'Analisando...';

  imgElement.onload = async () => {
    const prediction = await model.predict(imgElement);

    let bestPrediction = prediction[0];
    for (let i = 1; i < maxPredictions; i++) {
      if (prediction[i].probability > bestPrediction.probability) {
        bestPrediction = prediction[i];
      }
    }

    const classDetectada = bestPrediction.className;
    const acuracia = (bestPrediction.probability * 100).toFixed(2);

    const resultColor = classDetectada.toLowerCase().includes('doente')
      ? '#dc2626'
      : '#059669';

    document.getElementById('result-text').innerHTML =
      `<span style="color: ${resultColor};">${classDetectada}</span> (${acuracia}%)`;

    scanHistory.push({
      imagem: file.name,
      categoria: classDetectada,
      acuracia: acuracia + '%',
    });

    // Persistir análise no banco de dados
    try {
      await dataManager.addAnalise({
        nomeArquivo: file.name,
        categoria: classDetectada,
        acuracia: parseFloat(acuracia) / 100,
        confianca: acuracia + '%'
      });
      console.log('✓ Análise persistida com sucesso');
    } catch (error) {
      console.error('Erro ao persistir análise:', error);
    }

    atualizarHistorico();
    document.getElementById('btnExport').disabled = false;
  };
}

function atualizarHistorico() {
  const logDiv = document.getElementById('history-log');
  logDiv.innerHTML = scanHistory
    .map(
      (item) =>
        `<p>📄 <b>${item.imagem}</b> &rarr; ${item.categoria} <span style="color: #6b7280; font-size: 0.8em;">(${item.acuracia})</span></p>`,
    )
    .join('');
}

function exportCSV() {
  if (scanHistory.length === 0) {
    alert('Nenhum dado para exportar.');
    return;
  }

  let csvContent = 'data:text/csv;charset=utf-8,';
  csvContent += 'Nome da Imagem,Categoria Detectada,Acuracia\n';

  scanHistory.forEach(function (rowArray) {
    let row = `${rowArray.imagem},${rowArray.categoria},${rowArray.acuracia}`;
    csvContent += row + '\r\n';
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', 'relatorio_agro_ia.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
// FASE 2: Importar CSV
async function importarCSV() {
  try {
    const resultado = await csvService.showImportDialog();
    
    const message = `
✓ Arquivo processado
  Válidas: ${resultado.validas.length}
  Inválidas: ${resultado.invalidas.length}
  
Deseja importar os registros válidos?`;

    if (confirm(message)) {
      const importResult = await dataManager.importFromJSON(resultado.validas);
      atualizarHistorico();
      document.getElementById('btnExport').disabled = false;
      alert(`✓ Importação concluída!\n  ${importResult.sucessos} registros importados`);
    }
  } catch (error) {
    alert(`✗ Erro ao importar: ${error.message}`);
  }
}

// FASE 3: Abrir Dashboard
function abrirDashboard() {
  window.location.href = 'pages/dashboard.html';
}