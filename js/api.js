
const PLANTS_URL = './plants.json';

 export async function fetchPlants() {
  const response = await fetch(PLANTS_URL);
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`);
  }
  console.log(response)
  const data= await response.json();
  return data.plants
}

