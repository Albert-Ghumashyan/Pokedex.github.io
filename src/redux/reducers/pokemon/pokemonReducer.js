import * as actionTypes from '../../actions/pokemonActionTypes';

export const initialPokemon = {
  pokemonList: [],
  pokemonDetails: [],
  loading: false,
  error: null,
  selectedTypeResult: "",
  searchResult: "",
};

export const pokemonReducer = (state = initialPokemon, action) => {
  switch (action.type) {
    case actionTypes.FETCH_POKEMON_LIST_SUCCESS:
      return {
        ...state,
        pokemonList: action.payload,
        loading: false,
      };

    case actionTypes.FETCH_POKEMON_LIST_FAILURE:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case actionTypes.POKEMON_DETAILS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case actionTypes.POKEMON_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        pokemonDetails: action.payload,
      };

    case actionTypes.POKEMON_DETAILS_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case actionTypes.SET_SEARCH_RESULTS:
      return {
        ...state,
        searchResult: action.payload,
      };

    case actionTypes.SET_SELECTED_TYPE:
      return {
        ...state,
        selectedTypeResult: action.payload,
      };

    default:
      return state;
  }
};
