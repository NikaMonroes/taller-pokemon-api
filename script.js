document.getElementById("searchBtn").addEventListener("click", async () => {

  // a. Obtener detalles de un Pokémon por nombre


    const name = document
        .getElementById("pokemonName")
        .value
        .toLowerCase();

    const card = document.getElementById("pokemonCard");

    if (!name) {
        alert("Ingresa un Pokémon");
        return;
    }

    try {

        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${name}`
        );

        if (!response.ok) {
            throw new Error("Pokémon no encontrado");
        }

        const data = await response.json();
//b. Obtener habilidades de un Pokémon específico
        const abilities = data.abilities
            .map(item => item.ability.name)
            .join(", ");

        card.innerHTML = `
            <h2>${data.name.toUpperCase()}</h2>

            <img
                src="${data.sprites.front_default}"
                alt="${data.name}"
            >

            <p><strong>ID:</strong> ${data.id}</p>

            <p><strong>Altura:</strong> ${data.height}</p>

            <p><strong>Peso:</strong> ${data.weight}</p>

            <p>
                <strong>Habilidades:</strong>
                ${abilities}
            </p>
        `;
        card.style.display = "block";
    } catch (error) {

        card.innerHTML = `
            <p>Pokémon no encontrado</p>
        `;
        card.style.display = "block";
    }
    console.log(card);
});




// c. Obtener información sobre un tipo específico de Pokémon (por ejemplo, agua).
async function obtenerTipo(tipo) {

  if (!tipo) {
    alert("Ingresa un tipo");
    return;
  }

  const response = await fetch(
    `https://pokeapi.co/api/v2/type/${tipo}`
  );

  const data = await response.json();

  console.log("Tipo:", data.name);
  console.log("Cantidad Pokémon:", data.pokemon.length);

}
obtenerTipo("water");
// obtenerTipo("fire");
// obtenerTipo("grass");
// obtenerTipo("electric");
// obtenerTipo("rock");


// d. Obtener una lista de los primeros 50 Pokémon.
async function obtenerPrimeros50() {

    const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=50"
    );

    const data = await response.json();
    

    data.results.forEach(pokemon => {
        console.log(pokemon.name);
    });

}

obtenerPrimeros50();



