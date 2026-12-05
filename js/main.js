import { getplants , uploadPlant, getPlantById, updateplant , CheckNameUsed, deletePlant} from './api.js';
import { affichageplants,showError } from './ui.js';
import { regexvalidation } from './validation.js';

let plants = [];
const grid = document.querySelector("#grille-plantes");
const form = document.querySelector("#form-plante");
const btnSumbit = document.querySelector("#submit");
const btnajouter = document.querySelector("#btn-ajouter")
const dialogue = document.querySelector("#modal-plante")
const btnFermer = document.querySelector("#btn-fermer")


const inputName = document.querySelector("#nom");
const inputCategorie = document.querySelector("#categorie");
const inputExposition = document.querySelector("#exposition");
const inputPrix = document.querySelector("#prix");
const inputQuantite = document.querySelector("#quantite");
const inputImage = document.querySelector("#image");
const dialogueDelete = document.querySelector("#dialog-confirmation")



try{
   plants = await getplants("plants");
}catch{
   showError("plant introvable",grid)
  
}
affichageplants(grid,plants)


//=================
//    check regex and active submit
//================

form.addEventListener("input" , async event => {
   const type = event.target.id 
   const value = event.target.value
const messageError = document.querySelector(`#erreur-${type}`)
const messageErrorExisist = document.querySelector("#erreur-nomExist")

const CHECK = regexvalidation(type,value.trim())
if(CHECK === false){
  messageError.classList.remove("hidden") ; 
}else{
  messageError.classList.add("hidden") ; 
   
}
if( type === "nom" && btnSumbit.dataset.action === "submit"){
  

if(await CheckNameUsed(value)){

messageErrorExisist.classList.add("hidden") 

btnSumbit.disabled = false
 
}else{
  messageErrorExisist.classList.remove("hidden") 
  btnSumbit.disabled = true 
  return ; //kankhorjo mne function bach maykmlch submit
}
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


///////////////affichage dialogUe

 btnajouter.addEventListener("click" , event =>{
   btnSumbit.dataset.submit = "submit"
   
     dialogue.showModal()
 } )
  btnFermer.addEventListener("click" , event =>{
     dialogue.close()
     form.reset()
 } )


/////////////////////////////form submit

let plantId = ""

form.addEventListener("submit",async event => {
  
    event.preventDefault();
    if(btnSumbit.dataset.submit ==="submit"){
      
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

 }else if(btnSumbit.dataset.submit === "edit" ){
  

   const plantinfoModifier = {
   id: `${plantId}`,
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
  await updateplant(plantinfoModifier, plantId)

}catch{
    showError("load failed", grid);
}
 dialogue.close()
try{
   plants = await getplants("plants");
}catch{
   showError("plant introvable",grid)
  
}


 }

affichageplants(grid,plants)

})



//////////Modifie function

grid.addEventListener("click", async event => {
   const eventTarget = event.target.closest('[data-action="edit"]')
  
  if(!eventTarget){
   return ; 
  }

  dialogue.showModal();
  plantId = eventTarget.id
   const plant = await  getPlantById(plantId);
       inputName.value = plant.name;
       inputCategorie.value = plant.category;
       inputExposition.value = plant.exposition;
       inputPrix.value = plant.price;
       inputQuantite.value = plant.quantity;
       inputImage.value = plant.image;
   
    btnSumbit.dataset.submit = "edit"

})

////// delete 

grid.addEventListener("click", async event =>{
    const deleteEvent = event.target.closest('[data-action="delete"]') ;
    if(!deleteEvent){
      return;
    }
    const deleteId = deleteEvent.id
     dialogueDelete.showModal();

     const btnDelete = document.querySelector("#btn-confirmer-suppression");
     const btnAnnuler = document.querySelector("#btn-annuler-suppression");
 btnDelete.addEventListener("click" ,async event=>{

    try{
await deletePlant(deleteId)

}catch{
    showError("delete failed", grid);
}

try{
   plants = await getplants("plants");
}catch{
   showError("plant introvable",grid)
}
affichageplants(grid,plants)
   
  })

btnAnnuler.addEventListener("click",async event => {
 dialogueDelete.close();
 return
})

})

