import { getplants ,uploadPlant } from './api.js';
import { affichageplants,showError } from './ui.js';
import { regexvalidation } from './validation.js';

let plants = [];
const grid = document.querySelector("#grille-plantes");
const form = document.querySelector("#form-plante");
const btnSumbit = document.querySelector("#submit");
const btnajouter = document.querySelector("#btn-ajouter")
const dialogue = document.querySelector("#modal-plante")
const btnFermer = document.querySelector("#btn-fermer")
try{
   plants = await getplants("plants");
}catch{
   showError("plant introvable",grid)
  
}

affichageplants(grid,plants)
//=================
//    check regex and active submit
//================

form.addEventListener("input" , event => {
   const type = event.target.id 
   const value = event.target.value
const messageError = document.querySelector(`#erreur-${type}`)


const CHECK = regexvalidation(type,value.trim())
if(CHECK === false){
  messageError.classList.remove("hidden") ; 
}else{
  messageError.classList.add("hidden") ; 
   
}
let finalchecker = false;
const list = ["nom","quantite","exposition","prix","categorie"]
for(let inputtype of list){
const input = document.querySelector(`#${inputtype}`).value; // hadi fiha value dial type jdid 7it loop kador odik value lwla fiha value 9dima
 const checkinput = regexvalidation(inputtype, input )
 if(checkinput===true){
   finalchecker=true;
 }else{
   finalchecker = false;
   break;
 }
}

if(finalchecker===true){
  btnSumbit.disabled = false
}else{
   btnSumbit.disabled = true
}
}) 
///////////////affichage dialoge
 btnajouter.addEventListener("click" , event =>{
     dialogue.showModal()
 } )
  btnFermer.addEventListener("click" , event =>{
     dialogue.close()
 } )


/////////////////////////////form submit
form.addEventListener("submit",async event => {
    event.preventDefault();
    const plantinfo = {
id: `plt-${Date.now()}`,
name: form.querySelector("#nom").value,
scientificName: "",
category: form.querySelector("#categorie").value,
exposition:  form.querySelector("#exposition").value,
watering: "",
quantity:  Number(form.querySelector("#quantite").value),
price: Number(form.querySelector("#prix").value),
image:  form.querySelector("#image").value  || "https://placehold.co/600x400/EEF3EF/1F3B2D/png?text=Image+indisponible&font=playfair-display"
 }
try{
  await uploadPlant(plantinfo)

}catch{
    showError("load failed", grid);
}
 dialogue.close()
try{
   plants = await getplants("plants");
}catch{
   showError("plant introvable",grid)
  
}

affichageplants(grid,plants)

})
//////////





