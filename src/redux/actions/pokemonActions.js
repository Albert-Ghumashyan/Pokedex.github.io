import axios from 'axios';
import * as actionTypes from './pokemonActionTypes';

const MAX_CONCURRENT_REQUESTS = 10;

const fetchWithLimit = async (urls, limit) => {
  const results = [];
  const executing = [];
  for (const url of urls) {
    const p = axios.get(url).then((res) => res.data).catch((error) => ({error}));
    results.push(p);
    executing.push(p);
    if (executing.length >= limit) {
      await Promise.race(executing);
      executing.splice(executing.indexOf(await Promise.race(executing)), 1);
    }
  }
  return Promise.all(results);
};


export const fetchPokemonList = (offset, limit, sortTypesVal) => {
  return async (dispatch) => {
    try {
      const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/?offset=0&limit=900`);
      const totalPokemonCount = response.data.count; 
      let pokemonList = response.data.results;

      // Sorting the list if required
      if (sortTypesVal === "A-Z") {
        pokemonList.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortTypesVal === "Z-A") {
        pokemonList.sort((a, b) => b.name.localeCompare(a.name));
      }

      const urls = pokemonList.map(pokemon => pokemon.url);

      // Fetching details with concurrency limit
      const pokemonDetails = await fetchWithLimit(urls, MAX_CONCURRENT_REQUESTS);

      // Adding details to the pokemonList
      pokemonList = pokemonList.map((pokemon, index) => ({
        ...pokemon,
        details: pokemonDetails[index]
      }));

      // Further sorting based on details if required
      if (sortTypesVal === "Highest to Lowest number") {
        pokemonList.sort((a, b) => b.details.id - a.details.id);
      } else if (sortTypesVal === "Lowest to Highest number") {
        pokemonList.sort((a, b) => a.details.id - b.details.id);
      }

      const pokemon = pokemonList.slice(offset, offset + Number(limit));
      const totalPages = Math.ceil(totalPokemonCount / limit);

      dispatch(
        { 
          type: actionTypes.FETCH_POKEMON_LIST_SUCCESS, 
          payload: {
            pokemon:pokemon,
            totalPages
          }
        }
      );
    } catch (error) {
      dispatch({ type: actionTypes.FETCH_POKEMON_LIST_FAILURE, payload: error.message });
    }
  };
};

export const fetchPokemonDetails = (pokemonId) => async (dispatch) => {
  dispatch({ type: actionTypes.POKEMON_DETAILS_REQUEST });
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
    const pokemonDetails = response.data;

    const speciesResponse = await axios.get(pokemonDetails.species.url);
    const speciesDetails = speciesResponse.data;

    const combinedDetails = {
      ...pokemonDetails,
      speciesDetails,
    };
    

    dispatch({ type: actionTypes.POKEMON_DETAILS_SUCCESS, payload: combinedDetails });
  } catch (error) {
    dispatch({ type: actionTypes.POKEMON_DETAILS_FAIL, payload: error.message });
  }
};

export const setSearchResults = (searchQuery, selectedTypeResult = "", sortTypesVal = "") => {
  return async (dispatch) => {
    try {
      let results = [];

      if (selectedTypeResult === "" || selectedTypeResult.toLowerCase() === "all types") {
        const response = await axios.get('https://pokeapi.co/api/v2/pokemon/?offset=0&limit=900');
        results = response.data.results;
      } else {
        const typeResponse = await axios.get(`https://pokeapi.co/api/v2/type/${selectedTypeResult}`);
        results = typeResponse.data.pokemon.map(p => p.pokemon);
      }

      const query = searchQuery.toLowerCase();
      let filteredResults = results.filter(pokemon => pokemon.name.toLowerCase().includes(query));

      if (sortTypesVal === "Z-A") {
        filteredResults = filteredResults.sort((a, b) => b.name.localeCompare(a.name));
      } else if (sortTypesVal === "A-Z") {
        filteredResults = filteredResults.sort((a, b) => a.name.localeCompare(b.name));
      }


      const pokemonList = await Promise.all(
        filteredResults.slice(0, 150).map(async (pokemon) => {
          const detailsResponse = await axios.get(pokemon.url);
          const details = detailsResponse.data;

          if (details.id <= 898) {
            return { ...pokemon, details };
          } else {
            return null;
          }
        })
      );

      const filteredPokemonList = pokemonList.filter(pokemon => pokemon !== null);

      // Sort by height if sortTypesVal is "Highest to Lowest number"
      if (sortTypesVal === "Highest to Lowest number") {
          filteredPokemonList.sort((a, b) => b.details.id - a.details.id);
          console.log("Sorted by Height:", filteredPokemonList.map(p => p.details.name)); // Debugging statement
      } 

      dispatch({
        type: actionTypes.SET_SEARCH_RESULTS,
        payload: filteredPokemonList,
      });

    } catch (error) {
      dispatch({
        type: actionTypes.SET_SEARCH_RESULTS_ERROR,
        payload: error.message,
      });
    }
  };
};


export const setSelectedType = (type, searchResultList) => {
  return async (dispatch) => {
    try {
      let pokemon = [];

      if (!searchResultList || searchResultList.length === 0) {
        // Fetch all Pokémon of the given type
        const response = await axios.get(`https://pokeapi.co/api/v2/type/${type}`);
        const typePokemon = response.data.pokemon;

        // Fetch detailed information for each Pokémon
        const detailedResults = await Promise.all(
          typePokemon.map(async (p) => {
            const detailsResponse = await axios.get(p.pokemon.url);
            const details = detailsResponse.data;
            return { ...p.pokemon, details };
          })
        );

        pokemon = detailedResults;
      } else {
        // Filter the provided search results based on type and ID
        pokemon = searchResultList.filter(pokemon =>
          pokemon.details.types.some(t => t.type.name === type) || pokemon.details.id === 898
        );
      }

      // Ensure we include Pokémon with ID 898 in the final list
      const includesID898 = pokemon.some(p => p.details.id === 898);
      if (!includesID898) {
        const id898Response = await axios.get('https://pokeapi.co/api/v2/pokemon/898');
        const id898Pokemon = { name: 'calyrex', url: 'https://pokeapi.co/api/v2/pokemon/898/', details: id898Response.data };
        pokemon.push(id898Pokemon);
      }

      dispatch({
        type: actionTypes.SET_SELECTED_TYPE,
        payload: pokemon,
      });
    } catch (error) {
      dispatch({
        type: actionTypes.SET_SELECTED_TYPE_ERROR,
        payload: error.message,
      });
    }
  };
};