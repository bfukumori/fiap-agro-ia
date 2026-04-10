/**
 * src/components/imageGallery.js
 * Gerenciador de galeria de imagens
 */

class ImageGallery {
  constructor(containerId = 'imageGallery') {
    this.containerId = containerId;
    this.images = [];
    this.selectedImage = null;
  }

  /**
   * Carrega imagens de análises (simuladas com data URLs)
   * @param {Array} analises - Array de análises
   */
  loadFromAnalises(analises) {
    // Como não temos imagens reais armazenadas, criar placeholders
    this.images = analises.map((a, idx) => ({
      id: a.id,
      nome: a.nomeArquivo,
      categoria: a.categoria,
      acuracia: a.acuracia,
      confianca: a.confianca,
      timestamp: a.timestamp,
      cultura: a.cultura,
      // Usar cor como placeholder baseado em categoria
      placeholder: a.categoria === 'Saudável' 
        ? 'linear-gradient(135deg, #10b981, #059669)'
        : 'linear-gradient(135deg, #dc2626, #991b1b)'
    }));
  }

  /**
   * Renderiza galeria no HTML
   */
  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    if (this.images.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: #9ca3af;">Nenhuma imagem disponível</p>';
      return;
    }

    const html = `
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px;">
        ${this.images.map((img, idx) => `
          <div style="
            background: ${img.placeholder};
            border-radius: 8px;
            padding: 12px;
            cursor: pointer;
            color: white;
            transition: all 0.2s;
            border: 2px solid transparent;
          " 
          onmouseover="this.style.borderColor='white'; this.style.transform='scale(1.05)'"
          onmouseout="this.style.borderColor='transparent'; this.style.transform='scale(1)'"
          onclick="showImageDetails('${img.id}')">
            <div style="font-size: 2em; text-align: center; margin-bottom: 8px;">
              ${img.categoria === 'Saudável' ? '✅' : '⚠️'}
            </div>
            <p style="font-size: 0.8em; margin: 4px 0; font-weight: 600;">${img.nome.substring(0, 15)}</p>
            <p style="font-size: 0.75em; margin: 2px 0; opacity: 0.9;">${img.confianca}</p>
          </div>
        `).join('')}
      </div>
    `;

    container.innerHTML = html;
  }

  /**
   * Obtém imagem por ID
   * @param {string} id - ID da análise
   * @returns {Object} Dados da imagem
   */
  getImageById(id) {
    return this.images.find(img => img.id === id);
  }

  /**
   * Limpa a galeria
   */
  clear() {
    this.images = [];
    this.selectedImage = null;
  }
}

// Criar instância global
const imageGallery = new ImageGallery('imageGallery');

// Função auxiliar
function showImageDetails(imageId) {
  const img = imageGallery.getImageById(imageId);
  if (img) {
    alert(`
📷 Imagem: ${img.nome}
📊 Categoria: ${img.categoria}
✓ Acurácia: ${img.confianca}
🌾 Cultura: ${img.cultura || 'N/A'}
📅 Data: ${new Date(img.timestamp).toLocaleString('pt-BR')}
    `);
  }
}

// Exportar
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ImageGallery, imageGallery };
}
