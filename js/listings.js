// JavaScript to generate 150 cycling-related ads

document.addEventListener("DOMContentLoaded", function () {
  const adsContainer = document.getElementById("ads-container");

  // Array of cycling-related items for ads (only bikes and bike parts/accessories)
  const cyclingItems = [
    "Bicicleta de Montanha",
    "Bicicleta de Estrada",
    "Bicicleta Elétrica",
    "Capacete de Ciclismo",
    "Luvas de Ciclismo",
    "Sapatilhas de Ciclismo",
    "Óculos de Sol para Ciclismo",
    "Garrafa de Água para Bicicleta",
    "Bomba de Ar Portátil",
    "Kit de Reparo de Pneu",
    "Cadeado para Bicicleta",
    "Farol de Bicicleta",
    "Sinalizador de Bicicleta",
    "Suporte para Celular na Bicicleta",
    "Bolsa de Selim",
    "Porta-Garrafa",
    "Pedais de Clipe",
    "Corrente de Bicicleta",
    "Cassete de Bicicleta",
    "Freios a Disco",
    "Suspensão Dianteira",
    "Guidão Aero",
    "Selim Ergonômico",
    "Roda de Carbono",
    "Pneu Tubeless",
    "Bicicleta Infantil",
    "Bicicleta Dobrável",
  ];

  // Array of available images
  const images = [
    "../images/1739815316.jpeg",
    "../images/WhatsAppImage2023-02-02at20.51.19_5.webp",
    "../images/D_NQ_NP_958480-MLB83607968848_042025-O.webp",
  ];

  // Array of states
  const states = [
    "Acre",
    "Alagoas",
    "Amapá",
    "Amazonas",
    "Bahia",
    "Ceará",
    "Distrito Federal",
    "Espírito Santo",
    "Goiás",
    "Maranhão",
    "Mato Grosso",
    "Mato Grosso do Sul",
    "Minas Gerais",
    "Pará",
    "Paraíba",
    "Paraná",
    "Pernambuco",
    "Piauí",
    "Rio de Janeiro",
    "Rio Grande do Norte",
    "Rio Grande do Sul",
    "Rondônia",
    "Roraima",
    "Santa Catarina",
    "São Paulo",
    "Sergipe",
    "Tocantins",
  ];

  // Generate 3 ads without photos
  for (let i = 0; i < 3; i++) {
    const item = cyclingItems[i % cyclingItems.length];
    const price = Math.floor(Math.random() * 500) + 50; // Random price between 50 and 550
    const description = `Produto de ciclismo: ${item}. Em excelente estado.`;
    const state = states[Math.floor(Math.random() * states.length)]; // Random state

    const adCard = `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">${item}</h5>
            <p class="card-text">${description}</p>
            <p class="card-text"><strong>R$ ${price}</strong></p>
            <p class="card-text">Estado: ${state}</p>
            <a href="#" class="btn btn-primary">Ver Detalhes</a>
          </div>
        </div>
      </div>
    `;

    adsContainer.innerHTML += adCard;
  }

  // Generate states list with ad counts
  const statesList = document.getElementById("states-list");
  states.forEach((state) => {
    const count = Math.floor(Math.random() * 50) + 1; // Random count between 1 and 50
    const stateItem = `<p>${state}: ${count} anúncios</p>`;
    statesList.innerHTML += stateItem;
  });
});
