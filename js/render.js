// Tout l'affichage (DOM) de l'application
const CRITICAL_STOCK = 5;
export const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=600&q=80';

const grid = document.querySelector('#grille-plantes');
const emptyState = document.querySelector('#etat-vide');
const kpiReferences = document.querySelector('#kpi-references');
const kpiQuantity = document.querySelector('#kpi-quantite');
const kpiValue = document.querySelector('#kpi-valeur');
const criticalAlert = document.querySelector('#alerte-critique');
const criticalAlertText = document.querySelector('#alerte-critique-texte');

// ---------- Helpers ----------
export function isCritical(plant) {
  return plant.quantity <= CRITICAL_STOCK;
}

function formatNumber(number) {
  return number.toLocaleString('fr-FR');
}

// Empêche d'injecter du HTML via le nom d'une plante
function escapeHTML(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// ---------- Calculs KPIs (reduce / filter) ----------
export function computeKPIs(plants) {
  return {
    references: plants.filter((plant) => plant.quantity > 0).length,
    quantity: plants.reduce((sum, plant) => sum + plant.quantity, 0),
    value: plants.reduce((sum, plant) => sum + plant.quantity * plant.price, 0),
    critical: plants.filter(isCritical).length,
  };
}

// ---------- Cartes ----------
function createCard(plant) {
  const critical = isCritical(plant);
  const name = escapeHTML(plant.name);

  return `
    <article class="relative overflow-hidden rounded-2xl border ${critical ? 'border-red-200' : 'border-sand'} bg-white transition hover:-translate-y-1 hover:shadow-lg">
      ${critical ? '<span class="absolute right-3 top-3 rounded-full bg-clay px-3 py-1 text-xs text-white">Stock critique</span>' : ''}
      <img src="${escapeHTML(plant.image || DEFAULT_IMAGE)}" alt="${name}" class="h-48 w-full object-cover" loading="lazy">
      <div class="p-5">
        <p class="text-xs text-gold">${escapeHTML(plant.category)}</p>
        <h3 class="font-serif text-xl text-forest">${name}</h3>
        <p class="text-sm italic text-gray-500">${escapeHTML(plant.scientificName)}</p>
        <div class="mt-4 flex justify-between text-sm">
          <span class="${critical ? 'text-clay' : 'text-gray-500'}">${plant.quantity} en stock</span>
          <strong>${formatNumber(plant.price)} DH</strong>
        </div>
        <div class="mt-4 flex gap-2">
          <button type="button" data-action="edit" data-id="${plant.id}"
                  class="flex-1 rounded-full border border-sand py-1.5 text-center text-sm hover:bg-sage">
            <i class="ti ti-pencil"></i> Modifier
          </button>
          <button type="button" data-action="delete" data-id="${plant.id}"
                  class="rounded-full border border-sand px-3 py-1.5 text-sm text-clay hover:bg-red-50"
                  aria-label="Supprimer ${name}">
            <i class="ti ti-trash"></i>
          </button>
        </div>
      </div>
    </article>`;
}

export function renderCards(plants) {
  grid.innerHTML = plants.map(createCard).join('');
  emptyState.classList.toggle('hidden', plants.length > 0);
}

// ---------- KPIs + alerte ----------
export function renderKPIs(plants) {
  const kpis = computeKPIs(plants);

  kpiReferences.textContent = formatNumber(kpis.references);
  kpiQuantity.textContent = formatNumber(kpis.quantity);
  kpiValue.textContent = formatNumber(kpis.value);

  criticalAlert.classList.toggle('hidden', kpis.critical === 0);
  const plural = kpis.critical > 1;
  criticalAlertText.innerHTML =
    `<strong>${kpis.critical} plante${plural ? 's' : ''}</strong> ${plural ? 'sont' : 'est'} en stock critique (5 unités ou moins).`;
}

// ---------- États de l'inventaire ----------
export function renderInventoryLoading() {
  emptyState.classList.add('hidden');
  grid.innerHTML = `
    <p class="col-span-full text-center text-gray-500">
      <i class="ti ti-loader-2 animate-spin"></i> Chargement de l'inventaire…
    </p>`;
}

export function renderInventoryError() {
  emptyState.classList.add('hidden');
  grid.innerHTML = `
    <p class="col-span-full rounded-2xl bg-red-50 p-6 text-center text-clay">
      <i class="ti ti-alert-circle"></i> Impossible de charger l'inventaire. Réessayez plus tard.
    </p>`;
}