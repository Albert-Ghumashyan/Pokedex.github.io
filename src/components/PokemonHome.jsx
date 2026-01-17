import PokemonList from "./PokemonList/PokemonList";
import PokemonListControls from "./PokemonControls/PokemonListControls";

function PokemonHome () {
    return (
        <>
            <PokemonListControls/>
            <PokemonList/>
        </>
    )
}

export default PokemonHome