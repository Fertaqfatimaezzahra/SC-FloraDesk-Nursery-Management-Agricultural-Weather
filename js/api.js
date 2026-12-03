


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


export async function getplants(route){
  const data = await request("GET",route);
  return data ;
} 

export async function uploadPlant(body) {
  await request("POST","plants",body)
  
}

