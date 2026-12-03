import { getplants } from './api.js';
// import { validateplant , showformerror , clearformerror } from './validation.js'
import { affichageplants,showError } from './ui.js';

let plants = [];
const nomPlant = document.querySelector('#nom');
const categoryPlant = document.querySelector('#categorie');
const expositionPlant = document.querySelector('#exposition');
const quantityPlant = document.querySelector('#quantite');
const prixPlant = document.querySelector('#prix');
const imagePlant = document.querySelector('#image');
const grid = document.querySelector("#grille-plantes")

try{
   plants = await getplants("plants");
}catch{
   showError("plant introvable")
  
}
console.log(plants)

affichageplants(grid,plants)