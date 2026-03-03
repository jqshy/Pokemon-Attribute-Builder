const pokemonCache = {};
const input = document.getElementById('pokemon-input');
const searchBtn = document.getElementById('search-btn');
const pokeCard = document.getElementById('poke-card');
const teamContainer = document.getElementById('team-container');

searchBtn.addEventListener('click', async () => {
    const query = input.value.toLowerCase().trim();
    if (!query) return;

    // Check cache first
    if (pokemonCache[query]) {
        displayPokemon(pokemonCache[query]);
    } else {
        fetchPokemon(query);
    }
});
async function fetchPokemon(nameOrId) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`);
        if (!response.ok) throw new Error("Pokemon not found!");
        
        const data = await response.json();
        
        pokemonCache[nameOrId] = data;
        
        displayPokemon(data);
    } catch (error) {
        alert(error.message);
    }
}
function displayPokemon(data) {
    pokeCard.classList.remove('hidden');
    
    document.getElementById('poke-name').innerText = data.name.toUpperCase();
    document.getElementById('poke-img').src = data.sprites.front_default;
    
    const cryAudio = document.getElementById('poke-cry');
    cryAudio.src = data.cries.latest || data.cries.legacy;

    const dropdowns = document.querySelectorAll('.move-menu');
    dropdowns.forEach(select => {
        select.innerHTML = ""; 
        data.moves.forEach(moveEntry => {
            const opt = document.createElement('option');
            opt.value = moveEntry.move.name;
            opt.innerText = moveEntry.move.name;
            select.appendChild(opt);
        });
    });
}
document.getElementById('add-team-btn').addEventListener('click', () => {
    const name = document.getElementById('poke-name').innerText;
    const imgUrl = document.getElementById('poke-img').src;
    const m1 = document.getElementById('move-1').value;
    const m2 = document.getElementById('move-2').value;
    const m3 = document.getElementById('move-3').value;
    const m4 = document.getElementById('move-4').value;

    const memberDiv = document.createElement('div');
    memberDiv.className = 'team-member';
    memberDiv.innerHTML = `
        <h3>${name}</h3>
        <img src="${imgUrl}">
        <ul style="text-align:left">
            <li>${m1}</li>
            <li>${m2}</li>
            <li>${m3}</li>
            <li>${m4}</li>
        </ul>
    `;
    teamContainer.appendChild(memberDiv);
});