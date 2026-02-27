const state = {
  parties: [],
  selectedParty: null,
};

const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2601-FTB-CT-WEB-PT";
const API_URL = `${BASE}${COHORT}/events`;


async function fetchParties() {
  try {
    const response = await fetch(API_URL);
    const json = await response.json();
    
    
    if (!json.success) throw new Error(json.error.message);
    state.parties = json.data;
    
    render();
  } catch (error) {
    console.error("Fetch Parties Error:", error);
  }
}

async function fetchSingleParty(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const json = await response.json();
    
    if (!json.success) throw new Error(json.error.message);
    state.selectedParty = json.data;
    
    render();
  } catch (error) {
    console.error("Fetch Single Party Error:", error);
  }
}


function PartyListItem(party) {
  const $li = document.createElement("li");
  $li.innerHTML = `<strong>${party.name}</strong>`;
  $li.style.cursor = "pointer";
  $li.style.padding = "5px";
  
  $li.addEventListener("click", () => fetchSingleParty(party.id));
  return $li;
}

function PartyDetails() {
  const $container = document.createElement("div");

  if (!state.selectedParty) {
    $container.innerHTML = `<p><em>Please select a party to see more details.</em></p>`;
    return $container;
  }

  const { name, id, date, location, description } = state.selectedParty;
  $container.innerHTML = `
    <div style="border: 1px solid #ccc; padding: 1rem; margin-top: 1rem;">
      <h2>${name}</h2>
      <p><strong>ID:</strong> ${id}</p>
      <p><strong>Date:</strong> ${new Date(date).toLocaleString()}</p>
      <p><strong>Location:</strong> ${location}</p>
      <p><strong>Description:</strong> ${description}</p>
    </div>
  `;
  return $container;
}


function render() {
  const root = document.querySelector("#root") || document.body;
  root.innerHTML = ""; 

  const $header = document.createElement("h1");
  $header.textContent = "Party Planner App";

  const $partyList = document.createElement("ul");
  const $items = state.parties.map(party => PartyListItem(party));
  $partyList.replaceChildren(...$items);

  root.append($header, $partyList, PartyDetails());
}


async function init() {
  await fetchParties();
}

init();

function render() {
  const root = document.querySelector("#root") || document.body;
  root.innerHTML = ""; 

  const $header = document.createElement("h1");
  $header.textContent = "Party Planner";

  const $main = document.createElement("main");

  const $listColumn = document.createElement("div");
  const $listTitle = document.createElement("h2");
  $listTitle.textContent = "Upcoming Parties";
  
  const $partyList = document.createElement("ul");
  const $items = state.parties.map(party => PartyListItem(party));
  $partyList.replaceChildren(...$items);
  
  $listColumn.append($listTitle, $partyList);

  const $detailsColumn = document.createElement("section");
  const $detailsTitle = document.createElement("h2");
  $detailsTitle.textContent = "Party Details";
  
  $detailsColumn.append($detailsTitle, PartyDetails());

  $main.append($listColumn, $detailsColumn);
  root.append($header, $main);
}
