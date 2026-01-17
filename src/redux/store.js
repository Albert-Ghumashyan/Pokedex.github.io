import { applyMiddleware, combineReducers, createStore } from "redux";
import { thunk } from "redux-thunk";
import { pokemonReducer, initialPokemon } from "./reducers/pokemon/pokemonReducer";
import { currentUsersReducer, initialCurrentUser } from "./reducers/currentUser/currentUsersReducer";


const rootReducer = combineReducers({
    pokemon: pokemonReducer,
    currentUsers: currentUsersReducer
});

const initialState = {
    pokemon: initialPokemon,
    currentUsers: initialCurrentUser
};

const store = createStore(
    rootReducer,
    initialState,
    applyMiddleware(thunk)
);

export default store