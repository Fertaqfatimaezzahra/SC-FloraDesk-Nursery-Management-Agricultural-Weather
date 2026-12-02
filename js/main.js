import { fetchPlants } from './api.js';
import {
  DEFAULT_IMAGE,
  renderCards,
  renderKPIs,
  renderInventoryLoading,
  renderInventoryError,
} from './render.js';
// import { validateplant , show
// }

// State : le tableau des plantes en mémoire
let plants = [];

function render() {
  renderCards(plants);
  renderKPIs(plants);
}

// Si une image ne charge pas, on met une image par défaut
function setupImageFallback() {
  document.querySelector('#grille-plantes').addEventListener('error', (event) => {
    const img = event.target;
    if (img.tagName === 'IMG' && img.src !== DEFAULT_IMAGE) {
      img.src = DEFAULT_IMAGE;
    }
  }, true); // true = capture, car l'événement "error" ne remonte pas
}

async function init() {
  setupImageFallback();
  renderInventoryLoading();

  try {
    plants = await fetchPlants();
    render();
  } catch (error) {
    console.error('Chargement de plants.json impossible :', error);
    renderInventoryError();
  }
}

init();