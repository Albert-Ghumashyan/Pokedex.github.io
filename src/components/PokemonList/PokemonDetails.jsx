import React, { useEffect, useState } from 'react';

import spinner from "../../img/spinner.gif"
import "../../style/listPokemonStyle/detailsPokemon.scss"
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchPokemonDetails } from '../../redux/actions/pokemonActions';
import ReviewsBar from './ReviewsBar';


export default  function PokemonDetails (){     
    const { pokemonId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {pokemonDetails, loading, error} = useSelector((state) => state.pokemon)

    useEffect(() => {
      dispatch(fetchPokemonDetails(pokemonId))
    }, [dispatch, pokemonId])

    const handleBackClick = () => {
      navigate(-1)
    };

    //Iamge show code
    const formattedId = String(pokemonId).padStart(3, '0');
    const imageUrl = `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${formattedId}.png`;
    // =======================================================

    //Find description english languange and clear ===========
    const englishDescription = pokemonDetails.speciesDetails?.flavor_text_entries.find(
      entry => entry.language.name === 'en'
    )
    const description = englishDescription 
        ? englishDescription.flavor_text.replace(/[\n\f]/gi, ' ')
        : 'No description available';
    // =======================================================
    
    const category = pokemonDetails.speciesDetails?.genera.find(
       genera => genera.language.name === 'en'
    )?.genus.replace(' Pokémon', '');

    const genders = pokemonDetails.speciesDetails?.gender_rate === -1 ? 'Genderless' : `male,  female`;
    
    const weight = pokemonDetails.weight  ? (pokemonDetails.weight / 10).toFixed(1).replace(/\.0$/, '')  : null; 

    const height = pokemonDetails.height?.toString() || "";

  return (
     <>
            {
            loading !== false 
            ? <div className="loading-block">
                 <div className="loading-block-info">
                 <img src={spinner} alt="" />
                 <p>Loading</p>
                 </div>
              </div>
            : <div className='pokemon-details-container'>
                 <div className='back-block'>
                        <button onClick={handleBackClick} className='back-btn'>
                        ← Explore more Pokémon
                        </button>
                 </div>
                 <div className='pokemon-title-block'>
                        <h1>
                        {pokemonDetails.name} #{pokemonId.padStart(3, '0')}
                        </h1>
                 </div>
                 <div className='pokemon-info-block'>
                        <div className='pokemon-info-block-image-block'>
                        <div className='image-block'>
                            <img src={imageUrl}/>
                        </div>
                        </div>
                        <div className='pokemon-info-block-info-block'> 
                            <p className='pokemon-description'>{description}</p>
                            <div className='pokemon-dimensions'>
                                <div className='pokemon-dimensions-item'>
                                    <h6>Height</h6>
                                    <p>{
                                    height.length > 1 ? height[0] : `0.${height}`}m</p>
                                </div>
                                <div className='pokemon-dimensions-item'>
                                    <h6>Wieght </h6>
                                    <p>{weight}kg</p>
                                </div>
                                <div className='pokemon-dimensions-item'>
                                    <h6>Category</h6>
                                    <p>{category}</p>
                                </div>
                                <div className='pokemon-dimensions-item'>
                                    <h6>Types</h6>
                                    {
                                        pokemonDetails.types && pokemonDetails.types.map((elem, index) => {
                                            return( 
                                                <p key={index}>{elem.type.name}</p>
                                            )
                                        })
                                    }
                                </div>
                                <div className='pokemon-dimensions-item'>
                                    <h6>Abilities</h6>
                                    {
                                        pokemonDetails.abilities && pokemonDetails.abilities.map((elem, index) => {
                                            return( 
                                                <p key={index}>{elem.ability.name}</p>
                                            )
                                        })
                                    }
                                </div>
                                <div className='pokemon-dimensions-item'>
                                    <h6>Genders</h6>
                                    <p>{genders}</p>
                                </div>
                            </div>
                            <div className='pokemon-states'>
                                <h2 className='pokemon-states-title'>Staets</h2>
                                <div className='pokemon-state-dimension'>
                        
                                    {pokemonDetails.stats &&
                    pokemonDetails.stats.map((stat, index) => (
                        <div key={index} className='pokemon-state-dimension-item'>
                        <ReviewsBar score={stat.base_stat} label={stat.stat.name} />
                        </div>
                    ))}
                                    
                                    
                                </div>
                            </div>
                        </div>
                 </div>
              </div>
            }
       
     </>
    )
}