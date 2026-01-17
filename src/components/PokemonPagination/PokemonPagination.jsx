import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import PokemonList from '../PokemonList/PokemonList';

function PokemonPagination({pokemonList}) {

  return (
    <nav>
      <ul className="pokemon-pagination">
        <div className='pokemon-pagintaion-block'>
          <button 
      
          >
            Prev
          </button>
          <div className='page-number'>
            <span>Page 10</span>
          </div>
          <button 
          >
            Next
          </button>
        </div>
      </ul>
    </nav>
  );
}

function generatePageNumbers(currentPage, totalPages, range) {
  const halfRange = Math.floor(range / 2);
  let start = currentPage - halfRange;
  let end = currentPage + halfRange;

  if (start < 1) {
      start = 1;
      end = Math.min(range, totalPages);
  } else if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, totalPages - range + 1);
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export default PokemonPagination;
