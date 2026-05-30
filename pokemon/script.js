fetchData()

async function fetchData(){
    try {
        const pokemonName = document.getElementById("pokemon-name").value.toLowerCase()
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if(!response.ok) {
            throw new Error("Could not fetch data");
        }

        const data = await response.json();
        const pokemonImg = data.sprites.front_default;
        const imgElement = document.getElementById("pokemon-img")
        const pokeName = document.getElementById("pokemon-name-text")

        imgElement.src = pokemonImg;
        imgElement.style.visibility = "visible";

        pokeName.innerText = data.name.toLocaleUpperCase()

    } catch (error) {
        console.error(error)
    }

}

