import { getplants } from './api.js';
// import { regexvalidation , showformerror , clearformerror } from './validation.js'
import { affichageplants,showError } from './ui.js';
import { regexvalidation } from './validation.js';

let plants = [];
const nomPlant = document.querySelector('#nom');
const categoryPlant = document.querySelector('#categorie');
const expositionPlant = document.querySelector('#exposition');
const quantityPlant = document.querySelector('#quantite');
const prixPlant = document.querySelector('#prix');
const imagePlant = document.querySelector('#image');
const grid = document.querySelector("#grille-plantes")
const form = document.querySelector("#form-plante")

try{
   plants = await getplants("plants");
}catch{
   showError("plant introvable",grid)
  
}
console.log(plants)

affichageplants(grid,plants)
//=================
//    ajout 
//================

form.addEventListener("input" , event => {
   const type = event.target.id 
   const value = event.target.value
   console.log(type)
const messageError = document.querySelector(`#erreur-${type}`)
if(messageError){
   console.log("done")
}

const CHECK = regexvalidation(type,value.trim())
if(CHECK === false){
  messageError.classList.remove("hidden") ; 
}else{
  messageError.classList.add("hidden") ; 
   
}

}) 





