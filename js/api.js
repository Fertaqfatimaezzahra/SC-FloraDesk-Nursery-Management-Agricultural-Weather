const PLANTS_URL = ' http://localhost:3000/';
export async function request(methode,route,body=null){
  const option ={
    method : methode ,
    headers: {
      "Content-type" : "application/json"
    }
  }

  if(body!== null){
    option.body =  JSON.stringify(body)
  }
  const response = await fetch(`${PLANTS_URL}${route}`,option)
  if(!response.ok){
    throw new Error(` connexion failed : ${response.status}`)
  }
  if(methode === "DELETE"){
    return null ;
  }
  return response.json();
}

//// katjib tous les plants fi route 
export async function getplants(route){
  const data = await request("GET",route);
  return data ;
} 


////kan3TIWHA ID KATJIB LINA DATA MNE API

export async function getPlantById(id){
const plantobjet = await request("GET",`plants/${id}`);
return plantobjet;

}

export async function uploadPlant(body) {
  await request("POST","plants",body)
  
}

export async function updateplant(body,id) {
  await request("PUT",`plants/${id}`,body)
  
}


export async function CheckNameUsed(name){
  const data = await getplants("plants");
   for(let plant of data){
       if(plant.name === name){
         return false ;  
       }
   }
  return  true;

}


export async function deletePlant(id) {
  await request("DELETE",`plants/${id}`)
}