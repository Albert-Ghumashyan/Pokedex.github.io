import "../../style/listPokemonStyle/listPokemon.scss"
import spinner from "../../img/spinner.gif"
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPokemonList, setSelectedType, setSearchResults} from '../../redux/actions/pokemonActions';
import { useAppContext } from '../../context/AppContext';
import { PokemonListItem } from './PokemonListItem';

export default function PokemonList (){
    const [load, setLoad] = useState("")
    const dispatch = useDispatch();

    const {searchInputVal, filterTypesVal, sortTypesVal, pageSelectVal} = useAppContext() // recordsPerPage
    const {pokemonList, error, searchResult, selectedTypeResult} = useSelector((state) => state.pokemon);
 
    const [currentPage, setCurrentPage] = useState(1);
    const [offset, setOffset] = useState(0);


    console.log(pokemonList)
    useEffect(() => {
      dispatch(fetchPokemonList(offset, pageSelectVal, sortTypesVal));
      setLoad("loading")
    }, [dispatch,offset, pageSelectVal, sortTypesVal, pageSelectVal, offset])

    useEffect(() => {
      dispatch(setSelectedType(filterTypesVal, searchResult, sortTypesVal))
      dispatch(setSearchResults(searchInputVal, filterTypesVal, sortTypesVal))
    }, [filterTypesVal, searchInputVal, sortTypesVal])

    // Pagination function 
    function prePage() {
      if (currentPage > 1) {
        setCurrentPage(currentPage - 1);
        setOffset((currentPage - 2) * pageSelectVal);
      }
    }

    function nextPage() {
      setCurrentPage(currentPage + 1);
      setOffset(currentPage * pageSelectVal);
    }
    
    return (
        <div className='pokemon-container'>
           {/*Show pokemon list */}
           {error 
                ? ( <p>Error</p> )
                : ( pokemonList.length == 0 || load === ""
                ? <div className="loading-block">
                      <div className="loading-block-info">
                        <img src={spinner} alt="" />
                        <p>Loading</p>
                      </div>
                  </div>
                : <PokemonListItem 
                     list = {pokemonList} 
                     searchList={searchResult} 
                     searchInputVal={searchInputVal} 
                     selectedTypeResult={selectedTypeResult} 
                     sortTypeVal = {sortTypesVal}
                     pageLimit={pageSelectVal} 
                     
                     searchVal = {searchInputVal}
                     filterTypesVal = {filterTypesVal}
                     
                     
                     />    
                 )
           }
           {
            pokemonList.length == 0 || load === "" ||  searchResult.length < 150
            ? <p></p>
            : <div className="pagintation-container"> 
                <ul className="pokemon-pagination">
                  <li className="page-item">
                    <a href={`#${currentPage === 1 ? '#' : 'page'}`} 
                    className={`page-item-link${currentPage === 1 ? ' disabled' : ''}`}
                    onClick={prePage}>Prev.</a>
                  </li>
                  {
                      <li className='page-item widthLink'>
                        <a href="#" className="page-item-link">
                          {currentPage}
                        </a>
                      </li>
                  }
                  <li className="page-item">
                    <a href={`#${pokemonList.totalPages === currentPage ? '#' : ''}`} 
                    className={`page-item-link${pokemonList.totalPages === currentPage ? ' disabled' : ''}`}
                    onClick={nextPage}>Next.</a>
                  </li>
                </ul>
            </div>
           }
        </div>
    )
}