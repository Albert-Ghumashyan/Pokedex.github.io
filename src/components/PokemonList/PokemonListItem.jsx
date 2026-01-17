import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import "../../style/listPokemonStyle/listPokemon.scss";

export function PokemonListItem({ list, searchList, searchInputVal, selectedTypeResult, sortTypeVal, pageLimit, searchVal, filterTypesVal }) {
    const [data, setData] = useState(list);
    const [all, setList] = useState("all list");
    const [all2, setAll2] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // Function to extract the last number from the URL
    const getLastNumberFromUrl = (url) => {
        const matches = url.match(/\/(\d+)\/$/);
        return matches ? matches[1] : null;
    };

    useEffect(() => {
        let displayData;
       
        if (searchList === "" || searchList.length >= 150) {
            displayData = list.pokemon;
            setList("all list");
        } else if (searchList.length === 0) {
            displayData = "Datrak";
        } else if(searchVal !== "" || filterTypesVal !== ""){
            setList(filterTypesVal);

            setAll2("selevtType")
            const start = (currentPage - 1) * pageLimit;
            const end = start + Number(pageLimit);
            displayData = searchList.slice(start, end);
            setTotalPages(Math.ceil(searchList.length / pageLimit));
        } else if(searchVal == "" || filterTypesVal === ""){
            displayData = list
            console.log("hayer jan")
        }

        setData(displayData);
    }, [list, searchList, selectedTypeResult, sortTypeVal, currentPage, pageLimit, all, all2]);

    // Pagination Function
    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };
    
    return (
        <div>
            {searchInputVal !== "" && <p className='search-val'>Showing matches for <i>'{searchInputVal}'</i></p>}

            <ul className='pokemen-list'>
                {Array.isArray(data) && data.length > 0 ? (
                    data.map((pokemon, index) => {
                        // Extract and format the Pokémon ID
                        const pokemonId = getLastNumberFromUrl(pokemon.url);
                        const formattedId = pokemonId ? String(pokemonId).padStart(3, '0') : "000";
                        const imageUrl = pokemonId
                            ? `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${formattedId}.png`
                            : "";

                        return (
                            <Link to={pokemonId ? `/details/${pokemonId}` : "#"} key={index} style={{ textDecoration: "none" }}>
                                {console.log("haywer jan")}
                                
                                <div className='pokemon-list-item'>
                                    <div className='pokemon-list-item-block'>
                                        <div className='pokemon-list-item-block-avatar'>
                                            {imageUrl ? <img src={imageUrl} alt={pokemon.name} /> : <p>No Image</p>}
                                        </div>
                                        <div className='pokemon-list-item-block-info'>
                                            <h3 style={{ textDecoration: 'none' }}>{pokemon.name || "Unknown"}</h3>
                                            <p className='pokemon-list-item-block-info-item-number'>
                                                #{formattedId}
                                            </p>
                                            <div className='pokemon-list-item-block-info-types'>
                                                {pokemon.details?.types.map((typeInfo, typeIndex) => (
                                                    <p key={typeIndex}>{typeInfo.type.name}</p>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        );
                    })
                ) : (
                    <p>Nothing was found</p>
                )}
            </ul>
            {all === "all list" ? (
  <p></p>
) : all2 === "selectedType" || all !== "all style" ? (
  <div className="pagintation-container">
    <ul className="pokemon-pagination">
      <li className="page-item">
        <a 
          href={`#${currentPage === 1 ? '' : 'page'}`}
          className={`page-item-link${currentPage === 1 ? ' disabled' : ''}`}
          onClick={handlePrevPage}
          disabled={currentPage === 1}
        >
          Prev.
        </a>
      </li>
      <li className="page-item widthLink">
        <a href="#" className="page-item-link">
          {currentPage}
        </a>
      </li>
      <li className="page-item">
        <a 
          href={`#${totalPages === currentPage ? '' : 'page'}`}
          className={`page-item-link${totalPages === currentPage ? ' disabled' : ''}`}
          onClick={handleNextPage}
          disabled={totalPages === currentPage}
        >
          Next.
        </a>
      </li>
    </ul>
  </div>
) : (
  <p></p>
)}

        </div>
    );
}
