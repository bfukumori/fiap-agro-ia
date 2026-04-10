/**
 * src/components/charts.js
 * Componentes de gráficos usando Chart.js
 * Gerencia visualizações de dados
 */

class ChartsManager {
  constructor() {
    this.charts = {};
    this.chartConfig = {
      defaultOptions: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            position: 'bottom'
          }
        }
      },
      colors: {
        saudavel: '#059669',
        doente: '#dc2626',
        primary: '#3b82f6',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444'
      }
    };
  }

  /**
   * Gráfico de Pizza - Distribuição Saúde
   * @param {string} canvasId - ID do canvas
   * @param {Object} stats - Estatísticas
   */
  createPieChart(canvasId, stats) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || typeof Chart === 'undefined') return;

    // Destruir gráfico anterior se existir
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    this.charts[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Saudáveis', 'Doentes'],
        datasets: [{
          data: [stats.saudaveis, stats.doentes],
          backgroundColor: [
            this.chartConfig.colors.saudavel,
            this.chartConfig.colors.doente
          ],
          borderColor: ['#ffffff', '#ffffff'],
          borderWidth: 2
        }]
      },
      options: {
        ...this.chartConfig.defaultOptions,
        plugins: {
          ...this.chartConfig.defaultOptions.plugins,
          tooltip: {
            callbacks: {
              label: (context) => {
                const total = stats.saudaveis + stats.doentes;
                const percentage = ((context.parsed / total) * 100).toFixed(1);
                return `${context.label}: ${context.parsed} (${percentage}%)`;
              }
            }
          }
        }
      }
    });
  }

  /**
   * Gráfico de Barras - Análises por Cultura
   * @param {string} canvasId - ID do canvas
   * @param {Array} analises - Array de análises
   */
  createCultureBarChart(canvasId, analises) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || typeof Chart === 'undefined') return;

    // Agrupar por cultura
    const culturasMap = {};
    analises.forEach(a => {
      const cultura = a.cultura || 'Não especificada';
      culturasMap[cultura] = (culturasMap[cultura] || 0) + 1;
    });

    const culturas = Object.keys(culturasMap);
    const valores = Object.values(culturasMap);

    // Destruir anterior
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    this.charts[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: culturas,
        datasets: [{
          label: 'Análises por Cultura',
          data: valores,
          backgroundColor: this.chartConfig.colors.primary,
          borderColor: this.chartConfig.colors.primary,
          borderWidth: 1
        }]
      },
      options: {
        ...this.chartConfig.defaultOptions,
        indexAxis: 'x',
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1 }
          }
        }
      }
    });
  }

  /**
   * Gráfico de Linha - Evolução Temporal
   * @param {string} canvasId - ID do canvas
   * @param {Array} analises - Array de análises
   */
  createTimelineChart(canvasId, analises) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || typeof Chart === 'undefined') return;

    // Agrupar por data (apenas data, sem hora)
    const datasMap = {};
    analises.forEach(a => {
      const data = new Date(a.timestamp).toLocaleDateString('pt-BR');
      datasMap[data] = (datasMap[data] || 0) + 1;
    });

    // Ordenar datas
    const datas = Object.keys(datasMap).sort((a, b) => {
      const [da, ma, aa] = a.split('/');
      const [db, mb, ab] = b.split('/');
      return new Date(aa, ma - 1, da) - new Date(ab, mb - 1, db);
    });

    const valores = datas.map(d => datasMap[d]);

    // Destruir anterior
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    this.charts[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: datas,
        datasets: [{
          label: 'Análises por Dia',
          data: valores,
          borderColor: this.chartConfig.colors.success,
          backgroundColor: this.chartConfig.colors.success + '20',
          tension: 0.4,
          fill: true,
          pointRadius: 5,
          pointBackgroundColor: this.chartConfig.colors.success,
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2
        }]
      },
      options: {
        ...this.chartConfig.defaultOptions,
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1 }
          }
        }
      }
    });
  }

  /**
   * Gráfico de Barras Horizontal - Acurácia por Categoria
   * @param {string} canvasId - ID do canvas
   * @param {Array} analises - Array de análises
   */
  createAccuracyChart(canvasId, analises) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || typeof Chart === 'undefined') return;

    // Calcular média por categoria
    const saudaveis = analises.filter(a => a.categoria === 'Saudável');
    const doentes = analises.filter(a => a.categoria === 'Doente');

    const mediaSaudavel = saudaveis.length > 0
      ? (saudaveis.reduce((sum, a) => sum + a.acuracia, 0) / saudaveis.length * 100).toFixed(2)
      : 0;

    const mediaDoente = doentes.length > 0
      ? (doentes.reduce((sum, a) => sum + a.acuracia, 0) / doentes.length * 100).toFixed(2)
      : 0;

    // Destruir anterior
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    this.charts[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Saudáveis', 'Doentes'],
        datasets: [{
          label: 'Acurácia Média (%)',
          data: [mediaSaudavel, mediaDoente],
          backgroundColor: [
            this.chartConfig.colors.saudavel,
            this.chartConfig.colors.doente
          ],
          borderRadius: 4
        }]
      },
      options: {
        ...this.chartConfig.defaultOptions,
        indexAxis: 'y',
        scales: {
          x: {
            beginAtZero: true,
            max: 100
          }
        }
      }
    });
  }

  /**
   * Gráfico Radar - Distribuição de Categorias por Cultura
   * @param {string} canvasId - ID do canvas
   * @param {Array} analises - Array de análises
   */
  createRadarChart(canvasId, analises) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || typeof Chart === 'undefined') return;

    // Agrupar por cultura
    const culturas = [...new Set(analises.map(a => a.cultura || 'Geral'))];
    
    const dataSaudavel = culturas.map(c => {
      const count = analises.filter(a => 
        (a.cultura || 'Geral') === c && a.categoria === 'Saudável'
      ).length;
      return count;
    });

    const dataDoente = culturas.map(c => {
      const count = analises.filter(a => 
        (a.cultura || 'Geral') === c && a.categoria === 'Doente'
      ).length;
      return count;
    });

    // Destruir anterior
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    this.charts[canvasId] = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: culturas,
        datasets: [
          {
            label: 'Saudáveis',
            data: dataSaudavel,
            borderColor: this.chartConfig.colors.saudavel,
            backgroundColor: this.chartConfig.colors.saudavel + '30',
            pointBackgroundColor: this.chartConfig.colors.saudavel
          },
          {
            label: 'Doentes',
            data: dataDoente,
            borderColor: this.chartConfig.colors.doente,
            backgroundColor: this.chartConfig.colors.doente + '30',
            pointBackgroundColor: this.chartConfig.colors.doente
          }
        ]
      },
      options: {
        ...this.chartConfig.defaultOptions,
        scales: {
          r: {
            beginAtZero: true
          }
        }
      }
    });
  }

  /**
   * Destroy all charts
   */
  destroyAll() {
    Object.values(this.charts).forEach(chart => {
      if (chart && chart.destroy) {
        chart.destroy();
      }
    });
    this.charts = {};
  }

  /**
   * Atualizar todos os gráficos com novos dados
   * @param {Array} analises - Array de análises
   * @param {Object} stats - Estatísticas
   */
  updateAllCharts(analises, stats) {
    if (document.getElementById('pieChart')) {
      this.createPieChart('pieChart', stats);
    }
    if (document.getElementById('cultureChart')) {
      this.createCultureBarChart('cultureChart', analises);
    }
    if (document.getElementById('timelineChart')) {
      this.createTimelineChart('timelineChart', analises);
    }
    if (document.getElementById('accuracyChart')) {
      this.createAccuracyChart('accuracyChart', analises);
    }
    if (document.getElementById('radarChart')) {
      this.createRadarChart('radarChart', analises);
    }
  }
}

// Criar instância global
const chartsManager = new ChartsManager();

// Exportar
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ChartsManager, chartsManager };
}
