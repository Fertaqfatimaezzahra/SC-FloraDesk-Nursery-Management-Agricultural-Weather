import { fetchPlants } from './api.js';
import { DEFAULT_IMAGE, renderCards, renderKPIs,renderInventoryLoading, renderInventoryError,} from './render.js';
import { validateplant , showformerror , clearformerror } from './validation.js'

// State : le tableau des plantes en mémoire
let plants = [];
const nomPlant = document.querySelector('#nom');
const categoryPlant = document.querySelector('#categorie');
const expositionPlant = document.querySelector('#exposition');
const quantityPlant = document.querySelector('#quantite');
const prixPlant = document.querySelector('#prix');
const imagePlant = document.querySelector('#image');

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

function validateplant(){
  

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