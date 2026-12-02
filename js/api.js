
const PLANTS_URL = './plants.json';

async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`);
  }
  return response.json();
}

export async function fetchPlants() {
  const data = await getJSON(PLANTS_URL);
  return data.plants;
}